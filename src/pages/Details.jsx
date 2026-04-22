import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchItem, deleteItem as apiDelete } from "../api/api";
import { useItems } from "../context/ItemsContext";
import { useAuth } from "../context/AuthContext";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, deleteItem } = useItems();
  const { user, toggleFavorite, isFavorite } = useAuth();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const local = items.find((i) => String(i.id) === String(id));
    if (local) {
      setItem(local);
      setLoading(false);
    } else {
      fetchItem(id)
        .then((data) => setItem({ ...data, price: Math.floor(Math.random() * 200) + 50, location: "Bishkek" }))
        .catch(() => setError("Item not found"))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = () => {
    if (!window.confirm("Delete this listing?")) return;
    deleteItem(item.id);
    navigate("/list");
  };

  const handleBook = () => {
    if (!user) { navigate("/login"); return; }
    setBooked(true);
  };

  if (loading) return <div className="loading"><div className="spinner" /><p>Loading...</p></div>;
  if (error) return <div className="error-box">{error} <Link to="/list">Go back</Link></div>;
  if (!item) return null;

  const isOwner = user && item.userId === user.id;

  return (
    <div className="page detail-page">
      <Link to="/list" className="back-link">← Back to listings</Link>

      <div className="detail-hero">
        <div className="detail-img">🏨</div>
        <div className="detail-badge">📍 {item.location || "Unknown"}</div>
      </div>

      <div className="detail-content">
        <div className="detail-main">
          <h1>{item.title}</h1>
          <p className="detail-body">{item.body}</p>

          <div className="detail-info">
            <div className="info-card">🛏 2 Bedrooms</div>
            <div className="info-card">🚿 1 Bathroom</div>
            <div className="info-card">👥 4 Guests</div>
            <div className="info-card">📶 Free WiFi</div>
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="booking-card">
            <div className="booking-price">${item.price} <span>/night</span></div>
            {booked ? (
              <div className="booking-success">✅ Booked! We'll contact you soon.</div>
            ) : (
              <button onClick={handleBook} className="btn-primary btn-block">
                {user ? "Book Now" : "Login to Book"}
              </button>
            )}
            <button
              onClick={() => {
                if (!user) { navigate("/login"); return; }
                toggleFavorite(item.id);
                if (!isFavorite(item.id)) navigate("/favorites");
              }}
              className={`btn-secondary btn-block ${isFavorite(item.id) ? "fav-active-btn" : ""}`}
            >
              {isFavorite(item.id) ? "❤ Убрать из сохранённых" : "🤍 Сохранить"}
            </button>
          </div>

          {isOwner && (
            <div className="owner-actions">
              <p className="owner-label">Owner Actions</p>
              <Link to={`/edit/${item.id}`} className="btn-edit btn-block">Edit Listing</Link>
              <button onClick={handleDelete} className="btn-delete btn-block">Delete Listing</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
