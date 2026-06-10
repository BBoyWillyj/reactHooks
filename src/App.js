import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import MovieDetail from './components/MovieDetail';

const initialMovies = [
  {
    title: 'The Matrix',
    description: 'A hacker discovers the nature of reality in a world ruled by machines. This sci-fi masterpiece explores the nature of reality and human consciousness.',
    posterURL: 'https://static.wikia.nocookie.net/matrix/images/5/56/The_Matrix_digital_release_cover.jpg/revision/latest?cb=20210908111245',
    trailerLink: 'https://www.youtube.com/embed/vKQi3bBA1y8',
    rating: 4.7,
  },
  {
    title: 'Stranger Things',
    description: 'A group of kids face supernatural threats in a small town. When a young boy goes missing, his friends must uncover the mysteries of their town.',
    posterURL: 'https://i.guim.co.uk/img/media/344f3917f3e40dbb745e498dd31ab84e4b098981/0_901_3000_2400/master/3000.jpg?width=1200&height=900&quality=85&auto=format&fit=crop&s=e1ffd26623999fcfee0a25b27fc73797',
    trailerLink: 'https://www.youtube.com/embed/XWxyRHcamYE',
    rating: 4.5,
  },
  {
    title: 'Inception',
    description: 'A thief enters peoples dreams to steal and plant ideas. With the help of his team, he attempts to perform the impossible: inception.',
    posterURL: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1582238792i/8565270.jpg',
    trailerLink: 'https://www.youtube.com/embed/YoHD2QEsVsw',
    rating: 4.8,
  },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filters, setFilters] = useState({ title: '', rating: 0 });
  const [newMovie, setNewMovie] = useState({ 
    title: '', 
    description: '', 
    posterURL: '', 
    trailerLink: '',
    rating: 0 
  });

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            <Home 
              movies={movies}
              setMovies={setMovies}
              filters={filters}
              setFilters={setFilters}
              newMovie={newMovie}
              setNewMovie={setNewMovie}
            />
          } 
        />
        <Route 
          path="/movie/:movieTitle" 
          element={<MovieDetail movies={movies} />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
