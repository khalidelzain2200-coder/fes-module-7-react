import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Poster from '../components/Poster.jsx'
import { getMovieDetails } from '../api.js'

// Turn a list like ["Christian Bale", "Heath Ledger"] into "Christian Bale, Heath Ledger".
function joinList(value) {
  if (Array.isArray(value)) return value.join(', ')
  return value || ''
}

// Placeholder shown while the movie details load.
function DetailsSkeleton() {
  return (
    <div className="details" role="status" aria-live="polite" aria-label="Loading movie details">
      <div className="details__poster details__poster--skeleton"></div>
      <div className="details__info">
        <div className="sk-line sk-line--heading"></div>
        <div className="sk-line sk-line--short"></div>
        <div className="sk-line"></div>
        <div className="sk-line"></div>
        <div className="sk-line sk-line--short"></div>
      </div>
    </div>
  )
}

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadDetails() {
      setLoading(true)
      setError('')
      window.scrollTo(0, 0)
      try {
        const data = await getMovieDetails(id)
        if (cancelled) return
        if (data && data.name) {
          setMovie(data)
        } else {
          setError('We could not find this movie.')
        }
      } catch {
        if (!cancelled) setError('We could not load this movie right now. Please try again.')
      }
      if (!cancelled) setLoading(false)
    }

    loadDetails()
    return () => {
      cancelled = true
    }
  }, [id])

  // Go back to the movie list. The search results and sort choice are kept,
  // because they are stored in App.jsx, above the routes.
  function handleBack() {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  const backButton = (
    <button className="back-button" type="button" onClick={handleBack}>
      ← Back to results
    </button>
  )

  if (loading) {
    return (
      <>
        {backButton}
        <DetailsSkeleton />
      </>
    )
  }

  if (error) {
    return (
      <>
        {backButton}
        <div className="state" role="status">
          <div className="state__icon" aria-hidden="true">🎬</div>
          <h2 className="state__title">Movie not found</h2>
          <p className="state__text">{error}</p>
        </div>
      </>
    )
  }

  const year = movie.releaseInfo || movie.year
  const genres = movie.genres || movie.genre || []
  const director = joinList(movie.director)
  const cast = joinList(movie.cast)

  return (
    <>
      {backButton}

      <article className="details">
        <div className="details__poster">
          <Poster src={movie.poster} alt={movie.name + ' poster'} />
        </div>

        <div className="details__info">
          <h1 className="details__title">{movie.name}</h1>

          <p className="details__meta">
            {year && <span className="details__year">{year}</span>}
            {movie.runtime && <span>{movie.runtime}</span>}
            {movie.imdbRating && (
              <span className="details__rating">★ {movie.imdbRating} / 10</span>
            )}
          </p>

          {genres.length > 0 && (
            <ul className="details__genres" aria-label="Genres">
              {genres.map((genre) => (
                <li className="details__genre" key={genre}>
                  {genre}
                </li>
              ))}
            </ul>
          )}

          <p className="details__plot">
            {movie.description || 'No description available.'}
          </p>

          <dl className="details__facts">
            {director && (
              <>
                <dt>Director</dt>
                <dd>{director}</dd>
              </>
            )}
            {cast && (
              <>
                <dt>Cast</dt>
                <dd>{cast}</dd>
              </>
            )}
            {movie.awards && (
              <>
                <dt>Awards</dt>
                <dd>{movie.awards}</dd>
              </>
            )}
          </dl>
        </div>
      </article>
    </>
  )
}

export default MovieDetails
