import React from 'react';
import MovieCard from './MovieCard';

function MovieList({ movies, onMovieClick }) {
  if (!movies.length) {
    return <p className="empty-state">No movies match your filters yet.</p>;
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={`${movie.title}-${movie.rating}-${movie.posterURL}`} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
