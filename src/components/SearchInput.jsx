import { useState, useEffect } from "react";

export default function SearchInput({ onSearch }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.trim() === "") {
      onSearch(""); // Limpiar resultados si no hay query
      setLoading(false);
      return;
    }

    setLoading(true);

    // Simula una búsqueda con delay (puedes quitar el timeout si onSearch es async)
    const timeout = setTimeout(async () => {
      await onSearch(query);
      setLoading(false);
    }, 500); // Medio segundo de espera

    return () => clearTimeout(timeout);
  }, [query, onSearch]);

  return (
    <div className="relative w-full max-w-md mx-auto">
      <input
        className="w-full p-3 pr-12 border border-gray-300 rounded-lg shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700 placeholder-gray-400"
        type="text"
        placeholder="Buscar usuarios, intereses o perfiles"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {/* Spinner a la derecha del input */}
      {loading && (
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
          <svg
            className="animate-spin h-6 w-6 text-indigo-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
        </div>
      )}
    </div>
  );
}
