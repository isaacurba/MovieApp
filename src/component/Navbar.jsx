import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="bg-black/90 backdrop-blur-md sticky top-0 z-50 shadow-md">
      <div className="flex justify-between items-center text-red-500 py-4 px-6 md:px-12 font-bold">
        <Link to="/" className="text-2xl">
          Movie App
        </Link>

        <ul className="flex gap-4 items-center">
          <li>
            <Link
              to="/"
              className={`px-3 py-1 rounded hover:bg-red-500/30 transition ${
                location.pathname === "/" ? "bg-red-500/50" : ""
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/favourites"
              className={`px-3 py-1 rounded hover:bg-red-500/30 transition ${
                location.pathname === "/favourites" ? "bg-red-500/50" : ""
              }`}
            >
              Favourites
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
