import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="home">
      <div className="hero">
        <h1>Find Your Perfect Stay</h1>
        <p>Discover and book amazing places around the world</p>
        <div className="hero-actions">
          <Link to="/list" className="btn-primary">Browse Listings</Link>
          {!user && <Link to="/register" className="btn-secondary">Get Started</Link>}
          {user && <Link to="/create" className="btn-secondary">Post a Listing</Link>}
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <span className="feature-icon">🏠</span>
          <h3>Wide Selection</h3>
          <p>Thousands of verified properties to choose from</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🔒</span>
          <h3>Safe & Secure</h3>
          <p>Trusted booking process with secure payments</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">⭐</span>
          <h3>Top Rated</h3>
          <p>Real reviews from real guests</p>
        </div>
      </div>
    </div>
  );
}
