import React from "react";

const MovieCard = ({ movie }) => {
  const poster = movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/400x600?text=No+Image";

  function onFavouriteClick(e) {
    e.stopPropagation(); // prevent card-level clicks if you add them later
    alert("clicked");
  }

  return (
    <div
      className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transform transition hover:scale-[1.02] cursor-pointer group"
      role="article"
      aria-label={movie?.title || "movie card"}
    >
      {/* wrapper reserves the height so content below is pushed down */}
      <div className="w-full h-80 md:h-96 lg:h-[520px] relative overflow-hidden">
        <img
          src={poster}
          alt={movie?.title || "Poster"}
          className="w-full h-full object-cover block"
        />

        {/* gradient overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none" />  
        {/* favourite button: invisible until hover */}
        <button
          onClick={onFavouriteClick}
          className="absolute top-3 right-3 bg-black backdrop-blur-sm text-white px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition duration-300"
          aria-label="add to favourites"
        >
          ♡
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg line-clamp-1">{movie?.title || "Unknown"}</h3>
        <p className="text-gray-400 text-sm">{movie?.release_date || "—"}</p>
      </div>
    </div>
  );
};

export default MovieCard;
