import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="logo">YatraPal</h2>

        <Link to="/">Home</Link>
        <Link to="/bookings">Bookings</Link>
      </div>

      <div className="nav-right">
        <Link to="/login" className="nav-link">
          Login
        </Link>

        <Link to="/register" className="nav-link">
          Register
        </Link>
      </div>
    </nav>
  );
}
