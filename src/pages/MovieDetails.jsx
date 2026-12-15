import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieDetails } from "../api/tmdb";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const BACKDROP_BASE = "https://image.tmdb.org/t/p/w1280";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    getMovieDetails(id)
      .then(data => { if (!ignore) setMovie(data); })
      .catch(err => { if (!ignore) setError(err.message || "Could not load movie details."); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!movie) return <div className="state-box">Movie not found.</div>;

  const director = movie.credits?.crew?.find(person => person.job === "Director");
  const cast = movie.credits?.cast?.slice(0, 8) || [];

  return (
    <article className="details-page">
      {movie.backdrop_path && <div className="backdrop" style={{ backgroundImage: `linear-gradient(90deg, #10131c 5%, rgba(16,19,28,.82) 55%, rgba(16,19,28,.35)), url(${BACKDROP_BASE}${movie.backdrop_path})` }} />}
      <Link to="/" className="back-link">← Back to movies</Link>
      <div className="details-layout">
        {movie.poster_path ? <img className="details-poster" src={`${IMAGE_BASE}${movie.poster_path}`} alt={`${movie.title} poster`} /> : <div className="details-poster poster-placeholder">No poster</div>}
        <div className="details-content">
          <p className="eyebrow">MOVIE DETAILS</p>
          <h1>{movie.title} <span className="muted">({movie.release_date?.slice(0, 4) || "N/A"})</span></h1>
          <div className="details-meta">
            <span className="rating">★ {Number(movie.vote_average || 0).toFixed(1)} / 10</span>
            <span>{movie.runtime ? `${movie.runtime} min` : "Runtime unavailable"}</span>
            <span>{movie.release_date || "Release date unavailable"}</span>
          </div>
          <div className="genre-tags">{movie.genres?.map(g => <span key={g.id}>{g.name}</span>)}</div>
          <h2>Overview</h2>
          <p className="overview">{movie.overview || "No overview is available for this movie."}</p>
          {director && <p><strong>Director:</strong> {director.name}</p>}
          <h2>Cast</h2>
          {cast.length ? <div className="cast-list">{cast.map(person => <span key={person.cast_id || person.credit_id}>{person.name} <small>as {person.character || "—"}</small></span>)}</div> : <p>Cast information unavailable.</p>}
        </div>
      </div>
    </article>
  );
}