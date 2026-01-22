import React, { useState, useEffect, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";
import {
  Search,
  Wind,
  Bike,
  TreeDeciduous,
  Info,
  MapPin,
  BarChart3,
  BookOpen,
  Database,
  Send,
  AlertTriangle,
  Users,
  PlusCircle,
  Trash2,
  ArrowDown,
  CheckCircle2
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// --- COMPOSANT HEADER ---
const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm py-4 z-50 border-b border-slate-100 transition-all">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-slate-900 p-2 rounded-xl text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-lg group-hover:shadow-emerald-500/50">
            <BarChart3 size={24} strokeWidth={3} />
          </div>
          <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Eco<span className="text-emerald-600">Polis</span>
          </h1>
        </Link>
      </div>
    </header>
  );
};

// --- COMPOSANT CARD INDICATEUR ---
const IndicatorCard = ({ icon, title, value, color, max = 100, subtitle = "" }) => {
  const IconComponent = icon;
  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl hover:shadow-emerald-100 transition-all duration-300 transform hover:-translate-y-2 h-72 flex flex-col justify-between relative overflow-hidden group">
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full ${color} opacity-5 group-hover:scale-150 transition-transform duration-500`}></div>

      <div className="flex justify-between items-start relative z-10">
        <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-opacity-100 shadow-sm`}>
          <IconComponent size={32} strokeWidth={2} />
        </div>
        <div className="text-right">
          <span className="block text-5xl font-extrabold text-slate-800 tracking-tight">
            {value}
          </span>
          <span className="text-sm text-slate-400 font-bold uppercase tracking-wider">/ {max}</span>
        </div>
      </div>

      <div className="relative z-10">
        <h3 className="text-slate-700 text-lg font-bold uppercase tracking-wide mb-1">
          {title}
        </h3>
        
        <p className="text-xs text-slate-500 font-medium mb-4 h-5">
          {subtitle || <span className="opacity-0">.</span>}
        </p>
        
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
          <div
            className={`h-3 rounded-full ${color.replace("text", "bg").replace("bg-opacity-10", "")} shadow-sm transition-all duration-1000 ease-out`}
            style={{ width: `${(value / max) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

// --- PAGES STATIQUES ---
const Manifesto = () => <div className="pt-32 text-center">Page Manifeste</div>;
const DataSources = () => <div className="pt-32 text-center">Page Données</div>;
const Action = () => <div className="pt-32 text-center">Page Action</div>;

// --- PAGE D'ACCUEIL ---
const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [comparatorCities, setComparatorCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const resultsRef = useRef(null);

  const addToComparator = (city) => {
    if (comparatorCities.some((c) => c.name === city.name)) return;
    if (comparatorCities.length >= 4) return;
    setComparatorCities([...comparatorCities, city]);
    setSearchTerm("");
    setCities([]);
    setSelectedCity(null);
  };

  const removeFromComparator = (cityName) => {
    setComparatorCities(comparatorCities.filter((c) => c.name !== cityName));
  };

  const chartData = comparatorCities.length > 0 ? comparatorCities : selectedCity ? [selectedCity] : [];

  useEffect(() => {
    if (!searchTerm) {
      setCities([]);
      return;
    }
    const fetchCities = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(`http://127.0.0.1:8000/cities?search=${searchTerm}`);
        if (!response.ok) throw new Error("Erreur réseau");
        const data = await response.json();
        setCities(data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    const timer = setTimeout(fetchCities, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    if (selectedCity && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedCity]);

  return (
    <main className="flex-grow bg-slate-50 font-sans selection:bg-emerald-100 min-w-[380px]">
      
      {/* HERO SECTION - Z-INDEX AUGMENTÉ */}
      <section className="min-h-screen flex flex-col justify-center items-center px-4 relative bg-white z-40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-emerald-400 opacity-5 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-blue-400 opacity-5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10 text-center -mt-20">
          <span className="inline-block py-2 px-4 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold tracking-widest mb-8 uppercase shadow-sm">
            Hackathon The Shifters 2026
          </span>
          
          <h2 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight leading-tight text-slate-900">
            Évaluez l'impact <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
              écologique
            </span> de votre ville
          </h2>
          
          <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Un outil citoyen pour visualiser, comparer et comprendre les données environnementales de votre territoire.
          </p>
          
          {/* BARRE DE RECHERCHE - PRIORITÉ MAXIMALE */}
          <div className="relative max-w-2xl mx-auto group z-50">
            <div className="absolute inset-0 bg-emerald-500 rounded-full blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Quelle ville souhaitez-vous analyser ? (ex: Lyon)"
                className="w-full py-6 pl-16 pr-6 rounded-full text-slate-800 bg-white shadow-2xl border-2 border-transparent focus:border-emerald-500 focus:outline-none transition-all text-lg placeholder:text-slate-400"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
              />
              <Search
                className="absolute left-6 text-slate-400 group-focus-within:text-emerald-600 transition-colors"
                size={28}
              />
            </div>
            
            {/* SUGGESTIONS - RESTE EN HAUT DE PILE */}
            {showSuggestions && searchTerm && cities.length > 0 && (
              <div className="absolute top-full mt-4 w-full bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-[60] max-h-[350px] overflow-y-auto">
                {cities.map((city, index) => (
                  <button
                    key={city.name}
                    onClick={() => {
                      setSearchTerm(city.name);
                      setSelectedCity(city);
                      setShowSuggestions(false);
                    }}
                    className={`w-full text-left px-8 py-5 hover:bg-emerald-50 transition-colors border-b border-slate-50 last:border-b-0 flex items-center justify-between group/item ${
                      index === 0 ? "bg-emerald-50/50" : ""
                    }`}
                  >
                    <div>
                      <div className="font-bold text-slate-900 text-lg group-hover/item:text-emerald-700 transition-colors">{city.name}</div>
                      <div className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                        <Users size={14} />
                        {city.population?.toLocaleString()} habitants
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-2xl font-black text-emerald-600">{city.score}</div>
                        <div className="text-[10px] uppercase font-bold text-slate-400">Score</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {!selectedCity && (
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-400">
            <ArrowDown size={32} />
          </div>
        )}
      </section>

      {/* RESULTATS - Z-INDEX INFÉRIEUR POUR NE PAS CACHER LA RECHERCHE */}
      <div ref={resultsRef} className="relative z-10">
        {(selectedCity || comparatorCities.length > 0) && (
          <section className="container mx-auto px-4 py-20">
            
            {/* 1. FICHE DÉTAILLÉE */}
            {selectedCity && (
              <div className="bg-white rounded-[2.5rem] shadow-xl p-10 mb-16 border border-slate-200 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-8 border-b border-slate-100">
                  <div className="text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-600 font-bold mb-2">
                      <MapPin size={20} />
                      <span className="uppercase tracking-wide text-xs font-black">Résultat de l'analyse</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-2">{selectedCity.name}</h2>
                    <div className="flex items-center justify-center md:justify-start gap-3 text-slate-500 bg-slate-50 inline-flex px-4 py-2 rounded-full mt-2">
                      <Users size={18} className="text-slate-400" />
                      <span className="font-bold text-lg">
                        {selectedCity.population?.toLocaleString()} <span className="text-sm font-normal">habitants</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 md:mt-0">
                    {comparatorCities.length < 4 ? (
                      <button
                        onClick={() => addToComparator(selectedCity)}
                        disabled={comparatorCities.some((c) => c.name === selectedCity.name)}
                        className="flex items-center gap-3 bg-slate-900 hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
                      >
                        <PlusCircle size={24} />
                        {comparatorCities.some((c) => c.name === selectedCity.name)
                          ? "Ville ajoutée"
                          : "Comparer cette ville"}
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-6 py-3 rounded-xl border border-amber-200 font-bold">
                        <AlertTriangle size={20} />
                        Comparateur complet (4/4)
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
                  <IndicatorCard 
                    icon={Bike} 
                    title="Mobilité Douce" 
                    value={selectedCity.mobility} 
                    subtitle={selectedCity.stopsRatio ? `${selectedCity.stopsRatio} arrêts / 1000 hab.` : "Données en cours..."}
                    color="bg-blue-500 text-blue-500" 
                  />
                  <IndicatorCard 
                    icon={Wind} 
                    title="Sobriété Énergétique" 
                    value={selectedCity.energy} 
                    subtitle="Indice de consommation"
                    color="bg-yellow-500 text-yellow-500" 
                  />
                </div>
              </div>
            )}

            {/* 2. ZONE COMPARATEUR */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
              
              {/* COLONNE GAUCHE : GRAPHIQUE */}
              <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-[2.5rem] shadow-lg border border-slate-200 flex flex-col">
                <div className="mb-8 flex justify-between items-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-3">
                    <BarChart3 className="text-emerald-600" size={32} />
                    Comparateur
                  </h3>
                  <div className="flex items-center gap-3 bg-slate-100 px-5 py-2 rounded-full">
                    <span className={`text-xl font-black ${comparatorCities.length === 4 ? "text-amber-600" : "text-emerald-600"}`}>
                      {comparatorCities.length}
                    </span>
                    <span className="text-slate-400 text-sm font-bold uppercase">/ 4 villes</span>
                  </div>
                </div>

                {chartData.length === 0 ? (
                  <div className="min-h-[500px] flex flex-col items-center justify-center text-slate-400 border-4 border-dashed border-slate-100 rounded-3xl bg-slate-50/50">
                    <div className="bg-white p-6 rounded-full shadow-sm mb-4">
                      <Search size={48} className="text-slate-300" />
                    </div>
                    <p className="font-medium text-lg">Recherchez et ajoutez des villes pour comparer</p>
                  </div>
                ) : (
                  <div className="h-[500px] min-h-[500px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }} barGap={8}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fill: "#64748b", fontWeight: 700, fontSize: 14 }} axisLine={false} tickLine={false} dy={10} />
                        <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                        <Tooltip
                          contentStyle={{ borderRadius: "16px", border: "none", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)", padding: "16px" }}
                          cursor={{ fill: "#f8fafc" }}
                        />
                        <Bar dataKey="mobility" fill="#3b82f6" name="Mobilité" radius={[6, 6, 0, 0]} maxBarSize={60} />
                        <Bar dataKey="energy" fill="#eab308" name="Énergie" radius={[6, 6, 0, 0]} maxBarSize={60} />
                        <Bar dataKey="biodiversity" fill="#22c55e" name="Biodiversité" radius={[6, 6, 0, 0]} maxBarSize={60} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              {/* COLONNE DROITE : PANIER + INFO */}
              <div className="flex flex-col gap-6 h-full">
                
                <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200 flex-1">
                  <h3 className="font-bold text-xl text-slate-800 mb-6 flex items-center justify-between">
                    Ma sélection
                    {comparatorCities.length === 4 && (
                      <span className="text-[10px] text-red-600 font-black bg-red-100 px-3 py-1 rounded-full tracking-wide">MAXIMUM ATTEINT</span>
                    )}
                  </h3>

                  {comparatorCities.length === 0 ? (
                    <div className="text-center py-10 opacity-50">
                      <p className="text-sm text-slate-400 italic">Votre sélection est vide.</p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      {comparatorCities.map((city) => (
                        <div
                          key={city.name}
                          className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-300"
                        >
                          <div>
                            <div className="font-bold text-slate-900 text-lg">{city.name}</div>
                            <div className="text-xs text-slate-500 mb-1 flex items-center gap-2">
                              <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold">
                                {city.score}/100
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromComparator(city.name)}
                            className="p-3 text-slate-400 hover:text-red-500 hover:bg-white hover:shadow-md rounded-xl transition-all"
                            title="Retirer de la comparaison"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="bg-emerald-900 text-emerald-50 p-8 rounded-[2.5rem] shadow-lg relative overflow-hidden flex-shrink-0">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500 opacity-20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4 text-emerald-300">
                      <Info size={24} className="flex-shrink-0" />
                      <h3 className="font-bold text-lg">Méthodologie</h3>
                    </div>
                    
                    <div className="space-y-4 text-sm leading-relaxed opacity-90">
                      <p>
                        Les scores (sur 100) sont calculés en temps réel via l'agrégation de données Open Data :
                      </p>
                      
                      <ul className="space-y-2 text-emerald-200/80">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="mt-1 flex-shrink-0 text-emerald-400" />
                          <span><strong>Mobilité :</strong> Densité d'arrêts et pistes cyclables (OpenStreetMap).</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="mt-1 flex-shrink-0 text-emerald-400" />
                          <span><strong>Énergie :</strong> Diagnostics de performance et consommation (ADEME).</span>
                        </li>
                      </ul>
                      
                      <div className="pt-4 mt-2 border-t border-emerald-800/50">
                        <p className="text-xs text-emerald-400 font-medium flex items-center gap-2">
                          <Database size={12} />
                          Mise à jour des sources : Janvier 2026.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

// --- APP ROUTER ---
function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-800">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/manifeste" element={<Manifesto />} />
          <Route path="/donnees" element={<DataSources />} />
          <Route path="/action" element={<Action />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;