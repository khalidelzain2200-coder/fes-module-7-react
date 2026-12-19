// Live movie data from the public, keyless Cinemeta API (CORS enabled).
const SEARCH_URL = 'https://v3-cinemeta.strem.io/catalog/movie/top/search='
const META_URL = 'https://v3-cinemeta.strem.io/meta/movie/'

// The movies shown on the first visit, so the homepage is never empty.
export const DEFAULT_QUERY = 'Avengers'

async function fetchJson(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Request failed with status ' + response.status)
  }
  return response.json()
}

// Search movies and return a simple list with the details each card needs.
export async function searchMovies(query) {
  const data = await fetchJson(SEARCH_URL + encodeURIComponent(query) + '.json')
  const items = data.metas || []

  return Promise.all(
    items.map(async (item) => {
      let meta = {}
      try {
        const details = await fetchJson(META_URL + encodeURIComponent(item.id) + '.json')
        meta = details.meta || {}
      } catch {
        // If one movie's details fail, the card still shows its poster, title and year.
      }
      return {
        id: item.id,
        title: item.name,
        year: item.releaseInfo || meta.year || '',
        poster: item.poster || meta.poster || '',
        rating: meta.imdbRating || '',
        genres: meta.genres || [],
        description: meta.description || '',
      }
    }),
  )
}

// Get the full details for one movie by its IMDb id (for example "tt0468569").
export async function getMovieDetails(id) {
  const data = await fetchJson(META_URL + encodeURIComponent(id) + '.json')
  return data.meta || null
}
