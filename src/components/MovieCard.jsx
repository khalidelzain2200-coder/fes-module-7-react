import { Link } from 'react-router-dom'
import Poster from './Poster.jsx'

// One movie card. Clicking it opens the Movie Details page for this movie.
function MovieCard({ movie }) {
  const genre = movie.genres[0]

  return (
    <Link className="movie-card" to={'/movie/' + movie.id}>
      <div className="movie-card__poster">
        <Poster src={movie.poster} alt={movie.title + ' poster'} />
        {movie.rating && <span className="movie-card__rating">{movie.rating}</span>}
      </div>

      <div className="movie-card__body">
        <h2 className="movie-card__title">{movie.title}</h2>
        <p className="movie-card__meta">
          {movie.year && <span className="movie-card__year">{movie.year}</span>}
          {genre && <span className="movie-card__genre">{genre}</span>}
        </p>
        {movie.description ? (
          <p className="movie-card__desc">{movie.description}</p>
        ) : (
          <p className="movie-card__desc movie-card__desc--muted">No description available.</p>
        )}
        <span className="movie-card__more">View details →</span>
      </div>
    </Link>
  )
}

export default MovieCard
