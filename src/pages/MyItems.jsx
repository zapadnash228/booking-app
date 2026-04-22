import { useAuth } from "../context/AuthContext";
import { useItems } from "../context/ItemsContext";
import { Link } from "react-router-dom";

export default function MyItems() {
  const { user } = useAuth();
  const { items, deleteItem } = useItems();
  const myItems = items.filter((i) => i.userId === user?.id);

  const handleDelete = (id) => {
    if (!window.confirm("Delete this listing?")) return;
    deleteItem(id);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>My Listings</h1>
        <Link to="/create" className="btn-primary">+ New Listing</Link>
      </div>

      {myItems.length === 0 ? (
        <div className="empty-state">
          <p>You haven't posted any listings yet.</p>
          <Link to="/create" className="btn-primary">Create Your First Listing</Link>
        </div>
      ) : (
        <div className="items-grid">
          {myItems.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-card-img">🏨</div>
              <div className="item-card-body">
                <div className="item-card-top">
                  <span className="item-location">📍 {item.location}</span>
                  <span className="owner-badge">Owner</span>
                </div>
                <h3 className="item-title">{item.title}</h3>
                <p className="item-price">${item.price} <span>/night</span></p>
                <div className="item-actions">
                  <Link to={`/details/${item.id}`} className="btn-sm">View</Link>
                  <Link to={`/edit/${item.id}`} className="btn-sm btn-edit">Edit</Link>
                  <button onClick={() => handleDelete(item.id)} className="btn-sm btn-delete">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
