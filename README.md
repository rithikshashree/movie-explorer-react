# CineScope — Movie Explorer

A React + Vite movie discovery application using The Movie Database (TMDB) API.

## Features
- Browse popular movies
- Search movies by title
- Filter by genre
- View movie details, overview, release date, runtime, genres, rating and cast
- Loading, empty and error states
- Responsive layout
- React Router navigation

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Create `.env` in the project root and add:
   `VITE_TMDB_TOKEN=your_TMDB_API_Read_Access_Token`
4. Run `npm run dev`.
5. Open the local URL shown in the terminal.

## Get an API token
Create a TMDB account, open your account API settings, request API access, and copy the **API Read Access Token**. Keep `.env` private. Never commit it to GitHub.

## Build
Run `npm run build`. Vite creates the production site in `dist`.

## Deploy
Import the GitHub repository into Vercel, select Vite, and add the environment variable `VITE_TMDB_TOKEN` in the project's Environment Variables. Redeploy after adding it.

## Attribution
This product uses the TMDB API but is not endorsed or certified by TMDB. Add the TMDB logo and required attribution wording from TMDB's branding guidelines before public release.
