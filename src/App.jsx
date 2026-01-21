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
  Droplets,
  CheckCircle2,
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

// --- HEADER ---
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

// --- CARTE INDICATEUR ---
const IndicatorCard = ({
  icon,
  title,
  value,
  color,
  description,
  source,
  max = 100,
}) => {
  const IconComponent = icon;
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between h-full">
      <div>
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
        <h3 className="text-slate-700 text-sm font-bold uppercase tracking-wider mb-2">
          {title}
        </h3>
        <p className="text-xs text-slate-500 mb-4 leading-relaxed min-h-[40px] border-l-2 border-slate-100 pl-2">
          {description}
        </p>
      </div>
      <div>
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden mb-2">
          <div
            className={`h-2 rounded-full ${color.replace("text", "bg").replace("bg-opacity-10", "")}`}
            style={{ width: `${(value / max) * 100}%` }}
          ></div>
        </div>
        {source && (
          <p className="text-[10px] text-slate-400 text-right italic">
            Source : {source}
          </p>
        )}
      </div>
    </div>
  );
};

// --- SÉLECTION DE VILLE ---
const CitySelector = ({ cities, onSelect }) => (
  <div className="max-w-4xl mx-auto mt-8 px-4">
    <h3 className="text-center text-slate-500 mb-6 font-medium">
      Précisez votre recherche ({cities.length} résultats) :
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cities.map((city, idx) => (
        <button
          key={idx}
          onClick={() => onSelect(city)}
          className="bg-white p-6 rounded-2xl border-2 border-slate-100 hover:border-emerald-500 hover:shadow-lg transition-all group text-left"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded group-hover:bg-emerald-100 group-hover:text-emerald-700 transition-colors">
              Commune
            </span>
            <ChevronRight
              className="text-slate-300 group-hover:text-emerald-500"
              size={20}
            />
          </div>
          <h4 className="text-xl font-bold text-slate-800 group-hover:text-emerald-700">
            {city.name}
          </h4>
          <p className="text-sm text-slate-500 mt-1">
            {city.population.toLocaleString()} habitants
          </p>
        </button>
      ))}
    </div>
  </div>
);

// --- PAGES ANNEXES ---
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
            <th className="p-4 font-bold text-slate-900">Méthodologie</th>
            <th className="p-4 font-bold text-slate-900">Source</th>
          </tr>
        </thead>
        <tbody className="text-slate-600 text-sm">
          <tr className="border-b border-slate-100">
            <td className="p-4 font-bold text-yellow-600">
              Sobriété Énergétique
            </td>
            <td className="p-4">Conso élec totale / population.</td>
            <td className="p-4">
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">
                AGENCE ORE (2025)
              </span>
            </td>
          </tr>
          <tr className="border-b border-slate-100">
            <td className="p-4 font-bold text-blue-600">Qualité de l'Air</td>
            <td className="p-4">Simulation densité urbaine.</td>
            <td className="p-4">
              <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-bold">
                SIMULATION
              </span>
            </td>
          </tr>
          <tr className="border-b border-slate-100">
            <td className="p-4 font-bold text-green-600">Eau & Biodiversité</td>
            <td className="p-4">Simulation espaces verts.</td>
            <td className="p-4">
              <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-bold">
                SIMULATION
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);
const Manifesto = () => (
  <div className="container mx-auto px-4 py-16 max-w-4xl">
    <div className="bg-white rounded-3xl shadow-xl p-10 border border-slate-100">
      <h2 className="text-4xl font-extrabold text-slate-900 mb-6">
        Le Manifeste
      </h2>
      <p className="text-xl text-slate-600">
        Rendre la donnée écologique accessible.
      </p>
    </div>
  </div>
);
const Action = () => (
  <div className="container mx-auto px-4 py-16 max-w-3xl">
    <div className="bg-slate-900 rounded-3xl shadow-xl p-10 text-white text-center">
      <h2 className="text-4xl font-extrabold mb-4">Passez à l'action</h2>
      <button className="bg-emerald-600 px-6 py-3 rounded-lg font-bold">
        Je participe
      </button>
    </div>
  </div>
);

// --- APP PRINCIPALE ---
const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null); // Si null on affiche la liste ou rien
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Si on vide la recherche, on remet tout à zéro
    if (!searchTerm) {
      setCities([]);
      setSelectedCity(null);
      return;
    }

    const fetchCities = async () => {
      setLoading(true);
      setError(false);
      // on ne reset pas 'selectedCity' pour éviter que ça clignote quand on tape

      try {
        const res = await fetch(
          `http://127.0.0.1:8000/cities?search=${searchTerm}`,
        );
        if (!res.ok) throw new Error();
        const data = await res.json();
        setCities(data);

        // 1. Cherche si une ville correspond à ce qu'on a tapé
        const exactMatch = data.find(
          (c) => c.name.toLowerCase() === searchTerm.toLowerCase(),
        );

        if (exactMatch) {
          // Si c'est parfait (ex: "Paris" == "Paris"), on sélectionne direct
          setSelectedCity(exactMatch);
        } else {
          // Sinon (ex: "Par"), on désélectionne pour afficher le choix des 3 villes
          setSelectedCity(null);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchCities, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    if (selectedCity && e.target.value !== selectedCity.name) {
      setSelectedCity(null);
    }
  };

  return (
    <main className="flex-grow bg-slate-50">
      <section className="bg-white border-b border-slate-200 pt-20 pb-24 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500 opacity-5 rounded-full -translate-y-1/2 blur-3xl pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold mb-6">
            HACKATHON THE SHIFTERS 2026
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-slate-900">
            Évaluez l'impact écologique <br /> de votre commune
          </h2>

          {/* BARRE DE RECHERCHE */}
          <div className="relative max-w-lg mx-auto mt-8 group">
            <input
              type="text"
              placeholder="Entrez une ville (ex: Lyon...)"
              className="w-full py-5 pl-14 pr-6 rounded-full shadow-xl border border-slate-200 text-lg focus:outline-none focus:ring-4 focus:ring-emerald-500 focus:ring-opacity-40 transition-all"
              value={searchTerm}
              onChange={handleSearch}
            />
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors"
              size={24}
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 -mt-10 mb-20 relative z-20">
        {/* CAS 1 : CHARGEMENT */}
        {loading && (
          <div className="text-center bg-white p-8 rounded-3xl shadow border border-slate-100 max-w-md mx-auto">
            Recherche en cours...
          </div>
        )}

        {/* CAS 2 : ERREUR */}
        {error && (
          <div className="text-center bg-red-50 text-red-600 p-8 rounded-3xl shadow border border-red-100 max-w-md mx-auto">
            Erreur connexion backend.
          </div>
        )}

        {/* CAS 3 : CHOIX DE VILLE (Si pas de Perfect Match) */}
        {!loading && !error && !selectedCity && cities.length > 0 && (
          <CitySelector
            cities={cities}
            onSelect={(city) => {
              setSelectedCity(city);
              setSearchTerm(city.name); // On remplit la barre avec le bon nom
            }}
          />
        )}

        {/* CAS 4 : DASHBOARD (Si ville sélectionnée ou Perfect Match) */}
        {!loading && !error && selectedCity && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
              <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="text-emerald-500" size={20} />
                    <span className="text-emerald-600 font-bold text-xs uppercase tracking-wide">
                      Rapport Officiel
                    </span>
                  </div>
                  <h2 className="text-4xl font-extrabold text-slate-900">
                    {selectedCity.name}
                  </h2>
                  <div className="flex items-center gap-2 mt-2 text-slate-500">
                    <Users size={16} />
                    <span>
                      Population : {selectedCity.population?.toLocaleString()}{" "}
                      habitants
                    </span>
                  </div>
                </div>
                {/* On cache le sélecteur ici car on l'a fait avant, sauf si on veut changer rapidement */}
                {cities.length > 1 && (
                  <button
                    onClick={() => setSelectedCity(null)}
                    className="text-sm text-slate-400 underline hover:text-emerald-600 mt-4 md:mt-0"
                  >
                    Changer de ville
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <IndicatorCard
                  icon={BarChart3}
                  title="Score Global"
                  value={selectedCity.score}
                  color="bg-slate-800 text-slate-800"
                  description="Moyenne pondérée des 3 indicateurs clés de la transition."
                  source="Calcul EcoPolis"
                />
                <IndicatorCard
                  icon={Wind}
                  title="Sobriété Énergie"
                  value={selectedCity.energy}
                  color="bg-yellow-500 text-yellow-500"
                  description="Consommation d'électricité annuelle rapportée au nombre d'habitants. Plus c'est bas, mieux c'est."
                  source="Agence ORE (2025)"
                />
                <IndicatorCard
                  icon={Bike}
                  title="Qualité de l'Air"
                  value={selectedCity.mobility}
                  color="bg-blue-500 text-blue-500"
                  description="Indice de pollution atmosphérique (Particules fines, Ozone)."
                  source="Donnée Simulée"
                />
                <IndicatorCard
                  icon={Droplets}
                  title="Eau & Biodiversité"
                  value={selectedCity.biodiversity}
                  color="bg-green-500 text-green-500"
                  description="Conformité des prélèvements d'eau potable (Bactériologie)."
                  source="Donnée Simulée"
                />
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800 mb-6">
                Comparatif National
              </h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[selectedCity]}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip cursor={{ fill: "transparent" }} />
                    <Legend />
                    <Bar
                      dataKey="energy"
                      fill="#eab308"
                      name="Énergie (Vrai)"
                      radius={[4, 4, 0, 0]}
                      barSize={60}
                    />
                    <Bar
                      dataKey="mobility"
                      fill="#3b82f6"
                      name="Air (Simu)"
                      radius={[4, 4, 0, 0]}
                      barSize={60}
                    />
                    <Bar
                      dataKey="biodiversity"
                      fill="#22c55e"
                      name="Eau (Simu)"
                      radius={[4, 4, 0, 0]}
                      barSize={60}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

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
