import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";

const INPUT_STYLE =
  "w-full px-5 py-4 text-white placeholder-gray-400 border border-white/20 rounded-xl bg-white/5 shadow-inner focus:ring-4 focus:ring-lime-400/40 transition";
const LABEL_STYLE =
  "absolute -top-2 left-4 text-xs font-semibold text-green-300 bg-[#0a192f] px-1 rounded-full z-10";

export default function DestinationSearch({ onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCities = async (text) => {
    setLoading(true);
    let list = [];

    try {
      const geo = await fetch(
        `https://geodb-free-service.wirefreethought.com/v1/geo/cities?limit=8&namePrefix=${text}`
      );
      const geoData = await geo.json();

      if (geoData?.data?.length > 0) {
        list = geoData.data.map((c) => ({
          name: `${c.city}, ${c.country}`,
        }));
      }
    } catch {}

    if (list.length === 0) {
      try {
        const osm = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=8&q=${text}`
        );
        const osmData = await osm.json();

        list = osmData.map((p) => ({
          name: p.display_name,
        }));
      } catch {}
    }

    setResults(list);
    setLoading(false);
  };

  // ✅ Debounce search
  useEffect(() => {
    if (query.length <= 1) {
      setResults([]);
      return;
    }

    const timer = setTimeout(() => fetchCities(query), 350);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="relative w-full">
      <div className="relative mb-6">
        {query && (
          <label className={LABEL_STYLE}>Destination</label>
        )}

        <MapPin className="absolute left-4 top-4 text-teal-900 w-5 h-5" />

        <input
          type="text"
          value={query}
          placeholder="Search destination..."
          onChange={(e) => setQuery(e.target.value)}
          className={`${INPUT_STYLE} pl-12`}
        />
      </div>

      {loading && (
        <div className="absolute right-4 top-3 text-green-200 text-xs">
          Loading...
        </div>
      )}

      {results.length > 0 && (
        <ul className="absolute bg-[#0f2237] border border-white/20 left-0 right-0 mt-1 rounded-xl shadow-xl max-h-60 overflow-y-auto z-50 backdrop-blur-md">
          {results.map((city, i) => (
            <li
              key={i}
              onClick={() => {
                setQuery(city.name);
                setResults([]);
                onSelect && onSelect(city.name);
              }}
              className="p-3 text-gray-200 hover:bg-white/10 cursor-pointer"
            >
              {city.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
