import { useCallback, useEffect, useState } from "react";
import { discoverMovies, getGenres, getPopularMovies, searchMovies } from "../api/tmdb";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import MovieGrid from "../components/MovieGrid";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [genreId, setGenreId] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getGenres().then(data => setGenres(data.genres || [])).catch(err => setError(err.message));
  }, []);

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      let data;
      if (activeQuery.trim()) data = await searchMovies(activeQuery.trim(), page);
      else if (genreId) data = await discoverMovies(genreId, page);
      else data = await getPopularMovies(page);

      setMovies(data.results || []);
      setTotalPages(Math.min(data.total_pages || 1, 500));
    } catch (err) {
      setError(err.message || "Unable to load movies.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [activeQuery, genreId, page]);

  useEffect(() => { loadMovies(); }, [loadMovies]);

  function handleSearch(event) {
    event.preventDefault();
    setGenreId("");
    setPage(1);
    setActiveQuery(query);
  }

  function handleGenreChange(event) {
    setActiveQuery("");
    setQuery("");
    setPage(1);
    setGenreId(event.target.value);
  }

  function clearFilters() {
    setQuery("");
    setActiveQuery("");
    setGenreId("");
    setPage(1);
  }

  const heading = activeQuery ? `Search results for "${activeQuery}"` : genreId ? `${genres.find(g => String(g.id) === genreId)?.name || "Genre"} Movies` : "Popular Movies";

  return (
    <>
      <section className="hero">
        <p className="eyebrow">YOUR MOVIE DISCOVERY SPACE</p>
        <h1>Find your next <span>favourite</span> film.</h1>
        <p className="hero-copy">Search, explore genres and discover movies worth watching.</p>
        <form className="search-form" onSubmit={handleSearch}>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search movies by title..." aria-label="Search movies by title" />
          <button className="button" type="submit">Search</button>
        </form>
      </section>

      <section className="catalog">
        <div className="catalog-heading">
          <div><p className="eyebrow">EXPLORE THE COLLECTION</p><h2>{heading}</h2></div>
          <div className="filters">
            <label htmlFor="genre-filter">Genre</label>
            <select id="genre-filter" value={genreId} onChange={handleGenreChange}>
              <option value="">All genres</option>
              {genres.map(genre => <option key={genre.id} value={genre.id}>{genre.name}</option>)}
            </select>
            {(activeQuery || genreId) && <button className="text-button" onClick={clearFilters}>Clear</button>}
          </div>
        </div>

        {loading ? <Loader /> : error ? <ErrorMessage message={error} onRetry={loadMovies} /> : (
          <>
            <MovieGrid movies={movies} />
            {movies.length > 0 && (
              <div className="pagination">
                <button className="button button-secondary" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</button>
                <span>Page {page} of {totalPages}</span>
                <button className="button button-secondary" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
              </div>
            )}
          </>
        )}
      </section>
      <p className="tmdb-note">Movie information and images provided by TMDB.</p>
    </>
  );
}