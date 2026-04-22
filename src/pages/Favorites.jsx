import { useAuth } from "../context/AuthContext";
import { useItems } from "../context/ItemsContext";
import { Link } from "react-router-dom";

export default function Favorites() {
  const { favorites, toggleFavorite } = useAuth();
  const { items } = useItems();
  const favItems = items.filter((i) => favorites.includes(i.id));

  return (
    <div className="page">
      <h1>Saved Listings</h1>
      <p className="page-sub">{favItems.length} saved {favItems.length === 1 ? "listing" : "listings"}</p>

      {favItems.length === 0 ? (
        <div className="empty-state">
          <p>No saved listings yet.</p>
          <Link to="/list" className="btn-primary">Browse Listings</Link>
        </div>
      ) : (
        <div className="items-grid">
          {favItems.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-card-img">🏨</div>
              <div className="item-card-body">
                <div className="item-card-top">
                  <span className="item-location">📍 {item.location}</span>
                  <button className="fav-btn fav-active" onClick={() => toggleFavorite(item.id)}>❤</button>
                </div>
                <h3 className="item-title">{item.title}</h3>
                <p className="item-price">${item.price} <span>/night</span></p>
                <Link to={`/details/${item.id}`} className="btn-sm">View Details</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
