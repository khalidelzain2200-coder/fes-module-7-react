import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// Logo, nav links and the search bar.
function Nav({ query, onSearch }) {
  const [text, setText] = useState(query)
  const navigate = useNavigate()

  // Keep the input in sync with the current search (for example after Back).
  useEffect(() => {
    setText(query)
  }, [query])

  function handleSubmit(event) {
    event.preventDefault()
    const value = text.trim()
    if (!value) return

    onSearch(value)
    // If the user searched from the Movie Details page, go back to the results.
    navigate('/')
  }

  return (
    <nav className="nav" aria-label="Main">
      <Link className="logo" to="/" aria-label="Simplified Flix home">
        <img
          src="./assets/fes-logo.png"
          alt="Simplified Flix logo"
          className="logo__img"
          width="36"
          height="36"
        />
        <span className="logo__title">
          <span>Simplified</span> Flix
        </span>
      </Link>

      <form className="search-form" role="search" onSubmit={handleSubmit}>
        <div className="search-form__group">
          <label className="sr-only" htmlFor="searchInput">
            Search movies
          </label>
          <input
            className="search-form__input"
            type="search"
            id="searchInput"
            name="q"
            placeholder="Search movies..."
            autoComplete="off"
            enterKeyHint="search"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <button className="search-form__button" type="submit" aria-label="Search">
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <path d="m20 20-3.5-3.5"></path>
            </svg>
          </button>
        </div>
      </form>

      <ul className="nav__links">
        <li>
          <Link to="/">Home</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Nav
