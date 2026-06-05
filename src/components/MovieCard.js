import React from 'react';

function MovieCard({ movie }) {
  return (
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
  );
}

export default MovieCard;
