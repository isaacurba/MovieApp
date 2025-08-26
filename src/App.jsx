import Favourites from "./pages/Favourites"
import Home from "./pages/Home"
import { Routes, Route } from "react-router-dom"
import NavBar from "./component/Navbar"
function App() {

  return (
    <>
    <NavBar />
      <main className='bg-gray-600 h-full'>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/favourites" element={<Favourites />}/>
        </Routes>
      </main>
    </>
  )
}

export default App
