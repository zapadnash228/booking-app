import { useState } from "react";
import { useItems } from "../context/ItemsContext";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const MOCK_USERS = [
  { id: 0, name: "Admin", email: "admin@admin.com", role: "admin" },
  { id: 1, name: "user1", email: "user1@mail.com", role: "user" },
  { id: 2, name: "user2", email: "user2@mail.com", role: "user" },
];

export default function Admin() {
  const { items, deleteItem, updateItem } = useItems();
  const { user } = useAuth();
  const [tab, setTab] = useState("listings");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("id");
  const [sortDir, setSortDir] = useState("asc");

  // Filter + sort listings
  const filtered = items
    .filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      (item.location || "").toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];
      if (typeof valA === "string") valA = valA.toLowerCase();
      if (typeof valB === "string") valB = valB.toLowerCase();
      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

  const toggleSort = (field) => {
    if (sortBy === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortBy(field); setSortDir("asc"); }
  };

  const sortIcon = (field) => {
    if (sortBy !== field) return " ↕";
    return sortDir === "asc" ? " ↑" : " ↓";
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this listing?")) return;
    deleteItem(id);
  };

  return (
    <div className="page">
      <div className="admin-header">
        <div>
          <h1>🛡 Admin Panel</h1>
          <p className="page-sub">Logged in as <strong>{user?.name}</strong> · role: <span className="admin-badge">admin</span></p>
        </div>
      </div>

      {/* Stats */}
      <div className="dashboard-stats" style={{ marginBottom: "2rem" }}>
        <div className="stat-card">
          <div className="stat-num">{items.length}</div>
          <div className="stat-label">Total Listings</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{MOCK_USERS.length}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{MOCK_USERS.filter(u => u.role === "admin").length}</div>
          <div className="stat-label">Admins</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button className={`tab-btn ${tab === "listings" ? "tab-active" : ""}`} onClick={() => setTab("listings")}>
          Listings ({items.length})
        </button>
        <button className={`tab-btn ${tab === "users" ? "tab-active" : ""}`} onClick={() => setTab("users")}>
          Users ({MOCK_USERS.length})
        </button>
      </div>

      {/* LISTINGS TAB */}
      {tab === "listings" && (
        <div>
          <div className="admin-controls">
            <input
              className="search-input"
              placeholder="Search by title or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="id">Sort by ID</option>
              <option value="title">Sort by Title</option>
              <option value="price">Sort by Price</option>
              <option value="location">Sort by Location</option>
            </select>
            <button className="btn-secondary" onClick={() => setSortDir(d => d === "asc" ? "desc" : "asc")}>
              {sortDir === "asc" ? "↑ Asc" : "↓ Desc"}
            </button>
            {search && (
              <button className="btn-secondary" onClick={() => setSearch("")}>✕ Clear</button>
            )}
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th onClick={() => toggleSort("id")} className="sortable">ID{sortIcon("id")}</th>
                  <th onClick={() => toggleSort("title")} className="sortable">Title{sortIcon("title")}</th>
                  <th onClick={() => toggleSort("location")} className="sortable">Location{sortIcon("location")}</th>
                  <th onClick={() => toggleSort("price")} className="sortable">Price{sortIcon("price")}</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td className="td-muted">#{item.id}</td>
                    <td className="td-title">{item.title}</td>
                    <td>📍 {item.location || "—"}</td>
                    <td><strong>${item.price}</strong></td>
                    <td>
                      <div className="table-actions">
                        <Link to={`/details/${item.id}`} className="btn-sm">View</Link>
                        <Link to={`/edit/${item.id}`} className="btn-sm btn-edit">Edit</Link>
                        <button onClick={() => handleDelete(item.id)} className="btn-sm btn-delete">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={5} className="td-empty">No listings found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* USERS TAB */}
      {tab === "users" && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_USERS.map((u) => (
                <tr key={u.id}>
                  <td className="td-muted">#{u.id}</td>
                  <td><strong>{u.name}</strong></td>
                  <td className="td-muted">{u.email}</td>
                  <td>
                    <span className={`role-badge ${u.role === "admin" ? "role-admin" : "role-user"}`}>
                      {u.role}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      {u.id !== 0 && (
                        <button className="btn-sm btn-delete" onClick={() => alert("User deleted (demo)")}>
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
