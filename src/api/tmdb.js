const BASE_URL = "https://api.themoviedb.org/3";

async function request(path, params = {}) {
  const token = import.meta.env.VITE_TMDB_TOKEN;
  if (!token || token.includes("PASTE_YOUR")) {
    throw new Error("TMDB API token is missing. Add VITE_TMDB_TOKEN to your .env file and restart the dev server.");
  }

  const url = new URL(`${BASE_URL}${path}`);
  Object.entries({ language: "en-US", ...params }).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json"
    }
  });

  if (!response.ok) {
    if (response.status === 401) throw new Error("TMDB rejected the API token. Check your API Read Access Token.");
    if (response.status === 404) throw new Error("The requested movie could not be found.");
    if (response.status === 429) throw new Error("Too many requests. Please wait a moment and try again.");
    throw new Error(`Unable to load movie data (HTTP ${response.status}). Please try again.`);
  }
  return response.json();
}

export const getPopularMovies = (page = 1) =>
  request("/movie/popular", { page });

export const searchMovies = (query, page = 1) =>
  request("/search/movie", { query, page, include_adult: false });

export const getGenres = () =>
  request("/genre/movie/list");

export const discoverMovies = (genreId, page = 1) =>
  request("/discover/movie", {
    with_genres: genreId || undefined,
    sort_by: "popularity.desc",
    page
  });

export const getMovieDetails = (id) =>
  request(`/movie/${id}`, { append_to_response: "credits" });