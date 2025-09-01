import React from "react";
import { useMovieContext } from "../context/MovieContext";

const MovieCard = ({ movie }) => {
  const { isFavourite, addToFavourites, removeFromFavourites } = useMovieContext();
  const favourite = isFavourite(movie.id);

  const poster = movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/400x600?text=No+Image";

  function onFavouriteClick(e) {
    e.preventDefault();
    if (favourite) removeFromFavourites(movie.id);
    else addToFavourites(movie);
  }

  return (
    <div
      className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl transform transition hover:scale-[1.05] hover:shadow-2xl cursor-pointer group relative"
      role="article"
      aria-label={movie?.title || "movie card"}
    >
      {/* poster wrapper */}
      <div className="w-full h-[450px] relative overflow-hidden">
        <img
          src={poster}
          alt={movie?.title || "Poster"}
          loading="lazy"
          className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-110"
        />

        {/* cinematic gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-90 group-hover:opacity-100 transition duration-500" />

        {/* favourite button (UI only) */}
        <button
          onClick={onFavouriteClick}
          aria-label={favourite ? "Remove from favourites" : "Add to favourites"}
          aria-pressed={favourite}
          className={`absolute top-3 right-3 px-3 py-2 rounded-full text-2xl transition duration-300
            ${favourite
              ? "bg-red-500 text-white shadow-lg transform scale-105 opacity-100"
              : "bg-white/10 text-white backdrop-blur-md hover:bg-red-500 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
            }`}
        >
          {favourite ? "❤️" : "♡"}
        </button>
      </div>

      {/* details */}
      <div className="p-4">
        <h3 className="font-bold text-xl text-white truncate group-hover:text-red-400 transition">
          {movie?.title || "Unknown"}
        </h3>
        <p className="text-gray-400 text-sm mt-1">{movie.release_date?.split("-")[0]}</p>
      </div>
    </div>
  );
};

export default MovieCard;
