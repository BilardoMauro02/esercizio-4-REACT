import MovieCard from "../molecules/MovieCard.jsx";

export default function MovieList({ movies }) {
  return (
    <div className="movies">
      {movies.length === 0 ? (
        <p>Nessun film trovato.</p>
      ) : (
        movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))
      )}
    </div>
  );
}
