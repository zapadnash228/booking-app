import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useItems } from "../context/ItemsContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { isValidEmail } from "../utils/helpers";

const LOCATIONS = ["Bishkek", "Almaty", "Tashkent", "Dubai", "Istanbul", "Moscow", "London", "Paris"];

export default function Create() {
  const { addItem } = useItems();
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", body: "", price: "", location: "Bishkek" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.body.trim()) errs.body = "Description is required";
    if (!form.price) errs.price = "Price is required";
    else if (isNaN(form.price) || Number(form.price) <= 0) errs.price = "Enter a valid price";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 500));
      addItem({ ...form, price: Number(form.price), userId: user.id });
      addToast("Listing created successfully!");
      navigate("/list");
    } catch {
      addToast("Failed to create listing", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page form-page">
      <h1>Create New Listing</h1>
      <p className="page-sub">Fill in the details for your property</p>

      <form onSubmit={handleSubmit} className="main-form">
        <div className="form-group">
          <label>Title *</label>
          <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Cozy apartment in city center" className={errors.title ? "input-error" : ""} />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Price per night ($) *</label>
            <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="100" min="1" className={errors.price ? "input-error" : ""} />
            {errors.price && <span className="field-error">{errors.price}</span>}
          </div>
          <div className="form-group">
            <label>Location</label>
            <select name="location" value={form.location} onChange={handleChange}>
              {LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Description *</label>
          <textarea name="body" value={form.body} onChange={handleChange} rows={5} placeholder="Describe your property..." className={errors.body ? "input-error" : ""} />
          {errors.body && <span className="field-error">{errors.body}</span>}
        </div>
        <div className="form-actions">
          <button type="button" onClick={() => navigate("/list")} className="btn-secondary">Cancel</button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Creating..." : "Create Listing"}
          </button>
        </div>
      </form>
    </div>
  );
}
