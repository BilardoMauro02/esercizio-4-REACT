import { useState, useEffect } from 'react';
import { fetchPopularMovies, getGeneri, loadMoviesByGenre } from './service/movieApi.js';

import GenereSelect from './components/molecules/GenereSelect.jsx';
import MovieList from './components/organism/MovieList.jsx';
import Button from './components/atoms/Button.jsx';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    getGeneri().then(setGenres);
  }, []);

  useEffect(() => {
    const load = async () => {
      if (selectedGenre) {
        console.log("Genere selezionato:", selectedGenre);
        const results = await loadMoviesByGenre(selectedGenre);
        setMovies(results);
      } else if(page){
        console.log("Pagina selezionata:", page);
        const data = await fetchPopularMovies(page);
        setMovies(data.results);
      }
    };
    load();
  }, [selectedGenre, page]);


  const handleGenreChange = async (e) => {
    const genreId = e.target.value;
    setSelectedGenre(genreId || null);
  };

  const handlePageChange = (e) =>{
    if (e === "previous")  {
      setPage(p => Math.max(1, p - 1));
    }else{
      setPage(p => p + 1);
    };
  };

  return (
    <div>
      <header>
        <nav>
          <h1>TMDB Catalogo</h1>
          <GenereSelect genres={genres} onChange={handleGenreChange}/>
          <Button onClick={() => handlePageChange("previous")}>Indietro</Button>
          <Button onClick={() => handlePageChange("next")}>Avanti</Button>
        </nav>
      </header>
      <main>
        <MovieList movies={movies} />
      </main>
    </div>
  );
}