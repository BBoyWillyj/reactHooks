import React from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${encodeURIComponent(movie.title)}`} className="movie-card-link">
      <article className="movie-card">
        <img className="movie-poster" src={movie.posterURL} alt={`${movie.title} poster`} />
        <div className="movie-card-body">
          <h3>{movie.title}</h3>
          <p>{movie.description}</p>
          <div className="movie-meta">
            <span>Rating: {movie.rating.toFixed(1)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default MovieCard;
