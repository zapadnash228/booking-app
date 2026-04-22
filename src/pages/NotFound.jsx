import { Link, useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="notfound-page">
      <div className="notfound-code">404</div>
      <h1>Page Not Found</h1>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <div className="notfound-actions">
        <button onClick={() => navigate(-1)} className="btn-secondary">← Go Back</button>
        <Link to="/" className="btn-primary">Go Home</Link>
      </div>
    </div>
  );
}
