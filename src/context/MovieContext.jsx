// src/context/MovieContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const storedFavs = localStorage.getItem("favourites");
    if (storedFavs) setFavourites(JSON.parse(storedFavs));
  }, []);

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const addToFavourites = (movie) => {
    setFavourites((prev) => [...prev, movie]);
  };

  const removeFromFavourites = (movieId) => {
    setFavourites((prev) => prev.filter((m) => m.id !== movieId));
  };

  const isFavourite = (movieId) => {
    return favourites.some((m) => m.id === movieId);
  };

  const values = {
    favourites,
    addToFavourites,
    removeFromFavourites,
    isFavourite,
  };

  return <MovieContext.Provider value={values}>{children}</MovieContext.Provider>;
};
