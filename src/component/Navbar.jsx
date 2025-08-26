import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='bg-black'>
        <div className='flex justify-between items-center text-red-500 py-4 font-bold w-[90%] m-auto'>
            <div>
                <Link to="/">Movie App</Link>
            </div>
            <div>
                <ul className='flex gap-4 md:gap-10'>
                    <li><Link to="/" className='hover:bg-gray-300 px-2'>Home</Link></li>
                    <li><Link to="/favourites" className='hover:bg-gray-300 px-2'>Favourites</Link></li>
                </ul>
            </div>
        </div>

    </nav>
  )
}

export default Navbar
