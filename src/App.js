import { useState } from 'react';
import './App.css';
import Filter from './components/Filter';
import MovieList from './components/MovieList';

const initialMovies = [
  {
    title: 'The Matrix',
    description: 'A hacker discovers the nature of reality in a world ruled by machines.',
    posterURL: 'https://static.wikia.nocookie.net/matrix/images/5/56/The_Matrix_digital_release_cover.jpg/revision/latest?cb=20210908111245',
    rating: 4.7,
  },
  {
    title: 'Stranger Things',
    description: 'A group of kids face supernatural threats in a small town.',
    posterURL: 'https://i.guim.co.uk/img/media/344f3917f3e40dbb745e498dd31ab84e4b098981/0_901_3000_2400/master/3000.jpg?width=1200&height=900&quality=85&auto=format&fit=crop&s=e1ffd26623999fcfee0a25b27fc73797',
    rating: 4.5,
  },
  {
    title: 'Inception',
    description: 'A thief enters people’s dreams to steal and plant ideas.',
    posterURL: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1582238792i/8565270.jpg',
    rating: 4.8,
  },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filters, setFilters] = useState({ title: '', rating: 0 });
  const [newMovie, setNewMovie] = useState({ title: '', description: '', posterURL: '', rating: 0 });

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(filters.title.toLowerCase());
    const matchesRating = movie.rating >= filters.rating;
    return matchesTitle && matchesRating;
  });

  const handleAddMovie = (event) => {
    event.preventDefault();
    if (!newMovie.title.trim() || !newMovie.description.trim() || !newMovie.posterURL.trim()) {
      return;
    }

    setMovies((prev) => [...prev, { ...newMovie, rating: Number(newMovie.rating) }]);
    setNewMovie({ title: '', description: '', posterURL: '', rating: 0 });
  };

  return (
    <div className="App">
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
          <MovieList movies={filteredMovies} />
        </section>
      </main>
    </div>
  );
}

export default App;
