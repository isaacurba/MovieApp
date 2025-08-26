import React from 'react'

const MovieCard = ({movie}) => {

    const onFavouriteClick = ()=>{
        alert("clicked")
    }

  return (
    <section>
        <div className="relative group shadow-md bg-white overflow-hidden hover:bg-gray-300 transition-colors duration-300 rounded-lg flex flex-col justify-between h-[500px] md:h-[500px] cursor-pointer">

            <div className="relative">
                <img src={movie.url} alt={movie.title} />
                <div className="object-cover">
                    <button onClick={onFavouriteClick} className='absolute right-3 top-3 text-white bg-black/70 px-3 py-1 rounded-lg opacity-0  group-hover:opacity-100 transition-opacity duration-300'>
                        {/* ❤ */} +
                    </button>
                </div>             
            </div>

            <div className="movie-info ">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>

        </div>
    </section>

  )
}

export default MovieCard
