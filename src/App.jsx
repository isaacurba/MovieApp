// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import { MovieProvider } from "./context/MovieContext";
import Favourites from "./pages/Favourites";

function App() {
  return (
    <MovieProvider>
      {/* keep your page-level styling here (not on the provider itself) */}
      <div className="bg-gray-900 min-h-screen text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favourites" element={<Favourites />} />
          </Routes>
        </main>
      </div>
    </MovieProvider>
  );
}

export default App;
