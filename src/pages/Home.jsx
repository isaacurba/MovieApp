import {useState} from 'react'
import MovieCard from "../component/MovieCard"

const Favourites = () => {

  const [SearchQuery, setSearchQuery] = useState("")

    const movies = [
        {
            id: 1,
            title: "john wick",
            release_date: "2020"
        },
        {
            id: 2,
            title: "superman",
            release_date: "2022"
        },
        {
            id: 3,
            title: "Avengers",
            release_date: "2023"
        },
        {
            id: 4,
            title: "Alienoid",
            release_date: "2024"
        }                        
    ]

    const handleSearch = (e)=>{
      e.preventDefault()
        alert(SearchQuery)
    }

  return (
    <section>
      <div>
        <form action="" onSubmit={handleSearch} className='py-10 flex justify-center items-center gap-5'>
          <input type="text" placeholder='Search for movies' className='bg-gray-300 w-3/4 md:w-60 py-1 border-none'
            value={SearchQuery}
            onChange={(e)=> setSearchQuery(e.target.value)}
          />

          <button type='submit' className='bg-red-500 px-2 rounded-sm text-white py-1'>Search</button>
        </form>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-11/12 m-auto'>

          {movies.map((movie) =>(
            // movie.title.toLowerCase().startsWith(SearchQuery)&& KEEP NOTE OF THIS
            (<MovieCard 
                movie={movie}
                key={movie.id}
            />)
          ))}
        </div>     

      </div>
    </section>

  )
}

export default Favourites
