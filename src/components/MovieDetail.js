import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function MovieDetail({ movies }) {
  const navigate = useNavigate();
  const { movieTitle } = useParams();

  const movie = movies.find((m) => m.title === decodeURIComponent(movieTitle));

  if (!movie) {
    return (
      <div className="App">
        <header className="app-header">
          <h1>Movie Not Found</h1>
          <button onClick={() => navigate('/')} className="back-button">
            ← Back to Home
          </button>
        </header>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <button onClick={() => navigate('/')} className="back-button">
          ← Back to Home
        </button>
      </header>

      <main className="app-content">
        <section className="panel movie-detail">
          <div className="movie-detail-container">
            <div className="movie-detail-poster">
              <img src={movie.posterURL} alt={`${movie.title} poster`} />
            </div>
            <div className="movie-detail-info">
              <h1>{movie.title}</h1>
              <p className="rating">Rating: {movie.rating.toFixed(1)}/5</p>
              <h2>Description</h2>
              <p className="description">{movie.description}</p>
            </div>
          </div>

          <div className="movie-trailer">
            <h2>Trailer</h2>
            {movie.trailerLink ? (
              <div className="trailer-container">
                <iframe
                  width="100%"
                  height="500"
                  src={movie.trailerLink}
                  title={`${movie.title} Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <p>Trailer not available</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default MovieDetail;
