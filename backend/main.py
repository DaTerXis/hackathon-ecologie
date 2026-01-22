import requests
import pandas as pd
import os
import random
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from transport_manager import init_db as init_transport_db, get_city_transport, fetch_from_overpass, save_to_cache

app = FastAPI()

# Blocage des erreurs "CORS" transport en commun
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialisation de la DB transport
init_transport_db()

# Pour éviter les galères de CORS avec React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Variable globale pour stocker la data
db_elec = {}

def init_db():
    """ Charge le CSV au démarrage pour que ça aille vite """
    global db_elec
    filename = "conso_elec_clean.csv"
    
    print(f"Chargement de {filename}...")
    
    if os.path.exists(filename):
        try:
            # On force le code insee en string pour garder les 0 (ex: 01234)
            df = pd.read_csv(filename, sep=";", dtype={'code_insee': str})
            
            # Nettoyage rapide des valeurs nulles
            df['conso'] = pd.to_numeric(df['conso'], errors='coerce').fillna(0)
            
            # On transforme en dict pour accès direct : db['75001'] = conso
            db_elec = df.set_index('code_insee')['conso'].to_dict()
            print(f"Ok, {len(db_elec)} villes chargées.")
        except Exception as e:
            print(f"Gros problème lecture CSV : {e}")
    else:
        print("Fichier CSV pas trouvé. Faut lancer le script de setup avant.")

# On lance ça direct
init_db()

# --- LOGIQUE DE CALCUL ---

def calcul_score_elec(code, pop, name):
    # Pas de bras, pas de chocolat (si pas de data ou pop < 1)
    if not db_elec or code not in db_elec or pop < 1:
        return 50 
    
    try:
        conso = db_elec[code]
        ratio = conso / pop
        
        # Règle simple : 2 MWh/hab = Top (100), 12 = Nul (0)
        score = 100 - ((ratio - 2) * 10)
        
        # On borne entre 0 et 100 pour pas casser l'affichage
        final = int(max(0, min(100, score)))
        
        # Petit print pour débugger
        print(f"⚡ {name}: {ratio:.2f} MWh/hab -> Note {final}/100")
        return final
    except:
        return 50

def get_fake_score(seed, type_score):
    # On utilise le nom de la ville comme seed pour que le random soit tjrs le même
    # Sinon ça clignote à chaque refresh et ça fait pas sérieux
    random.seed(f"{seed}_{type_score}") 
    return random.randint(30, 90)

async def calcul_score_mobilite(city_name, pop):
    """Calcule le vrai score de mobilité basé sur OSM (avec cache)"""
    # 1. On regarde si on a déjà la donnée en local
    data, status = get_city_transport(city_name)
    
    # 2. Si pas en cache, on appelle l'API Overpass
    if status != "CACHE":
        print(f"🌍 Appel API Overpass pour {city_name}...")
        data = await fetch_from_overpass(city_name)
        
        if data:
            # On enregistre pour la prochaine fois
            save_to_cache(city_name, data)
        else:
            # Fallback si l'API échoue
            return 50, 0, 0
    else:
        print(f"📦 Donnée chargée depuis le cache pour {city_name}")
    
    # 3. Calcul du score
    total_stops = data.get("total_stops", 0)
    
    if pop < 1:
        return 50, total_stops, 0
    
    # Ratio arrêts pour 1000 habitants
    stops_per_1000 = (total_stops / pop) * 1000
    
    # Normalisation : 6 arrêts/1000 hab = 100/100
    score = min(int((stops_per_1000 / 6) * 100), 100)
    
    print(f"🚌 {city_name}: {total_stops} arrêts, {stops_per_1000:.2f}/1000 hab -> Note {score}/100")
    
    return score, total_stops, round(stops_per_1000, 2)

# --- ROUTES ---

# Routes pour le nombre d'habitant par ville
@app.get("/cities")
async def search_cities(search: str = ""):
    if not search: 
        return []

    try:
        # On tape l'API Géo (limit=3 pour le front)
        url = f"https://geo.api.gouv.fr/communes?nom={search}&fields=nom,code,population&boost=population&limit=3"
        res = requests.get(url, timeout=3).json()
    except Exception as e:
        print(f"Erreur API Gouv: {e}")
        return []

    final_results = []
    print(f"🔍 Recherche pour : {search}")

    # Traitement parallèle des villes pour gagner du temps
    import asyncio
    
    async def process_city(city):
        nom = city['nom']
        code = str(city['code'])
        pop = city.get('population', 0)

        # 1. Vrai calcul Elec
        s_elec = calcul_score_elec(code, pop, nom)
        
        # 2. VRAI calcul Mobilité (avec cache) - en parallèle
        try:
            s_mobility, total_stops, stops_ratio = await calcul_score_mobilite(nom, pop)
        except Exception as e:
            print(f"⚠️ Erreur mobilité pour {nom}: {e}")
            s_mobility, total_stops, stops_ratio = 50, 0, 0
        

        # Moyenne
        total = int((s_mobility + s_elec) / 2)

        return {
            "name": nom,
            "population": pop,
            "score": total,
            "mobility": s_mobility,
            "energy": s_elec,
            "totalStops": total_stops,
            "stopsRatio": stops_ratio
        }
    
    # Traitement en parallèle de toutes les villes
    final_results = await asyncio.gather(*[process_city(city) for city in res])
        
    return final_results

# Routes pour les transport en commun par ville (LEGACY - plus besoin)
@app.get("/city-transport/{city_name}")
async def city_transport_api(city_name: str):
    """Route de compatibilité - préférez utiliser /cities directement"""
    data, status = get_city_transport(city_name)
    if status == "CACHE":
        print(f"📦 Donnée chargée depuis le cache pour {city_name}")
        return data
    
    print(f"🌍 Appel API Overpass pour {city_name}...")
    new_data = await fetch_from_overpass(city_name)
    
    if new_data:
        save_to_cache(city_name, new_data)
        return new_data
    
    return {"total_stops": 0, "message": "Aucune donnée trouvée"}