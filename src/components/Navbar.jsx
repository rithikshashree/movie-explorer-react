import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand"><span className="brand-mark">▶</span> CineScope</Link>
        <nav><NavLink to="/" end>Discover</NavLink></nav>
      </div>
    </header>
  );
}