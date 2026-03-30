import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import { formatShortDate, formatPrice } from "../utils/formatters.js";
import { validate } from "../utils/validate.js";

const FIELDS = [
  { name: "name",    label: "Full Name",           required: true },
  { name: "email",   label: "Email Address",        required: true, isEmail: true },
  { name: "tickets", label: "Number of Tickets",    required: true, min: 1 },
];

export default function BookingModal({ event, onClose }) {
  const { addBooking, getBookingsForEvent } = useApp();

  const [values,    setValues]    = useState({ name: "", email: "", tickets: "1" });
  const [errors,    setErrors]    = useState({});
  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const booked     = getBookingsForEvent(event.id).reduce((s, b) => s + Number(b.tickets), 0);
  const spotsLeft  = event.capacity - booked;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: "" }));
  };

  const handleSubmit = () => {
    const errs = validate(FIELDS, values);
    if (Number(values.tickets) > spotsLeft)
      errs.tickets = `Only ${spotsLeft} spot${spotsLeft !== 1 ? "s" : ""} available`;
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setTimeout(() => {
      addBooking({ eventId: event.id, ...values, tickets: Number(values.tickets) });
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal">
        {/* Header */}
        <div
          style={{
            padding: "24px 28px",
            borderBottom: "1px solid var(--border)",
            display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          }}
        >
          <div>
            <p
              style={{
                fontSize: 11, textTransform: "uppercase",
                letterSpacing: "0.1em", color: "var(--gold)",
                fontWeight: 600, marginBottom: 6,
              }}
            >
              Reserve your spot
            </p>
            <h3 className="serif" style={{ fontSize: 20, fontWeight: 700 }}>
              {event.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none", border: "none",
              color: "var(--text3)", fontSize: 20, cursor: "pointer", lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "24px 28px" }}>
          {submitted ? (
            /* ── Success state ── */
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>🎉</div>
              <h4 className="serif" style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
                You're in!
              </h4>
              <p style={{ color: "var(--text2)", marginBottom: 6 }}>
                Booking confirmed for{" "}
                <strong style={{ color: "var(--text)" }}>{values.name}</strong>
              </p>
              <p style={{ color: "var(--text3)", fontSize: 14, marginBottom: 24 }}>
                A confirmation has been sent to {values.email}
              </p>

              {/* Booking summary */}
              <div
                style={{
                  background: "var(--bg3)", borderRadius: 10,
                  padding: "16px 20px", marginBottom: 24, textAlign: "left",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  {[
                    ["Event",   event.title],
                    ["Date",    formatShortDate(event.date)],
                    ["Tickets", `${values.tickets}×`],
                    ["Total",   formatPrice(event.price * Number(values.tickets))],
                  ].map(([l, v]) => (
                    <div key={l}>
                      <p style={{ fontSize: 11, color: "var(--text3)", marginBottom: 2 }}>{l}</p>
                      <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{v}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="btn-primary"
                onClick={onClose}
                style={{ width: "100%", justifyContent: "center" }}
              >
                Done
              </button>
            </div>
          ) : (
            /* ── Form state ── */
            <>
              {/* Price / spots summary */}
              <div
                style={{
                  background: "var(--bg3)", borderRadius: 10,
                  padding: "14px 16px", marginBottom: 20,
                  display: "flex", justifyContent: "space-between",
                }}
              >
                <div>
                  <p style={{ fontSize: 12, color: "var(--text3)", marginBottom: 2 }}>
                    Price per ticket
                  </p>
                  <p style={{ fontSize: 18, fontWeight: 700, color: "var(--gold)" }}>
                    {formatPrice(event.price)}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 12, color: "var(--text3)", marginBottom: 2 }}>
                    Spots remaining
                  </p>
                  <p
                    style={{
                      fontSize: 18, fontWeight: 700,
                      color: spotsLeft < 20 ? "var(--red)" : "var(--text)",
                    }}
                  >
                    {spotsLeft}
                  </p>
                </div>
              </div>

              {/* Fields */}
              {FIELDS.map((f) => (
                <div key={f.name} style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      fontSize: 13, fontWeight: 500,
                      color: "var(--text2)", display: "block", marginBottom: 6,
                    }}
                  >
                    {f.label}
                  </label>
                  <input
                    name={f.name}
                    value={values[f.name]}
                    onChange={handleChange}
                    type={
                      f.name === "tickets" ? "number"
                      : f.name === "email"   ? "email"
                      : "text"
                    }
                    min={f.name === "tickets" ? 1 : undefined}
                    max={f.name === "tickets" ? spotsLeft : undefined}
                    placeholder={
                      f.name === "name"    ? "e.g. Chidi Okafor"
                      : f.name === "email" ? "you@example.com"
                      : "1"
                    }
                    className={`input ${errors[f.name] ? "error" : ""}`}
                  />
                  {errors[f.name] && (
                    <p style={{ color: "var(--red)", fontSize: 12, marginTop: 4 }}>
                      {errors[f.name]}
                    </p>
                  )}
                </div>
              ))}

              <div className="divider" />

              {/* Total */}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                <span style={{ color: "var(--text2)" }}>Total</span>
                <span style={{ fontWeight: 700, fontSize: 18, color: "var(--gold)" }}>
                  {formatPrice(event.price * (Number(values.tickets) || 1))}
                </span>
              </div>

              <button
                className="btn-primary"
                onClick={handleSubmit}
                disabled={loading}
                style={{ width: "100%", justifyContent: "center" }}
              >
                {loading ? (
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span
                      style={{
                        width: 16, height: 16,
                        border: "2px solid rgba(0,0,0,.3)",
                        borderTopColor: "#000",
                        borderRadius: "50%",
                        animation: "spin 0.7s linear infinite",
                        display: "inline-block",
                      }}
                    />
                    Confirming…
                  </span>
                ) : "🎫 Book Ticket"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
