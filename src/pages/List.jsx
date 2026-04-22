import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchItems } from "../api/api";
import { useItems } from "../context/ItemsContext";
import { useAuth } from "../context/AuthContext";

const LOCATIONS = ["All", "Bishkek", "Almaty", "Tashkent", "Dubai", "Istanbul"];

export default function List() {
  const { items, setItems, deleteItem, initialized, setInitialized } = useItems();
  const { isFavorite, toggleFavorite, user, isAdmin } = useAuth();
  const [loading, setLoading] = useState(!initialized);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [onlyMine, setOnlyMine] = useState(false);

  useEffect(() => {
    if (initialized) return;
    fetchItems()
      .then((data) => {
        setItems(
          data.slice(0, 20).map((item) => ({
            ...item,
            price: Math.floor(Math.random() * 200) + 50,
            location: ["Bishkek", "Almaty", "Tashkent", "Dubai", "Istanbul"][item.id % 5],
            userId: item.id % 3 === 0 ? 1 : item.id,
          }))
        );
        setInitialized(true);
      })
      .catch(() => setError("Error loading data"))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Delete this listing?")) return;
    deleteItem(id);
  };

  const resetFilters = () => {
    setSearch(""); setLocation("All"); setSortBy("default"); setOnlyMine(false);
  };

  let filtered = items.filter((item) => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchLocation = location === "All" || item.location === location;
    const matchMine = !onlyMine || item.userId === user?.id;
    return matchSearch && matchLocation && matchMine;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "title-asc") return a.title.localeCompare(b.title);
    if (sortBy === "title-desc") return b.title.localeCompare(a.title);
    if (sortBy === "newest") return b.id - a.id;
    return 0;
  });

  const hasFilters = search || location !== "All" || sortBy !== "default" || onlyMine;

  if (loading) return <div className="loading"><div className="spinner" /><p>Loading listings...</p></div>;
  if (error) return <div className="error-box">{error}</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>All Listings</h1>
        {user && <Link to="/create" className="btn-primary">+ New Listing</Link>}
      </div>

      <div className="filter-bar">
        <input className="search-input" placeholder="Search listings..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="filter-select" value={location} onChange={(e) => setLocation(e.target.value)}>
          {LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc === "All" ? "All Locations" : loc}</option>)}
        </select>
        <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="default">Default order</option>
          <option value="newest">Newest first</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="title-asc">Title: A → Z</option>
          <option value="title-desc">Title: Z → A</option>
        </select>
        {user && (
          <button className={`btn-secondary ${onlyMine ? "filter-active" : ""}`} onClick={() => setOnlyMine(!onlyMine)}>
            {onlyMine ? "✓ My listings" : "My listings"}
          </button>
        )}
        {hasFilters && <button className="btn-secondary" onClick={resetFilters}>✕ Reset</button>}
      </div>

      <p className="results-count">{filtered.length} listing{filtered.length !== 1 ? "s" : ""} found</p>

      <div className="items-grid">
        {filtered.map((item) => {
          const canEdit = isAdmin || item.userId === user?.id;
          return (
            <div key={item.id} className="item-card">
              <div className="item-card-img">🏨</div>
              <div className="item-card-body">
                <div className="item-card-top">
                  <span className="item-location">📍 {item.location}</span>
                  <button className={`fav-btn ${isFavorite(item.id) ? "fav-active" : ""}`} onClick={() => user && toggleFavorite(item.id)}>
                    {isFavorite(item.id) ? "❤" : "🤍"}
                  </button>
                </div>
                <h3 className="item-title">{item.title}</h3>
                <p className="item-price">${item.price} <span>/night</span></p>
                <div className="item-actions">
                  <Link to={`/details/${item.id}`} className="btn-sm">View</Link>
                  {canEdit && (
                    <>
                      <Link to={`/edit/${item.id}`} className="btn-sm btn-edit">Edit</Link>
                      <button onClick={() => handleDelete(item.id)} className="btn-sm btn-delete">Delete</button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No listings found.</p>
          {hasFilters && <button className="btn-primary" onClick={resetFilters}>Reset filters</button>}
        </div>
      )}
    </div>
  );
}
