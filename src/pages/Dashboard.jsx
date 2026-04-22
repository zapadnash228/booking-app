import { useAuth } from "../context/AuthContext";
import { useItems } from "../context/ItemsContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user, favorites } = useAuth();
  const { items } = useItems();
  const myItems = items.filter((i) => i.userId === user?.id);

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p className="page-sub">Welcome back, {user?.name}!</p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-num">{myItems.length}</div>
          <div className="stat-label">My Listings</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{favorites.length}</div>
          <div className="stat-label">Saved</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{items.length}</div>
          <div className="stat-label">Total Listings</div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/create" className="btn-primary">+ Create New Listing</Link>
        <Link to="/my-items" className="btn-secondary">View My Listings</Link>
        <Link to="/favorites" className="btn-secondary">View Saved</Link>
      </div>

      {myItems.length > 0 && (
        <div className="dashboard-section">
          <h2>Recent Listings</h2>
          <div className="items-list">
            {myItems.slice(0, 5).map((item) => (
              <div key={item.id} className="list-item">
                <span className="list-item-title">{item.title}</span>
                <div className="list-item-actions">
                  <Link to={`/details/${item.id}`} className="btn-sm">View</Link>
                  <Link to={`/edit/${item.id}`} className="btn-sm btn-edit">Edit</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
