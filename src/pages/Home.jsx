import React, { useState, useEffect } from "react";
import MovieCard from "../component/MovieCard";
import { searchMovies, getPopularMovies } from "../component/services/api";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const searchResult = await searchMovies(searchQuery);
      setMovies(searchResult);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gray-900 text-white px-4 md:px-12 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-red-500 mb-4">
          Welcome to Movie App
        </h1>
        <p className="text-gray-300 max-w-xl mx-auto">
          Discover, search, and add your favourite movies. Explore trending
          titles and enjoy a cinematic experience from your browser.
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex justify-center items-center gap-4 mb-10">
        <input
          type="text"
          placeholder="Search for movies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-gray-800 text-white w-3/4 md:w-64 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        />
        <button type="submit" className="bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600 transition">
          Search
        </button>
      </form>

      {error && <div className="text-red-400 mb-4">{error}</div>}

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="ml-3 text-gray-300 text-lg animate-pulse">Loading movies...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Home;
