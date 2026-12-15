import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import "./styles.css";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="*" element={<div className="state-box"><h2>Page not found</h2><a className="button-link" href="/">Go home</a></div>} />
        </Routes>
      </main>
      <footer className="footer">CineScope · Discover your next favourite movie</footer>
    </>
  );
}