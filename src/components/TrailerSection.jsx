import React, { useState, useEffect } from 'react'
import ReactPlayer from 'react-player'
import BlurCircle from './BlurCircle'
import { PlayCircleIcon } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
 

const TrailerSection = () => {
  const { api } = useAppContext()
  const [trailers, setTrailers] = useState([])
  const [currentTrailer, setCurrentTrailer] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchTrailers = async () => {
    try {
      const { data } = await api.get('/api/trailer/all')
      if (data.success && data.trailers.length > 0) {
        setTrailers(data.trailers)
        setCurrentTrailer(data.trailers[0])
      }
    } catch (error) {
      console.error('Error fetching trailers:', error)
      // Fallback to dummy data if API fails
      const fallbackTrailers = [
        {
          id: 1,
          title: "The Shawshank Redemption",
          url: "https://www.youtube.com/watch?v=6hB3S9bIaco",
          thumbnail: "https://img.youtube.com/vi/6hB3S9bIaco/maxresdefault.jpg"
        },
        {
          id: 2,
          title: "The Dark Knight",
          url: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
          thumbnail: "https://img.youtube.com/vi/EXeTwQWrcwY/maxresdefault.jpg"
        },
        {
          id: 3,
          title: "Inception",
          url: "https://www.youtube.com/watch?v=YoHD9XEInc0",
          thumbnail: "https://img.youtube.com/vi/YoHD9XEInc0/maxresdefault.jpg"
        },
        {
          id: 4,
          title: "The Matrix",
          url: "https://www.youtube.com/watch?v=vKQi3bBA1y8",
          thumbnail: "https://img.youtube.com/vi/vKQi3bBA1y8/maxresdefault.jpg"
        }
      ]
      setTrailers(fallbackTrailers)
      setCurrentTrailer(fallbackTrailers[0])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTrailers()
  }, [])

  if (loading) {
    return (
      <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
        <p className='text-gray-300 font-medium text-lg max-w-[960px] mx-auto'>Trailers</p>
        <div className='flex items-center justify-center mt-6 h-96'>
          <div className='text-gray-400'>Loading trailers...</div>
        </div>
      </div>
    )
  }

  if (!currentTrailer) {
    return (
      <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
        <p className='text-gray-300 font-medium text-lg max-w-[960px] mx-auto'>Trailers</p>
        <div className='flex items-center justify-center mt-6 h-96'>
          <div className='text-gray-400'>No trailers available</div>
        </div>
      </div>
    )
  }

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
        <p className='text-gray-300 font-medium text-lg max-w-[960px] mx-auto'>Trailers</p>
        
       <div className='relative mt-6'>
         <BlurCircle top='-100px' right='-100px'/>
         <ReactPlayer 
            url={currentTrailer.url} 
            controls={true}
            className="mx-auto max-w-full" 
            width="960px" 
            height="540px"
         />
       </div>

       <div className='group grid grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto'>
        {trailers.map((trailer)=>(
            <div key={trailer.id} className='relative group-hover:opacity-50 hover:-translate-y-1 duration-300
            transition max-md:h-60 md:max-h-60 cursor-pointer' onClick={()=>
                setCurrentTrailer(trailer)}>

                <img src={trailer.thumbnail} alt={trailer.title} className='rounded-lg w-full h-full object-cover brightness-75'/>
                <PlayCircleIcon strokeWidth={1.6} className='absolute top-1/2
                left-1/2 w-5 md:w-8 h-5 md:h-12 transform -translate-x-1/2
                -translate-y-1/2'/>
            </div>
        ))}

       </div> 
     </div>
  )
}

export default TrailerSection
