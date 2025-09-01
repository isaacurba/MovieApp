import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../component/MovieCard";
import { useMovieContext } from "../context/MovieContext";

const Favourites = () => {
  const { favourites } = useMovieContext();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return favourites || [];
    return (favourites || []).filter((m) =>
      (m.title || "").toLowerCase().includes(query.toLowerCase())
    );
  }, [favourites, query]);

  return (
    <section className="px-4 md:px-12 py-10 min-h-screen bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-red-500">
              Your Favourites
            </h1>
            <p className="text-gray-300 mt-1">Movies you saved — revisit them anytime.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search your favourites..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-gray-800 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 w-48 md:w-72"
            />
            <button type="button" onClick={() => setQuery("")} className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition">
              Clear
            </button>
          </form>
        </div>

        {(!favourites || favourites.length === 0) ? (
          <div className="text-center bg-gray-800 p-10 rounded-2xl shadow-lg">
            <div className="mx-auto w-28 h-28 rounded-full bg-red-600/20 flex items-center justify-center mb-4">
              <span className="text-3xl">🎬</span>
            </div>
            <h2 className="text-red-400 font-bold text-2xl mb-2">No favourites yet</h2>
            <p className="text-gray-300 mb-6">Add movies from the Home page and they will appear here.</p>
            <Link to="/" className="inline-block bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition">
              Browse trending
            </Link>
          </div>
        ) : (
          <>
            {filtered.length === 0 && (
              <div className="text-center bg-gray-800 p-8 rounded-lg mb-6">
                <h3 className="text-red-400 font-semibold mb-2">No results</h3>
                <p className="text-gray-300">No favourites match "{query}". Try another term or clear the search.</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filtered.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Favourites;
