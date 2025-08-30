import React, { useState, useEffect } from "react";
import MovieCard from "../component/MovieCard";
import { searchMovies, getPopularMovies } from "../component/services/api";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPopularMovies = async () => {

      try {
        const popularMovies = await getPopularMovies()
        setMovies(popularMovies)
      }catch(err){
        console.log(err)
        setError("Failed to load movies...")
      }
      finally {
        setLoading(false)
      }
    }

    loadPopularMovies()
  }, [])

    const handleSearch = (e)=>{
      e.preventDefault()
        alert(searchQuery)
    }

  // const filtered = movies.filter((m) =>
  //   m.title.toLowerCase().includes(searchQuery.toLowerCase())
  // );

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

      <form
        onSubmit={handleSearch}
        className="flex justify-center items-center gap-4 mb-10"
      >
        <input
          type="text"
          placeholder="Search for movies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-gray-800 text-white w-3/4 md:w-64 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        />
        <button
          type="submit"
          className="bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600 transition"
        >
          submit
        </button>
      </form>

      {/* {filtered.length === 0 ? (
        <div className="flex justify-center">
          <div className="bg-gray-700 p-10 rounded-xl text-center w-full md:w-2/3 lg:w-1/2">
            <h2 className="text-red-500 font-bold text-2xl mb-2">
              No Movies Found
            </h2>
            <p>Try searching for another movie title!</p>
          </div>
        </div>
      ) : ( */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <MovieCard movie={movie} 
            key={movie.id} 
            />
          ))}
        </div>
      {/* )} */}
    </section>
  );
};

export default Home;
