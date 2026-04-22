import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useItems } from "../context/ItemsContext";
import { useToast } from "../context/ToastContext";
import { fetchItem } from "../api/api";

const LOCATIONS = ["Bishkek", "Almaty", "Tashkent", "Dubai", "Istanbul", "Moscow", "London", "Paris"];

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, updateItem } = useItems();
  const { addToast } = useToast();
  const [form, setForm] = useState({ title: "", body: "", price: "", location: "Bishkek" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const local = items.find((i) => String(i.id) === String(id));
    if (local) {
      setForm({ title: local.title, body: local.body, price: local.price || "", location: local.location || "Bishkek" });
      setLoading(false);
    } else {
      fetchItem(id)
        .then((data) => setForm({ title: data.title, body: data.body, price: 100, location: "Bishkek" }))
        .catch(() => addToast("Item not found", "error"))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.body.trim()) errs.body = "Description is required";
    if (!form.price) errs.price = "Price is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    try {
      await new Promise((r) => setTimeout(r, 500));
      updateItem(Number(id), { ...form, price: Number(form.price) });
      addToast("Listing updated successfully!");
      navigate(`/details/${id}`);
    } catch {
      addToast("Failed to save changes", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /><p>Loading...</p></div>;

  return (
    <div className="page form-page">
      <h1>Edit Listing</h1>
      <p className="page-sub">Update your property details</p>

      <form onSubmit={handleSubmit} className="main-form">
        <div className="form-group">
          <label>Title *</label>
          <input type="text" name="title" value={form.title} onChange={handleChange} className={errors.title ? "input-error" : ""} />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Price per night ($) *</label>
            <input type="number" name="price" value={form.price} onChange={handleChange} min="1" className={errors.price ? "input-error" : ""} />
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
          <textarea name="body" value={form.body} onChange={handleChange} rows={5} className={errors.body ? "input-error" : ""} />
          {errors.body && <span className="field-error">{errors.body}</span>}
        </div>
        <div className="form-actions">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
