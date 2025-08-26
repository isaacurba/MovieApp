import React from 'react'

const Favourites = () => {
  return (
  <section className='flex justify-center text-center'>
    <div className='bg-gray-400 py-10 px-5 my-10 rounded-xl md:w-full w-[90%]'>
      <h2 className='text-red-500 font-bold'>No Favourites movies yet</h2>
      <p>Start adding movies to your favourite and they will appear here</p>
    </div>
  </section>
  )
}

export default Favourites
