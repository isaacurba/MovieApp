import React, { useEffect, useState } from "react";
import MovieCard from "../component/MovieCard";

const FAV_KEY = "fav_movies";

const readFavs = () => {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
  } catch {
    return [];
  }
};

const Favourites = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [favs, setFavs] = useState(readFavs());

  // update when localStorage changes in other tabs or when MovieCard toggles
  useEffect(() => {
    const onStorage = () => setFavs(readFavs());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // callback: MovieCard will call this when it changes localStorage
  const handleFavChange = (newFavs) => {
    setFavs(newFavs);
  };

  const filtered = favs.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="px-4 md:px-12 py-10">
      <form className="flex justify-center items-center gap-4 mb-8" onSubmit={(e)=>e.preventDefault()}>
        <input
          type="text"
          placeholder="Search favourites"
          className="bg-gray-800 text-white w-3/4 md:w-60 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          type="button"
          onClick={() => setSearchQuery("")}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Clear
        </button>
      </form>

      {favs.length === 0 ? (
        <div className="text-center bg-gray-700 p-8 rounded-lg">
          <h2 className="text-red-500 font-bold text-xl mb-2">No Favourites yet</h2>
          <p>Start adding movies from Home and they will appear here!</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center bg-gray-700 p-8 rounded-lg">
          <h2 className="text-red-500 font-bold text-xl mb-2">No results</h2>
          <p>Try a different search</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((movie) => (
            <MovieCard movie={movie} key={movie.id} onFavChange={handleFavChange} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Favourites;
