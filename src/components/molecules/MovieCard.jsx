import { getImageUrl } from '../../service/movieApi';

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={getImageUrl(movie.poster_path)} alt={movie.title} />
      <p>{movie.title}</p>
    </div>
  );
}