import { Link } from "react-router-dom";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ movie }) {
  const title = movie.title || movie.original_title || "Untitled";
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      {movie.poster_path ? (
        <img className="poster" src={`${IMAGE_BASE}${movie.poster_path}`} alt={`${title} poster`} loading="lazy" />
      ) : (
        <div className="poster poster-placeholder">No poster available</div>
      )}
      <div className="movie-card-info">
        <h3>{title}</h3>
        <div className="card-meta">
          <span>{movie.release_date?.slice(0, 4) || "Year unknown"}</span>
          <span className="rating">★ {Number(movie.vote_average || 0).toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
}