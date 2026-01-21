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
  ChevronRight,
  BookOpen,
  Database,
  Send,
  AlertTriangle,
  Users,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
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
const IndicatorCard = ({ icon, title, value, color, max = 100 }) => {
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
      <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-3">
        {title}
      </h3>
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
            <td className="p-4">Open Data Transport</td>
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

// --- PAGE D'ACCUEIL (LOGIQUE PRINCIPALE) ---
const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // APPEL API BACKEND (Connexion temps réel)
  useEffect(() => {
    // Si la recherche est vide, on nettoie tout
    if (!searchTerm) {
      setCities([]);
      setSelectedCity(null);
      return;
    }

    const fetchCities = async () => {
      setLoading(true);
      setError(false);
      try {
        // Connexion à ton backend Python local (port 8000)
        const response = await fetch(
          `http://127.0.0.1:8000/cities?search=${searchTerm}`,
        );

        if (!response.ok) throw new Error("Erreur réseau");

        const data = await response.json();
        setCities(data);

        // Logique de sélection automatique
        if (data.length > 0) {
          // Si on trouve des villes, on sélectionne la première par défaut
          setSelectedCity(data[0]);
        } else {
          // Si on ne trouve RIEN, on désélectionne la ville actuelle pour ne pas induire en erreur
          setSelectedCity(null);
        }
      } catch (err) {
        console.error("Erreur connexion backend:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    // Debounce : on attend 400ms après la frappe avant de lancer la requête
    const timer = setTimeout(() => {
      fetchCities();
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <main className="flex-grow bg-slate-50">
      {/* HERO SECTION : Design corrigé (Fond blanc / Texte sombre) */}
      <section className="bg-white border-b border-slate-200 pt-20 pb-24 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500 opacity-5 rounded-full -translate-y-1/2 blur-3xl pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold mb-6">
            HACKATHON THE SHIFTERS 2026
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight text-slate-900">
            Évaluez l'impact écologique <br /> de votre commune
          </h2>
          <p className="text-slate-600 mb-10 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Données en temps réel (API Géo) sur la mobilité, l'énergie et la
            biodiversité.
          </p>

          {/* Barre de recherche */}
          <div className="relative max-w-lg mx-auto group">
            <input
              type="text"
              placeholder="Recherchez une ville (ex: Nantes...)"
              className="w-full py-5 pl-14 pr-6 rounded-full text-slate-800 bg-white shadow-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-emerald-500 focus:ring-opacity-40 transition-all text-lg placeholder:text-slate-400"
              value={searchTerm}
              onChange={handleSearch}
            />
            <Search
              className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors"
              size={24}
            />
          </div>
        </div>
      </section>

      {/* DASHBOARD SECTION */}
      <section className="container mx-auto px-4 -mt-10 relative z-20 mb-20">
        {/* ÉTAT : CHARGEMENT */}
        {loading && (
          <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-200 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
            <p className="text-slate-500 font-medium">
              Récupération des données...
            </p>
          </div>
        )}

        {/* ÉTAT : ERREUR SERVEUR */}
        {error && !loading && (
          <div className="bg-red-50 p-8 rounded-3xl border border-red-200 text-center text-red-700">
            <AlertTriangle className="mx-auto mb-2" size={32} />
            <h3 className="font-bold text-lg">Erreur de connexion</h3>
            <p>Vérifiez que votre terminal backend tourne bien (port 8000).</p>
          </div>
        )}

        {/* ÉTAT : AUCUNE VILLE TROUVÉE (Ce que tu voulais !) */}
        {!loading && !error && cities.length === 0 && searchTerm && (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 shadow-lg">
            <div className="inline-block p-4 rounded-full bg-slate-100 mb-4">
              <Search size={40} className="text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">
              Aucune ville trouvée
            </h3>
            <p className="text-slate-500">
              Nous n'avons pas trouvé de résultat pour "
              <span className="font-bold text-slate-900">{searchTerm}</span>".
            </p>
            <p className="text-sm text-slate-400 mt-2">
              Essayez de vérifier l'orthographe.
            </p>
          </div>
        )}

        {/* ÉTAT : AFFICHAGE DES RÉSULTATS */}
        {!loading && !error && selectedCity && (
          <>
            <div className="bg-white rounded-3xl shadow-xl p-8 mb-12 border border-slate-200">
              <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-6 border-b border-slate-100">
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-600 font-bold mb-1">
                    <MapPin size={18} />
                    <span className="uppercase tracking-wide text-xs">
                      Données Officielles
                    </span>
                  </div>
                  <h2 className="text-4xl font-extrabold text-slate-900">
                    {selectedCity.name}
                  </h2>
                  {/* AFFICHAGE DE LA POPULATION RÉELLE */}
                  <div className="flex items-center justify-center md:justify-start gap-2 mt-2 text-slate-500">
                    <Users size={16} />
                    <span className="font-medium">
                      Population : {selectedCity.population?.toLocaleString()}{" "}
                      habitants
                    </span>
                  </div>
                </div>

                {/* Sélecteur si plusieurs villes portent le même nom */}
                {cities.length > 1 && (
                  <div className="mt-4 md:mt-0">
                    <label className="block text-xs font-bold text-slate-400 mb-1 ml-1">
                      Villes homonymes
                    </label>
                    <select
                      className="bg-slate-50 border border-slate-200 text-slate-700 font-medium rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5 outline-none cursor-pointer"
                      onChange={(e) => {
                        const city = cities.find(
                          (c) => c.name === e.target.value,
                        ); // Attention: avec des vrais noms, l'ID serait mieux
                        if (city) setSelectedCity(city);
                      }}
                      value={selectedCity.name}
                    >
                      {cities.map((c, index) => (
                        <option key={index} value={c.name}>
                          {c.name} ({c.population})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <IndicatorCard
                  icon={BarChart3}
                  title="Score Global"
                  value={selectedCity.score}
                  color="bg-slate-800 text-slate-800"
                />
                <IndicatorCard
                  icon={Bike}
                  title="Mobilité Douce"
                  value={selectedCity.mobility}
                  color="bg-blue-500 text-blue-500"
                />
                <IndicatorCard
                  icon={Wind}
                  title="Sobriété Énergie"
                  value={selectedCity.energy}
                  color="bg-yellow-500 text-yellow-500"
                />
                <IndicatorCard
                  icon={TreeDeciduous}
                  title="Biodiversité"
                  value={selectedCity.biodiversity}
                  color="bg-green-500 text-green-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-lg border border-slate-200">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-800">
                    Comparateur National
                  </h3>
                </div>
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={cities}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e2e8f0"
                      />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: "#475569" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "12px",
                          border: "none",
                          boxShadow: "0 10px 15px rgba(0,0,0,0.1)",
                        }}
                      />
                      <Bar
                        dataKey="mobility"
                        fill="#3b82f6"
                        name="Mobilité"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="energy"
                        fill="#eab308"
                        name="Énergie"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="biodiversity"
                        fill="#22c55e"
                        name="Biodiversité"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="bg-emerald-500 bg-opacity-5 p-8 rounded-3xl border border-emerald-500 border-opacity-20">
                  <div className="flex items-center gap-3 mb-4 text-emerald-600">
                    <Info size={24} />
                    <h3 className="font-bold text-lg">Méthodologie</h3>
                  </div>
                  <p className="text-sm text-slate-600">
                    Scores simulés pour le Hackathon. Données démographiques
                    réelles (API Géo).
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ÉTAT INITIAL (RIEN TAPÉ) */}
        {!loading && !searchTerm && (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
            <p className="text-xl text-slate-500">
              Tapez le nom d'une ville ci-dessus pour voir son score écologique.
            </p>
          </div>
        )}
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
