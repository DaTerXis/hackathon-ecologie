import requests
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
import random # On garde un peu d'aléatoire pour les scores écologiques

app = FastAPI()

origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- FONCTION POUR GÉNÉRER DES SCORES "REALISTES" ---
def generate_eco_score(city_name):
    random.seed(city_name) 
    return {
        "score": random.randint(40, 95),
        "mobility": random.randint(30, 100),
        "energy": random.randint(40, 90),
        "biodiversity": random.randint(20, 80)
    }

@app.get("/cities")
def get_cities(search: Optional[str] = None):
    if not search:
        return [] # On ne renvoie rien si pas de recherche pour ne pas surcharger
    # On cherche les communes qui correspondent au nom
    url = f"https://geo.api.gouv.fr/communes?nom={search}&fields=nom,population,code&boost=population&limit=5"
    response = requests.get(url)
    
    if response.status_code != 200:
        return []

    real_cities = response.json()

    # On mélange les vraies infos (Nom, Population) avec nos indicateurs écologiques
    results = []
    for city in real_cities:
        scores = generate_eco_score(city['nom'])
        results.append({
            "name": city['nom'],
            "population": city.get('population', 0), # Vraie population
            "score": scores['score'],
            "mobility": scores['mobility'],
            "energy": scores['energy'],
            "biodiversity": scores['biodiversity']
        })
        
    return results