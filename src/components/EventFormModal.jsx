import { useState } from "react";
import { CATEGORIES } from "../data/events.js";
import { validate } from "../utils/validate.js";

const FIELDS = [
  { name: "title",       label: "Event Title",              required: true },
  { name: "description", label: "Description",              required: true },
  { name: "price",       label: "Price (₦)",                required: true, min: 0 },
  { name: "capacity",    label: "Capacity",                 required: true, min: 1 },
  { name: "date",        label: "Date",                     required: true },
  { name: "time",        label: "Time",                     required: true },
  { name: "location",    label: "Location",                 required: true },
  { name: "image",       label: "Image URL",                required: true },
  { name: "tags",        label: "Tags (comma-separated)",   required: false },
];

const BLANK = {
  title: "", category: "Music", location: "",
  date: "", time: "18:00", price: "", capacity: "",
  description: "", image: "", tags: "", featured: false,
};

export default function EventFormModal({ event, onClose, onSave }) {
  const [values, setValues] = useState(
    event ? { ...event, tags: event.tags.join(", ") } : BLANK
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
    setErrors((er) => ({ ...er, [name]: "" }));
  };

  const submit = () => {
    const errs = validate(FIELDS, values);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    setTimeout(() => {
      onSave({
        ...values,
        price:    Number(values.price),
        capacity: Number(values.capacity),
        tags:     values.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });
      setSaving(false);
    }, 800);
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal" style={{ maxWidth: 640 }}>
        {/* Header */}
        <div
          style={{
            padding: "22px 28px",
            borderBottom: "1px solid var(--border)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}
        >
          <h3 className="serif" style={{ fontSize: 20, fontWeight: 700 }}>
            {event ? "Edit Event" : "Create New Event"}
          </h3>
          <button
            onClick={onClose}
            style={{
              background: "none", border: "none",
              color: "var(--text3)", fontSize: 20, cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div style={{ padding: "24px 28px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

            {/* Full-width: title */}
            {["title", "description"].map((name) => {
              const f = FIELDS.find((x) => x.name === name);
              return (
                <div key={name} style={{ gridColumn: "1 / -1" }}>
                  <label
                    style={{
                      fontSize: 13, fontWeight: 500,
                      color: "var(--text2)", display: "block", marginBottom: 6,
                    }}
                  >
                    {f.label}
                  </label>
                  {name === "description" ? (
                    <textarea
                      name={name}
                      value={values[name]}
                      onChange={handleChange}
                      rows={3}
                      className={`input ${errors[name] ? "error" : ""}`}
                      style={{ resize: "vertical" }}
                    />
                  ) : (
                    <input
                      name={name}
                      value={values[name]}
                      onChange={handleChange}
                      className={`input ${errors[name] ? "error" : ""}`}
                    />
                  )}
                  {errors[name] && (
                    <p style={{ color: "var(--red)", fontSize: 12, marginTop: 4 }}>
                      {errors[name]}
                    </p>
                  )}
                </div>
              );
            })}

            {/* Category select */}
            <div>
              <label
                style={{
                  fontSize: 13, fontWeight: 500,
                  color: "var(--text2)", display: "block", marginBottom: 6,
                }}
              >
                Category
              </label>
              <select name="category" value={values.category} onChange={handleChange} className="input">
                {CATEGORIES.slice(1).map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>

            {/* Price */}
            <div>
              <label
                style={{
                  fontSize: 13, fontWeight: 500,
                  color: "var(--text2)", display: "block", marginBottom: 6,
                }}
              >
                Price (₦)
              </label>
              <input
                name="price" value={values.price} onChange={handleChange}
                type="number" min="0"
                className={`input ${errors.price ? "error" : ""}`}
              />
              {errors.price && <p style={{ color: "var(--red)", fontSize: 12, marginTop: 4 }}>{errors.price}</p>}
            </div>

            {/* Capacity */}
            <div>
              <label
                style={{
                  fontSize: 13, fontWeight: 500,
                  color: "var(--text2)", display: "block", marginBottom: 6,
                }}
              >
                Capacity
              </label>
              <input
                name="capacity" value={values.capacity} onChange={handleChange}
                type="number" min="1"
                className={`input ${errors.capacity ? "error" : ""}`}
              />
              {errors.capacity && <p style={{ color: "var(--red)", fontSize: 12, marginTop: 4 }}>{errors.capacity}</p>}
            </div>

            {/* Date */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text2)", display: "block", marginBottom: 6 }}>Date</label>
              <input
                name="date" value={values.date} onChange={handleChange} type="date"
                className={`input ${errors.date ? "error" : ""}`}
              />
              {errors.date && <p style={{ color: "var(--red)", fontSize: 12, marginTop: 4 }}>{errors.date}</p>}
            </div>

            {/* Time */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text2)", display: "block", marginBottom: 6 }}>Time</label>
              <input
                name="time" value={values.time} onChange={handleChange} type="time"
                className={`input ${errors.time ? "error" : ""}`}
              />
              {errors.time && <p style={{ color: "var(--red)", fontSize: 12, marginTop: 4 }}>{errors.time}</p>}
            </div>

            {/* Location – full width */}
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text2)", display: "block", marginBottom: 6 }}>Location</label>
              <input
                name="location" value={values.location} onChange={handleChange}
                placeholder="Venue name, City"
                className={`input ${errors.location ? "error" : ""}`}
              />
              {errors.location && <p style={{ color: "var(--red)", fontSize: 12, marginTop: 4 }}>{errors.location}</p>}
            </div>

            {/* Image URL – full width */}
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text2)", display: "block", marginBottom: 6 }}>Image URL</label>
              <input
                name="image" value={values.image} onChange={handleChange}
                placeholder="https://images.unsplash.com/…"
                className={`input ${errors.image ? "error" : ""}`}
              />
              {errors.image && <p style={{ color: "var(--red)", fontSize: 12, marginTop: 4 }}>{errors.image}</p>}
              {values.image && (
                <img
                  src={values.image}
                  alt="preview"
                  style={{
                    marginTop: 8, height: 80, width: "100%",
                    objectFit: "cover", borderRadius: 6,
                    border: "1px solid var(--border)",
                  }}
                  onError={(e) => (e.target.style.display = "none")}
                />
              )}
            </div>

            {/* Tags – full width */}
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text2)", display: "block", marginBottom: 6 }}>
                Tags (comma-separated)
              </label>
              <input
                name="tags" value={values.tags} onChange={handleChange}
                placeholder="e.g. Live Music, Outdoor, Jazz"
                className="input"
              />
            </div>

            {/* Featured toggle */}
            <div
              style={{
                gridColumn: "1 / -1",
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 14px",
                background: "var(--bg3)", borderRadius: 8,
              }}
            >
              <input
                type="checkbox" name="featured" id="featured"
                checked={values.featured} onChange={handleChange}
                style={{ width: 16, height: 16, accentColor: "var(--gold)" }}
              />
              <label htmlFor="featured" style={{ fontSize: 14, cursor: "pointer" }}>
                Mark as Featured Event
              </label>
            </div>
          </div>

          <div className="divider" />

          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <button className="btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn-primary" onClick={submit} disabled={saving}>
              {saving ? "Saving…" : event ? "Save Changes" : "Create Event"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
