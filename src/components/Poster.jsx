import { useState } from 'react'

// Shows a movie poster. If the poster is missing or fails to load,
// it shows a clean "Movie Poster Not Available" placeholder instead.
function Poster({ src, alt }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={'poster-placeholder'}>
        Movie Poster
        <br />
        Not Available
      </div>
    )
  }

  return (
    <img
      className={'poster-img'}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

export default Poster
