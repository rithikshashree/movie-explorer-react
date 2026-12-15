import MovieCard from "./MovieCard";

export default function MovieGrid({ movies }) {
  if (!movies.length) return <div className="state-box"><h2>No movies found</h2><p>Try another title or choose a different genre.</p></div>;
  return <div className="movie-grid">{movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}</div>;
}