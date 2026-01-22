import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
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
  const location = useLocation();
  const isActive = (path) =>
    location.pathname === path
      ? "text-emerald-600 font-extrabold"
      : "text-slate-600 hover:text-emerald-600 font-medium";

  return (
    <header className="bg-white shadow-sm py-4 sticky top-0 z-50 border-b border-slate-200">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-slate-900 p-2 rounded-lg text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <BarChart3 size={24} strokeWidth={3} />
          </div>
          <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Eco<span className="text-emerald-600">Polis</span>
          </h1>
        </Link>

        <nav className="hidden md:flex gap-8 text-sm">
          <Link
            to="/manifeste"
            className={`${isActive("/manifeste")} transition-colors py-2`}
          >
            Le Manifeste
          </Link>
          <Link
            to="/donnees"
            className={`${isActive("/donnees")} transition-colors py-2`}
          >
            Données 2026
          </Link>
          <Link to="/action">
            <button className="bg-emerald-600 text-white px-5 py-2 rounded-full hover:bg-emerald-700 transition-all shadow-md font-bold">
              Passer à l'action
            </button>
          </Link>
        </nav>
      </div>
    </header>
  );
};

// --- COMPOSANT CARD INDICATEUR ---
const IndicatorCard = ({ icon, title, value, color, max = 100, subtitle = "" }) => {
  const IconComponent = icon;
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div
          className={`p-3 rounded-xl ${color} bg-opacity-10 text-opacity-100`}
        >
          <IconComponent size={28} />
        </div>
        <div className="text-right">
          <span className="text-3xl font-extrabold text-slate-800">
            {value}
          </span>
          <span className="text-sm text-slate-400 font-medium">/{max}</span>
        </div>
      </div>
      <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
        {title}
      </h3>
      {subtitle && <p className="text-[10px] text-slate-400 mb-2">{subtitle}</p>}
      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <div
          className={`h-2 rounded-full ${color.replace("text", "bg").replace("bg-opacity-10", "")}`}
          style={{ width: `${(value / max) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

// --- PAGES STATIQUES ---
const Manifesto = () => (
  <div className="container mx-auto px-4 py-16 max-w-4xl">
    <div className="bg-white rounded-3xl shadow-xl p-10 border border-slate-100">
      <div className="flex items-center gap-3 mb-8">
        <BookOpen className="text-emerald-600" size={32} />
        <h2 className="text-4xl font-extrabold text-slate-900">Le Manifeste</h2>
      </div>
      <div className="prose prose-lg text-slate-600 space-y-6">
        <p className="lead text-xl font-medium text-slate-800">
          À l'approche des élections municipales de 2026, EcoPolis s'associe à 
          The Shifters pour réinventer le débat citoyen.
        </p>
        <p>
          Notre mission : mesurer, visualiser et comparer les actions
          environnementales via l'Open Data.
        </p>
      </div>
    </div>
  </div>
);

const DataSources = () => (
  <div className="container mx-auto px-4 py-16">
    <div className="bg-white rounded-3xl shadow-xl p-10 border border-slate-100">
      <h2 className="text-4xl font-extrabold text-slate-900 mb-8 flex items-center gap-3">
        <Database className="text-emerald-600" /> Sources de Données
      </h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="p-4 font-bold text-slate-900">Indicateur</th>
            <th className="p-4 font-bold text-slate-900">Source</th>
            <th className="p-4 font-bold text-slate-900">Type</th>
          </tr>
        </thead>
        <tbody className="text-slate-600 text-sm">
          <tr className="border-b border-slate-100">
            <td className="p-4 font-bold text-blue-600">Mobilité</td>
            <td className="p-4">OpenStreetMap (Overpass API)</td>
            <td className="p-4">
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
                OPEN DATA
              </span>
            </td>
          </tr>
          <tr className="border-b border-slate-100">
            <td className="p-4 font-bold text-yellow-600">Énergie</td>
            <td className="p-4">Rapports ADEME</td>
            <td className="p-4">
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">
                INSTITUTIONNEL
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

const Action = () => (
  <div className="container mx-auto px-4 py-16 max-w-3xl">
    <div className="bg-slate-900 rounded-3xl shadow-xl p-10 text-white text-center">
      <Send className="mx-auto text-emerald-500 mb-6" size={48} />
      <h2 className="text-4xl font-extrabold mb-4">Passez à l'action</h2>
      <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors">
        Je participe
      </button>
    </div>
  </div>
);

// --- PAGE D'ACCUEIL ---
const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [comparatorCities, setComparatorCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // LOGIQUE COMPARATEUR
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

  const chartData =
    comparatorCities.length > 0
      ? comparatorCities
      : selectedCity
        ? [selectedCity]
        : [];

  // --- RECHERCHE DE LA VILLE (TOUT EST DANS /cities MAINTENANT) ---
  useEffect(() => {
    if (!searchTerm) {
      setCities([]);
      setSelectedCity(null);
      return;
    }

    const fetchCities = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(
          `http://127.0.0.1:8000/cities?search=${searchTerm}`,
        );
        if (!response.ok) throw new Error("Erreur réseau");
        const data = await response.json();
        setCities(data);
        if (data.length > 0) {
          setSelectedCity(data[0]);
        } else {
          setSelectedCity(null);
        }
      } catch (err) {
        console.error("Erreur connexion backend:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchCities();
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <main className="flex-grow bg-slate-50">
      {/* HERO SECTION */}
      <section className="bg-white border-b border-slate-200 pt-20 pb-24 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500 opacity-5 rounded-full -translate-y-1/2 blur-3xl pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold mb-6">
            HACKATHON THE SHIFTERS 2026
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight text-slate-900">
            Évaluez l'impact écologique <br /> de votre commune
          </h2>
          
          <div className="relative max-w-lg mx-auto group z-50">
            <input
              type="text"
              placeholder="Recherchez une ville (ex: Nantes...)"
              className="w-full py-5 pl-14 pr-6 rounded-full text-slate-800 bg-white shadow-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-emerald-500 focus:ring-opacity-40 transition-all text-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search
              className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors"
              size={24}
            />
            
            {/* DROPDOWN AUTOCOMPLÉTION */}
            {searchTerm && cities.length > 0 && (
              <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50">
                {cities.map((city, index) => (
                  <button
                    key={city.name}
                    onClick={() => {
                      setSelectedCity(city);
                      setSearchTerm("");
                      setCities([]);
                    }}
                    className={`w-full text-left px-6 py-4 hover:bg-emerald-50 transition-colors border-b border-slate-100 last:border-b-0 ${
                      index === 0 ? "bg-emerald-50 bg-opacity-50" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">{city.name}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                          <Users size={12} />
                          {city.population?.toLocaleString()} habitants
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <div className="text-sm font-bold text-emerald-600">
                            {city.score}/100
                          </div>
                          <div className="text-xs text-slate-400">Score global</div>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                          <span className="text-lg font-extrabold text-emerald-600">
                            {city.score}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* DASHBOARD SECTION */}
      <section className="container mx-auto px-4 -mt-10 relative z-20 mb-20">
        {loading && (
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 text-center max-w-md mx-auto mb-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto mb-2"></div>
            <p className="text-slate-500">Recherche en cours...</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 p-8 rounded-3xl border border-red-200 text-center text-red-700 max-w-md mx-auto mb-8">
            <AlertTriangle className="mx-auto mb-2" size={32} />
            <h3 className="font-bold">Erreur de connexion</h3>
            <p className="text-sm">Le backend (port 8000) est-il allumé ?</p>
          </div>
        )}

        {/* 1. FICHE DÉTAILLÉE (PREVIEW) */}
        {!loading && !error && selectedCity && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-12 border border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-6 border-b border-slate-100">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-600 font-bold mb-1">
                  <MapPin size={18} />
                  <span className="uppercase tracking-wide text-xs">Résultat de recherche</span>
                </div>
                <h2 className="text-4xl font-extrabold text-slate-900">{selectedCity.name}</h2>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-2 text-slate-500">
                  <Users size={18} className="text-slate-400" />
                  <span className="font-medium text-lg">
                    {selectedCity.population?.toLocaleString()} habitants
                  </span>
                </div>
              </div>

              <div className="mt-6 md:mt-0 flex flex-col items-center md:items-end gap-3">
                {comparatorCities.length < 4 ? (
                  <button
                    onClick={() => addToComparator(selectedCity)}
                    disabled={comparatorCities.some((c) => c.name === selectedCity.name)}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg"
                  >
                    <PlusCircle size={20} />
                    {comparatorCities.some((c) => c.name === selectedCity.name)
                      ? "Déjà ajouté"
                      : "Ajouter au comparateur"}
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-4 py-2 rounded-lg border border-amber-200">
                    <AlertTriangle size={20} />
                    <span className="font-bold text-sm">Comparateur plein</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <IndicatorCard 
                icon={Bike} 
                title="Mobilité Douce" 
                value={selectedCity.mobility} 
                subtitle={
                  selectedCity.stopsRatio 
                    ? `${selectedCity.stopsRatio} arrêts / 1000 hab.` 
                    : "Calcul en cours..."
                }
                color="bg-blue-500 text-blue-500" 
              />
              <IndicatorCard icon={Wind} title="Sobriété Énergie" value={selectedCity.energy} color="bg-yellow-500 text-yellow-500" />
              <IndicatorCard icon={TreeDeciduous} title="Biodiversité" value={selectedCity.biodiversity} color="bg-green-500 text-green-500" />
            </div>
          </div>
        )}

        {/* 2. ZONE COMPARATEUR (EN BAS) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* GRAPHIQUE */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-lg border border-slate-200">
            <div className="mb-6 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <BarChart3 className="text-emerald-600" />
                Comparateur
              </h3>
              <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full">
                <span className={`font-bold ${comparatorCities.length === 4 ? "text-amber-600" : "text-emerald-600"}`}>
                  {comparatorCities.length}
                </span>
                <span className="text-slate-400 text-sm font-medium">/ 4 villes</span>
              </div>
            </div>

            {chartData.length === 0 ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl">
                <Search size={48} className="mb-4 opacity-50" />
                <p>Recherchez et ajoutez des villes pour comparer</p>
              </div>
            ) : (
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fill: "#475569", fontWeight: 600 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px rgba(0,0,0,0.1)" }}
                      cursor={{ fill: "#f1f5f9" }}
                    />
                    <Bar dataKey="mobility" fill="#3b82f6" name="Mobilité" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="energy" fill="#eab308" name="Énergie" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="biodiversity" fill="#22c55e" name="Biodiversité" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* MA SÉLECTION (PANIER) */}
          <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between">
                Ma sélection
                {comparatorCities.length === 4 && (
                  <span className="text-xs text-red-500 font-bold bg-red-50 px-2 py-1 rounded">MAX ATTEINT</span>
                )}
              </h3>

              {comparatorCities.length === 0 ? (
                <p className="text-sm text-slate-400 italic">Vide. Ajoutez des villes depuis la recherche.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {comparatorCities.map((city) => (
                    <div
                      key={city.name}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 group hover:border-emerald-200 transition-colors"
                    >
                      <div>
                        <div className="font-bold text-slate-900">{city.name}</div>
                        <div className="text-xs text-slate-500 mb-1">
                          Score : <span className="font-bold text-emerald-600">{city.score}/100</span>
                        </div>
                        <div className="text-xs text-slate-500 flex items-center gap-1">
                          <Users size={10} />
                          {city.population?.toLocaleString()} hab.
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromComparator(city.name)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* MÉTHODOLOGIE */}
            <div className="bg-emerald-500 bg-opacity-5 p-6 rounded-3xl border border-emerald-500 border-opacity-10">
              <div className="flex items-center gap-2 mb-2 text-emerald-600">
                <Info size={20} />
                <h3 className="font-bold">Info</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Les scores sont calculés sur une base de 100. Les données transport sont mises en cache pour 14 jours.
              </p>
            </div>
          </div>
        </div>
      </section>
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