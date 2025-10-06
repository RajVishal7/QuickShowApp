// Utility function to generate trailer URLs based on movie titles
export const getTrailerUrl = (movieTitle) => {
  // Common movie trailers mapping
  const trailerMap = {
    'The Shawshank Redemption': 'https://www.youtube.com/watch?v=6hB3S9bIaco',
    'The Godfather': 'https://www.youtube.com/watch?v=sY1S34973zA',
    'The Dark Knight': 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    'The Godfather Part II': 'https://www.youtube.com/watch?v=9O1Iy9od7-A',
    '12 Angry Men': 'https://www.youtube.com/watch?v=A7CBKT0PWFA',
    'Schindler\'s List': 'https://www.youtube.com/watch?v=gG22XNhtnoY',
    'The Lord of the Rings: The Return of the King': 'https://www.youtube.com/watch?v=r5X-hFf6Bwo',
    'Pulp Fiction': 'https://www.youtube.com/watch?v=s7EdQ4FqbhY',
    'The Good, the Bad and the Ugly': 'https://www.youtube.com/watch?v=WCN5JJY_wiA',
    'The Matrix': 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
    'Forrest Gump': 'https://www.youtube.com/watch?v=bLvqoHBptjg',
    'Inception': 'https://www.youtube.com/watch?v=YoHD9XEInc0',
    'Se7en': 'https://www.youtube.com/watch?v=znmZoVkCjpI',
    'It\'s a Wonderful Life': 'https://www.youtube.com/watch?v=iLR3gZrU2Xo',
    'Fight Club': 'https://www.youtube.com/watch?v=SUXWAEX2jlg',
    'Life Is Beautiful': 'https://www.youtube.com/watch?v=pvEMML3qZtk',
    'The Lord of the Rings: The Fellowship of the Ring': 'https://www.youtube.com/watch?v=V75dMMIW2B4',
    'Interstellar': 'https://www.youtube.com/watch?v=2LqzF5WauAw',
    'Léon: The Professional': 'https://www.youtube.com/watch?v=92a7Hj0ijLs',
    'The Usual Suspects': 'https://www.youtube.com/watch?v=oiXdPolca5w',
    'The Lion King': 'https://www.youtube.com/watch?v=4sj1MT05lAA',
    'The Green Mile': 'https://www.youtube.com/watch?v=Ki4haFrqSrw',
    'Goodfellas': 'https://www.youtube.com/watch?v=qo5jJpHtI1Y',
    'The Silence of the Lambs': 'https://www.youtube.com/watch?v=W6Mm8Sbe__o',
    'The Departed': 'https://www.youtube.com/watch?v=auYbpnEwBBg',
    // Add more mappings as needed
  }

  // Check if we have a direct mapping
  if (trailerMap[movieTitle]) {
    return trailerMap[movieTitle]
  }

  // Fallback: return a generic trailer or search URL
  // For now, return a popular movie trailer as fallback
  return 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' // Rick Roll as fallback
}

// Function to check if a trailer URL is valid
export const isValidTrailerUrl = (url) => {
  return url && url.includes('youtube.com/watch?v=')
}

// Function to get trailer thumbnail URL
export const getTrailerThumbnail = (trailerUrl) => {
  if (!trailerUrl || !trailerUrl.includes('youtube.com/watch?v=')) {
    return null
  }
  
  const videoId = trailerUrl.split('v=')[1]?.split('&')[0]
  if (!videoId) return null
  
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
}
