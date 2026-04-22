import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">🏨 BookingApp</Link>
      </div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
        <NavLink to="/list" className={({ isActive }) => isActive ? "active" : ""}>Browse</NavLink>
        {user && (
          <>
            <NavLink to="/create" className={({ isActive }) => isActive ? "active" : ""}>+ New</NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>Dashboard</NavLink>
            <NavLink to="/favorites" className={({ isActive }) => isActive ? "active" : ""}>❤ Saved</NavLink>
            <NavLink to="/my-items" className={({ isActive }) => isActive ? "active" : ""}>My Listings</NavLink>
            <NavLink to="/profile" className={({ isActive }) => isActive ? "active" : ""}>Profile</NavLink>
            {isAdmin && (
              <NavLink to="/admin" className={({ isActive }) => `admin-link ${isActive ? "active" : ""}`}>🛡 Admin</NavLink>
            )}
          </>
        )}
      </div>
      <div className="navbar-auth">
        <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
          {theme === "light" ? "🌙" : "☀️"}
        </button>
        {user ? (
          <>
            <span className="navbar-user">
              Hi, {user.name}
              {isAdmin && <span className="admin-badge" style={{marginLeft:"0.4rem"}}>admin</span>}
            </span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="btn-nav">Login</NavLink>
            <NavLink to="/register" className="btn-nav btn-nav-primary">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
