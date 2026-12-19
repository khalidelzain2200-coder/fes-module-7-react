import { useEffect, useState } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import MovieDetails from './pages/MovieDetails.jsx'
import { DEFAULT_QUERY, searchMovies } from './api.js'

// HashRouter puts the route after a "#" (for example /#/movie/tt0468569).
// This way GitHub Pages never shows a 404 when a page is refreshed.
function App() {
  // Search state lives here, above the routes, so it stays the same
  // when the user opens a movie and then clicks Back.
  const [query, setQuery] = useState(DEFAULT_QUERY)
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [sort, setSort] = useState('default')

  async function handleSearch(text) {
    const value = text.trim()
    if (!value) return

    setQuery(value)
    setLoading(true)
    setError('')
    try {
      const results = await searchMovies(value)
      setMovies(results)
    } catch {
      setMovies([])
      setError('We could not load movies right now. Please try again.')
    }
    setLoading(false)
  }

  // Load the default movies on the first visit.
  useEffect(() => {
    handleSearch(DEFAULT_QUERY)
  }, [])

  const home = (
    <Home
      query={query}
      movies={movies}
      loading={loading}
      error={error}
      sort={sort}
      onSortChange={setSort}
    />
  )

  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout query={query} onSearch={handleSearch} />}>
          <Route path="/" element={home} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="*" element={home} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
