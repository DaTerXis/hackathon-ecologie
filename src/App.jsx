import React, { useState } from "react";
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

// --- DONNÉES SIMULÉES ---
const MOCK_DATA = [
  { name: "Nantes", score: 85, mobility: 90, energy: 75, biodiversity: 80 },
  { name: "Bordeaux", score: 78, mobility: 85, energy: 60, biodiversity: 90 },
  { name: "Lyon", score: 72, mobility: 95, energy: 50, biodiversity: 65 },
  { name: "Paris", score: 68, mobility: 98, energy: 40, biodiversity: 50 },
  { name: "Strasbourg", score: 82, mobility: 92, energy: 70, biodiversity: 75 },
  { name: "Grenoble", score: 88, mobility: 85, energy: 85, biodiversity: 85 },
  { name: "Marseille", score: 65, mobility: 60, energy: 70, biodiversity: 65 },
  { name: "Lille", score: 74, mobility: 80, energy: 65, biodiversity: 70 },
];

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

// --- PAGE : MANIFESTE ---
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
          The Shifters et Epitech pour réinventer le débat citoyen.
        </p>
        <p>
          Notre mission : mesurer, visualiser et comparer les actions
          environnementales.
        </p>
        <div className="bg-emerald-50 p-6 rounded-xl mt-8 border border-emerald-100 text-emerald-800 italic font-medium">
          "Le numérique au service de la transition écologique."
        </div>
      </div>
    </div>
  </div>
);

// --- PAGE : DONNÉES ---
const DataSources = () => (
  <div className="container mx-auto px-4 py-16">
    <div className="bg-white rounded-3xl shadow-xl p-10 border border-slate-100">
      <div className="flex items-center gap-3 mb-8">
        <Database className="text-emerald-600" size={32} />
        <h2 className="text-4xl font-extrabold text-slate-900">
          Sources de Données 2026
        </h2>
      </div>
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
          <tr className="border-b border-slate-100">
            <td className="p-4 font-bold text-green-600">Biodiversité</td>
            <td className="p-4">INPN</td>
            <td className="p-4">
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">
                SCIENTIFIQUE
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

// --- PAGE : ACTION ---
const Action = () => (
  <div className="container mx-auto px-4 py-16 max-w-3xl">
    <div className="bg-slate-900 rounded-3xl shadow-xl p-10 text-white text-center">
      <Send className="mx-auto text-emerald-500 mb-6" size={48} />
      <h2 className="text-4xl font-extrabold mb-4">Passez à l'action</h2>
      <p className="text-slate-300 text-lg mb-8">
        Rejoignez le mouvement pour 2026.
      </p>
      <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors">
        Je participe
      </button>
    </div>
  </div>
);

// --- PAGE : ACCUEIL (DASHBOARD) ---
const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState(MOCK_DATA[0]);

  const filteredData = MOCK_DATA.filter((city) =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const displayData = filteredData.length > 0 ? filteredData : MOCK_DATA;

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    const exactMatch = MOCK_DATA.find(
      (c) => c.name.toLowerCase() === term.toLowerCase(),
    );
    if (exactMatch) setSelectedCity(exactMatch);
  };

  return (
    <main className="flex-grow bg-slate-50">
      {/* HERO SECTION CORRIGÉE : Fond CLAIR et Texte SOMBRE */}
      <section className="bg-white border-b border-slate-200 pt-20 pb-24 px-4 text-center relative overflow-hidden">
        {/* Déco d'arrière plan subtile */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500 opacity-5 rounded-full -translate-y-1/2 blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold mb-6">
            HACKATHON THE SHIFTERS 2026
          </span>

          {/* TITRE : Couleur forcée en Slate-900 (Noir doux) */}
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight text-slate-900">
            Évaluez l'impact écologique <br /> de votre commune
          </h2>

          <p className="text-slate-600 mb-10 text-lg md:text-xl max-w-2xl mx-auto font-light">
            EcoPolis analyse les données de mobilité, d'énergie et de
            biodiversité pour éclairer le vote municipal.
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
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12 border border-slate-200">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-6 border-b border-slate-100">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-600 font-bold mb-1">
                <MapPin size={18} />
                <span className="uppercase tracking-wide text-xs">
                  Analyse Détaillée
                </span>
              </div>
              <h2 className="text-4xl font-extrabold text-slate-900">
                {selectedCity.name}
              </h2>
            </div>
            <div className="mt-4 md:mt-0">
              <select
                className="bg-slate-50 border border-slate-200 text-slate-700 font-medium rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5 outline-none cursor-pointer"
                onChange={(e) => {
                  const city = MOCK_DATA.find((c) => c.name === e.target.value);
                  if (city) setSelectedCity(city);
                }}
                value={selectedCity.name}
              >
                {MOCK_DATA.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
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
                  data={displayData}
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
                Basé sur le référentiel 2026 de l'ADEME.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

// --- APP PRINCIPALE ---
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
