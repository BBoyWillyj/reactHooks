import React from 'react';
import Filter from './Filter';
import MovieList from './MovieList';

function Home({ movies, setMovies, filters, setFilters, newMovie, setNewMovie, onMovieClick }) {
  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(filters.title.toLowerCase());
    const matchesRating = movie.rating >= filters.rating;
    return matchesTitle && matchesRating;
  });

  const handleAddMovie = (event) => {
    event.preventDefault();
    if (
      !newMovie.title.trim() ||
      !newMovie.description.trim() ||
      !newMovie.posterURL.trim() ||
      !newMovie.trailerLink.trim()
    ) {
      return;
    }

    setMovies((prev) => [...prev, { ...newMovie, rating: Number(newMovie.rating) }]);
    setNewMovie({ title: '', description: '', posterURL: '', trailerLink: '', rating: 0 });
  };

  return (
    <>
      <header className="app-header">
        <h1>My Favorite Movies & TV Shows</h1>
        <p>Use the filters below to find your favorite title or minimum rating.</p>
      </header>

      <main className="app-content">
        <section className="panel">
          <h2>Add a new movie or show</h2>
          <form className="movie-form" onSubmit={handleAddMovie}>
            <label>
              Title
              <input
                type="text"
                value={newMovie.title}
                onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                placeholder="Movie or show title"
              />
            </label>
            <label>
              Description
              <textarea
                value={newMovie.description}
                onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
                placeholder="Short description"
              />
            </label>
            <label>
              Poster URL
              <input
                type="url"
                value={newMovie.posterURL}
                onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
                placeholder="https://example.com/poster.jpg"
              />
            </label>
            <label>
              Trailer Link (embed video link)
              <input
                type="url"
                value={newMovie.trailerLink}
                onChange={(e) => setNewMovie({ ...newMovie, trailerLink: e.target.value })}
                placeholder="https://www.youtube.com/embed/VIDEO_ID"
              />
            </label>
            <label>
              Rating
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={newMovie.rating}
                onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
              />
            </label>
            <button type="submit">Add movie</button>
          </form>
        </section>

        <section className="panel">
          <h2>Filter movies</h2>
          <Filter filters={filters} onFilterChange={setFilters} />
        </section>

        <section className="panel movie-list-section">
          <h2>Movie results</h2>
          <MovieList movies={filteredMovies} onMovieClick={onMovieClick} />
        </section>
      </main>
    </>
  );
}

export default Home;
