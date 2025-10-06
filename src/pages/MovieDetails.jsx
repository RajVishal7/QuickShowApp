import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { dummyDateTimeData, dummyShowsData } from '../assets/assets'
import BlurCircle from '../components/BlurCircle'
import { Heart, PlayCircleIcon, StarIcon } from 'lucide-react'
import timeFormate from '../lib/timeFormate'
import DateSelect from '../components/DateSelect'
import MovieCard from '../components/MovieCard'
import Loading from '../components/Loading'
import TrailerModal from '../components/TrailerModal'
import { useAppContext } from '../context/AppContext'
import { getTrailerUrl } from '../utils/trailerUtils'
import toast from 'react-hot-toast'

const MoviesDetails = () => {

  const navigate = useNavigate()
  const { id } = useParams()
  const [show, setShow] = useState(null)
  const [isTrailerOpen, setIsTrailerOpen] = useState(false)
  const [trailerUrl, setTrailerUrl] = useState('')
  
  console.log("show", show)
  const {shows, api, getToken, user, fetchFavoriteMovies, 
    favoriteMovies, getImageUrl} = useAppContext()

  const getShow = async () => {
    
    try{
      const {data} = await api.get(`/api/show/${id}`)
      console.log("API Response:", data)
       if(data.success){
        setShow(data)
       }
    }catch (error) {
        console.log(error)
    }
}

   const handleFavorite = async () => {

  try {

    if(!user) return toast.error("please login to proceed");

    const {data} = await api.post('/api/user/update-favorite', {movieId: id},
    {headers: {Authorization: `Bearer ${await getToken()}`}})

    if(data.success){
      await fetchFavoriteMovies()
      toast.success(data.message)
    }
  } catch (error) {
  console.log(error)
  }
 }

  const handleTrailerClick = () => {
    if (show && show.title) {
      const url = getTrailerUrl(show.title)
      setTrailerUrl(url)
      setIsTrailerOpen(true)
    }
  }

  const closeTrailer = () => {
    setIsTrailerOpen(false)
    setTrailerUrl('')
  }

  useEffect(() => {
    getShow()
  }, [id])


  return show ? (
    <div className='px-6 md:px-16 lg:px-30 md:pt-50'>
    <div className='flex flex-col md:flex-row gap-8 max-w-6xl mx-auto'>
  
    {(show.casts || []).slice(0, 12).map((actor, index) => (
  <div key={index} className='flex flex-col items-center text-center'>
    {actor.profile_path ? (
      <img
        src={getImageUrl(actor.profile_path)}
        alt={actor.name}
        className='rounded-full h-20 md:h-20 aspect-square object-cover'
      />
    ) : (
      <div className='rounded-full h-20 md:h-20 aspect-square bg-gray-700 flex items-center justify-center text-xs text-white'>
        N/A
      </div>
    )}
    <p className='font-medium text-xs mt-3'>{actor.name}</p>
  </div>
))}

  
      <div className="relative flex flex-col gap-3">
        <BlurCircle top="-100px" left="-100px" />
  
        {/* Language */}
        <p className="text-primary">
          {show.original_language?.toUpperCase() || "Unknown"}
        </p>
  
        {/* Title */}
        <h1 className="text-4xl font-semibold max-w-96 text-balance">
          {show.title}
        </h1>
  
        {/* Rating */}
        <div className="flex items-center gap-2 text-gray-3">
          <StarIcon className="w-5 h-5 text-primary fill-primary" />
          {show.vote_average?.toFixed(1) || "N/A"} User Rating
        </div>
  
        {/* Overview */}
        <p className="text-gray-400 mt-2 text-sm leading-tight max-w-xl">
          {show.overview}
        </p>
  
        {/* Runtime • Genres • Year */}
        <p>
          {timeFormate(show.runtime)} •{" "}
          {show.genres?.map((g) => g.name).join(", ") || "Unknown"} •{" "}
          {show.release_date?.split("-")[0] || "Unknown"}
        </p>
  
        {/* Buttons */}
        <div className='flex items-center flex-wrap gap-4 mt-4'>
          <button 
            onClick={handleTrailerClick}
            className='flex items-center gap-2 px-7 py-3 text-sm
            bg-gray-800 hover:bg-gray-900 transition rounded-md font-medium
            cursor-pointer active:scale-95'>
            <PlayCircleIcon className="w-5 h-5" />
            Watch Trailer
          </button>
          <a href="#dateSelect" className='px-10 py-3 text-sm bg-primary
            hover:bg-primary-dull transition rounded-md font-medium cursor-pointer
            active:scale-95'>Buy Tickets</a>
          <button onClick={handleFavorite} className='bg-gray-700 p-2.5
            rounded-full transition cursor-pointer active:scale-95'>
            <Heart className={`w-5 h-5 ${favoriteMovies.find(movie => movie._id === id)
              ? 'fill-primary text-primary' : ""}`} />
          </button>
        </div>
      </div>
    </div>
  
    {/* Cast Section */}
    <p className='text-lg font-medium mt-20'>Your Favorite Cast</p>
    <div className='overflow-x-auto no-scrollbar mt-8 pb-4'>
      <div className='flex items-center gap-4 w-max px-4'>
        {(show.casts || []).slice(0, 12).map((actor, index) => (
          <div key={index} className='flex flex-col items-center text-center'>
            <img
              src={getImageUrl(actor.profile_path || '')}
              alt={actor.name}
              className='rounded-full h-20 md:h-20 aspect-square object-cover'
            />
            <p className='font-medium text-xs mt-3'>{actor.name}</p>
          </div>
        ))}
      </div>
    </div>
  
    <DateSelect dateTime={show.dateTime || {}} id={id} />
  
    <p className='text-lg font-medium mt-20 mb-8'>You MAY Also Like</p>
    <div className='flex flex-wrap max-sm:justify-center gap-8'>
      {shows.slice(0, 4).map((movie, index) => (
        <MovieCard key={movie._id || movie.id || index} movie={movie} />
      ))}
    </div>
  
    <div className='flex justify-center mt-20'>
      <button onClick={() => { navigate('/movies'); scrollTo(0, 0) }}
        className='px-10 py-3 text-sm bg-primary hover:bg-primary-dull
          transition rounded-md font-medium cursor-pointer'>
        Show more
      </button>
    </div>

    {/* Trailer Modal */}
    <TrailerModal
      isOpen={isTrailerOpen}
      onClose={closeTrailer}
      trailerUrl={trailerUrl}
      movieTitle={show?.title || ''}
    />
  </div>
  
  ) : <Loading />
}

export default MoviesDetails
