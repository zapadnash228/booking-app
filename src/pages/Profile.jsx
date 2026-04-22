import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await new Promise((r) => setTimeout(r, 400));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="page form-page">
      <h1>Profile</h1>
      <p className="page-sub">Manage your account details</p>

      <div className="profile-avatar">
        <div className="avatar-circle">{user?.name?.[0]?.toUpperCase()}</div>
        <div>
          <strong>{user?.name}</strong>
          <p>{user?.email}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="main-form">
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>New Password</label>
          <input type="password" placeholder="Leave blank to keep current" />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {saved ? "✓ Saved!" : "Save Changes"}
          </button>
        </div>
      </form>

      <div className="danger-zone">
        <h3>Account</h3>
        <button onClick={handleLogout} className="btn-delete">Logout</button>
      </div>
    </div>
  );
}
