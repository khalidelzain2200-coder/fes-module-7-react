import { Outlet } from 'react-router-dom'
import Nav from './Nav.jsx'

// The shared frame of every page: navigation bar, main content and footer.
function Layout({ query, onSearch }) {
  return (
    <>
      <Nav query={query} onSearch={onSearch} />

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <p>
          Created for Frontend Simplified. Movie data from the public{' '}
          <a href="https://www.stremio.com/" target="_blank" rel="noopener">
            Cinemeta
          </a>{' '}
          API.
        </p>
      </footer>
    </>
  )
}

export default Layout
