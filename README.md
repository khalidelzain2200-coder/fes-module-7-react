# Simplified Flix - FES Module 7 React Final Project

The Simplified Flix movie search app from Module 5, rebuilt with React, plus a
Movie Details page for each movie.

## Features
- Standard website structure: navigation bar, main content and footer
- Search bar: search on Enter or with the search button
- Searching from the Movie Details page goes back to `/` and shows the new results
- Default movies ("Avengers") on the first visit, so the homepage is never empty
- Movie cards link to the Movie Details page (`/#/movie/<imdbID>`)
- Movie Details page: poster, title, year, runtime, IMDb rating, genres, plot,
  director, cast, awards, and a Back button
- Back button keeps the current search, movie results and sort choice
- Sort dropdown: Default, A - Z, Z - A, Newest to Oldest, Oldest to Newest
- Animated skeleton loading cards on the homepage and a skeleton on the details page
- "Movie Poster Not Available" placeholder when a poster is missing
- Responsive layout for desktop, tablet and mobile

## Tech
React, Vite, React Router (`HashRouter`) and plain CSS.

## API
Public, keyless Cinemeta API (CORS enabled):
- Search: `https://v3-cinemeta.strem.io/catalog/movie/top/search=<query>.json`
- Details: `https://v3-cinemeta.strem.io/meta/movie/<imdbID>.json`

## Files
- `src/App.jsx` - routes (`/` and `/movie/:id`) and the saved search state
- `src/components/Layout.jsx` - shared frame: Nav + main content + Footer
- `src/components/Nav.jsx` - logo, nav link and search bar
- `src/components/MovieCard.jsx` - one movie card that links to `/movie/:id`
- `src/components/Poster.jsx` - poster image with a fallback placeholder
- `src/pages/Home.jsx` - sort dropdown, skeleton loading state and movie grid
- `src/pages/MovieDetails.jsx` - movie details page (`useParams`) + Back button
- `src/api.js` - functions that fetch movie data from the API
- `src/index.css` - responsive styling
- `public/sw.js` - small service worker that swaps missing posters for the local
  placeholder, so missing posters do not appear as failed requests in the console.
  The site also works without it, because `Poster.jsx` has an `onError` fallback.
- `docs/` - the built site, ready for GitHub Pages

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```
Then copy the contents of `dist/` into `docs/`.

## Publish on GitHub Pages
1. Push this repository to GitHub.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose branch **main** and folder **/docs**, then click **Save**.

`vite.config.js` uses `base: './'` and the app uses `HashRouter`, so the site
works under a project URL like `/<repo-name>/` and page refreshes never show a 404.
