import MovieCard from '../components/MovieCard.jsx'

// Get the first year from text like "2008" or "2008-2010".
function getYear(movie) {
  const match = String(movie.year).match(/\d{4}/)
  return match ? Number(match[0]) : 0
}

// Return a sorted copy of the movies. "default" keeps the API order.
function sortMovies(movies, sort) {
  const list = [...movies]
  if (sort === 'a-z') list.sort((a, b) => a.title.localeCompare(b.title))
  if (sort === 'z-a') list.sort((a, b) => b.title.localeCompare(a.title))
  if (sort === 'newest') list.sort((a, b) => getYear(b) - getYear(a))
  if (sort === 'oldest') list.sort((a, b) => getYear(a) - getYear(b))
  return list
}

// Animated placeholder cards shown while movies load.
function SkeletonCards() {
  const cards = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  return (
    <>
      <div className="loader" role="status" aria-live="polite">
        <div className="loader__spinner" aria-hidden="true"></div>
        <p className="loader__text">Loading movies...</p>
      </div>
      <div className="movies-grid" aria-hidden="true">
        {cards.map((card) => (
          <div className="movie-card movie-card--skeleton" key={card}>
            <div className="movie-card__poster"></div>
            <div className="movie-card__body">
              <div className="sk-line sk-line--title"></div>
              <div className="sk-line sk-line--short"></div>
              <div className="sk-line"></div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function Home({ query, movies, loading, error, sort, onSortChange }) {
  const sortedMovies = sortMovies(movies, sort)

  return (
    <>
      <header className="controls">
        <p className="results-info" aria-live="polite">
          <span className="results-info__label">Showing:</span>
          <span className="results-info__query">{query}</span>
          {!loading && !error && movies.length > 0 && (
            <span className="results-info__count">
              ({movies.length} {movies.length === 1 ? 'movie' : 'movies'})
            </span>
          )}
        </p>

        <div className="sort">
          <label htmlFor="sortSelect">Sort:</label>
          <select
            id="sortSelect"
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest to Oldest</option>
            <option value="oldest">Oldest to Newest</option>
          </select>
        </div>
      </header>

      <section className="results" aria-label="Search results">
        {loading && <SkeletonCards />}

        {!loading && error && (
          <div className="state" role="status">
            <div className="state__icon" aria-hidden="true">⚠️</div>
            <h2 className="state__title">Something went wrong</h2>
            <p className="state__text">{error}</p>
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <div className="state" role="status">
            <div className="state__icon" aria-hidden="true">🎬</div>
            <h2 className="state__title">No movies found for "{query}"</h2>
            <p className="state__text">Try a different movie title.</p>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className="movies-grid">
            {sortedMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}

export default Home
