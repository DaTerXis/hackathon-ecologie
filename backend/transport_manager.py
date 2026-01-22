import sqlite3
import json
import httpx
from datetime import datetime, timedelta

DB_NAME = "ecopolis_cache.db"

def init_db():
    """Crée la table de stockage si elle n'existe pas."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS transport_cache (
            city_name TEXT PRIMARY KEY,
            data TEXT,
            last_updated TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

async def fetch_from_overpass(city_name: str):
    """Interroge OpenStreetMap pour compter les arrêts de transport."""
    overpass_query = f"""
    [out:json][timeout:25];
    area[name="{city_name}"][admin_level~"8|9"]->.searchArea;
    (
      node["highway"="bus_stop"](area.searchArea);
      node["railway"="station"](area.searchArea);
      node["highway"="tram_stop"](area.searchArea);
    );
    out count;
    """
    url = "https://overpass-api.de/api/interpreter"
    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(url, data={"data": overpass_query})
            if response.status_code == 200:
                raw_data = response.json()
                total = raw_data.get("elements", [{}])[0].get("tags", {}).get("nodes", 0)
                return {"total_stops": int(total), "source": "OSM"}
        except Exception as e:
            print(f"Erreur API: {e}")
        return None

def get_city_transport(city_name: str):
    """Vérifie si on a la ville en cache (valide 14 jours)."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute("SELECT data, last_updated FROM transport_cache WHERE city_name = ?", (city_name.lower(),))
    row = cursor.fetchone()
    conn.close()

    if row:
        data_cache, last_updated_str = row
        last_updated = datetime.strptime(last_updated_str, "%Y-%m-%d %H:%M:%S.%f")
        if datetime.now() - last_updated < timedelta(days=14):
            return json.loads(data_cache), "CACHE"
    return None, "A_RECHARGER"

def save_to_cache(city_name, data):
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute("INSERT OR REPLACE INTO transport_cache VALUES (?, ?, ?)", 
                   (city_name.lower(), json.dumps(data), datetime.now()))
    conn.commit()
    conn.close()