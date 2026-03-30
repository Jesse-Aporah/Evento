import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import BookingModal from "../components/BookingModal.jsx";
import { formatDate, formatShortDate, formatPrice, getCategoryBadge } from "../utils/formatters.js";

export default function EventDetailPage() {
  const { events, selectedEventId, navigate, getBookingsForEvent } = useApp();
  const [showModal, setShowModal] = useState(false);

  const event = events.find((e) => e.id === selectedEventId);

  if (!event) {
    return (
      <div
        style={{
          maxWidth: 800, margin: "80px auto",
          padding: "0 24px", textAlign: "center",
        }}
      >
        <p style={{ fontSize: 64, marginBottom: 20 }}>😕</p>
        <h2 className="serif" style={{ fontSize: 28, marginBottom: 12 }}>
          Event not found
        </h2>
        <button className="btn-primary" onClick={() => navigate("home")}>
          Back to Events
        </button>
      </div>
    );
  }

  const bookings  = getBookingsForEvent(event.id);
  const booked    = bookings.reduce((s, b) => s + Number(b.tickets), 0);
  const spotsLeft = event.capacity - booked;
  const pct       = Math.round((booked / event.capacity) * 100);
  const soldOut   = spotsLeft <= 0;

  return (
    <div>
      {/* ── Hero image ──────────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          height: "clamp(300px, 45vw, 500px)",
          overflow: "hidden",
          background: "var(--bg3)",
        }}
      >
        <img
          src={event.image}
          alt={event.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        {/* Dark gradient */}
        <div
          style={{
            position: "absolute", inset: 0,
            background:
              "linear-gradient(to bottom, rgba(15,15,14,.3) 0%, rgba(15,15,14,.95) 100%)",
          }}
        />

        {/* Back + meta overlay */}
        <div
          style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            padding: "40px 24px",
          }}
        >
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <button
              onClick={() => navigate("home")}
              style={{
                background: "rgba(255,255,255,.1)",
                border: "1px solid rgba(255,255,255,.2)",
                color: "var(--text)",
                padding: "8px 16px", borderRadius: 6,
                fontSize: 13, cursor: "pointer",
                marginBottom: 16, backdropFilter: "blur(8px)",
                transition: "background .2s", fontFamily: "inherit",
              }}
              onMouseEnter={(e) => (e.target.style.background = "rgba(255,255,255,.18)")}
              onMouseLeave={(e) => (e.target.style.background = "rgba(255,255,255,.1)")}
            >
              ← Back to Events
            </button>

            <div
              style={{
                display: "flex", gap: 10, alignItems: "center",
                marginBottom: 12, flexWrap: "wrap",
              }}
            >
              <span className={`tag ${getCategoryBadge(event.category)}`}>
                {event.category}
              </span>
              {event.featured && (
                <span
                  style={{
                    background: "var(--gold)", color: "#000",
                    fontSize: 10, fontWeight: 700,
                    letterSpacing: "0.08em", textTransform: "uppercase",
                    padding: "3px 8px", borderRadius: 4,
                  }}
                >
                  Featured
                </span>
              )}
            </div>

            <h1
              className="serif fade-up"
              style={{
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 900, lineHeight: 1.1,
                letterSpacing: "-0.02em", maxWidth: 800,
              }}
            >
              {event.title}
            </h1>
          </div>
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────────── */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr min(380px, 100%)",
            gap: 40,
            alignItems: "start",
          }}
        >
          {/* ── Left column ─────────────────────────────────── */}
          <div className="fade-up-1">
            {/* Quick-info tiles */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
                gap: 12, marginBottom: 36,
              }}
            >
              {[
                ["📅", "Date",     formatDate(event.date)],
                ["⏰", "Time",     event.time],
                ["📍", "Location", event.location],
                ["🎫", "Price",    formatPrice(event.price)],
              ].map(([icon, label, value]) => (
                <div
                  key={label}
                  style={{
                    background: "var(--bg2)",
                    border: "1px solid var(--border)",
                    borderRadius: 10, padding: "16px 18px",
                  }}
                >
                  <p style={{ fontSize: 20, marginBottom: 6 }}>{icon}</p>
                  <p
                    style={{
                      fontSize: 11, color: "var(--text3)",
                      textTransform: "uppercase", letterSpacing: "0.06em",
                      marginBottom: 2,
                    }}
                  >
                    {label}
                  </p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="divider" />

            {/* Description */}
            <h2 className="serif" style={{ fontSize: 22, fontWeight: 700, marginBottom: 14 }}>
              About this event
            </h2>
            <p
              style={{
                color: "var(--text2)", lineHeight: 1.85,
                fontSize: 15, marginBottom: 24,
              }}
            >
              {event.description}
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
              {event.tags.map((t) => (
                <span key={t} className="tag badge-default">{t}</span>
              ))}
            </div>

            {/* Capacity bar */}
            <div
              style={{
                background: "var(--bg2)",
                border: "1px solid var(--border)",
                borderRadius: 12, padding: "20px 24px", marginBottom: 32,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>Seats Filled</span>
                <span style={{ fontSize: 14, color: "var(--text2)" }}>
                  {booked} / {event.capacity}
                </span>
              </div>
              <div
                style={{
                  height: 6, background: "var(--bg3)",
                  borderRadius: 3, marginBottom: 8,
                }}
              >
                <div
                  style={{
                    height: "100%", borderRadius: 3,
                    width: `${pct}%`,
                    background: pct > 80 ? "var(--red)" : "var(--gold)",
                    transition: "width 1s ease",
                  }}
                />
              </div>
              <p style={{ fontSize: 12, color: "var(--text3)" }}>
                {pct}% full ·{" "}
                {spotsLeft > 0 ? `${spotsLeft} spots remaining` : "Sold out"}
              </p>
            </div>

            {/* Recent bookings */}
            {bookings.length > 0 && (
              <div>
                <h3
                  className="serif"
                  style={{ fontSize: 18, fontWeight: 700, marginBottom: 14 }}
                >
                  Recent Attendees
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[...bookings].reverse().slice(0, 5).map((b) => (
                    <div
                      key={b.id}
                      style={{
                        background: "var(--bg2)",
                        border: "1px solid var(--border)",
                        borderRadius: 8, padding: "12px 16px",
                        display: "flex",
                        justifyContent: "space-between", alignItems: "center",
                      }}
                    >
                      <div>
                        <p style={{ fontWeight: 500, fontSize: 14 }}>{b.name}</p>
                        <p style={{ color: "var(--text3)", fontSize: 12 }}>{b.email}</p>
                      </div>
                      <span className="tag badge-default">
                        {b.tickets} ticket{b.tickets > 1 ? "s" : ""}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Right column: booking card ───────────────────── */}
          <div className="fade-up-2" style={{ position: "sticky", top: 84 }}>
            <div
              style={{
                background: "var(--bg2)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "28px",
                boxShadow: "0 20px 60px rgba(0,0,0,.4)",
              }}
            >
              <p
                style={{
                  fontSize: 11, textTransform: "uppercase",
                  letterSpacing: "0.1em", color: "var(--text3)", marginBottom: 6,
                }}
              >
                Ticket Price
              </p>
              <p
                className="serif"
                style={{
                  fontSize: 36, fontWeight: 700,
                  color: "var(--gold)", marginBottom: 20,
                }}
              >
                {formatPrice(event.price)}
              </p>

              {/* Availability pill */}
              <div
                style={{
                  background: "var(--bg3)", borderRadius: 8,
                  padding: "12px 16px", marginBottom: 20,
                }}
              >
                <div
                  style={{
                    display: "flex", justifyContent: "space-between",
                    marginBottom: 6, fontSize: 13,
                  }}
                >
                  <span style={{ color: "var(--text2)" }}>Availability</span>
                  <span
                    style={{
                      color:
                        soldOut ? "var(--red)"
                        : spotsLeft < 30 ? "#f39c12"
                        : "var(--green)",
                      fontWeight: 600,
                    }}
                  >
                    {soldOut
                      ? "Sold Out"
                      : spotsLeft < 30
                      ? `⚡ Only ${spotsLeft} left`
                      : "Available"}
                  </span>
                </div>
                <div style={{ height: 4, background: "var(--bg)", borderRadius: 2 }}>
                  <div
                    style={{
                      height: "100%", borderRadius: 2,
                      width: `${pct}%`,
                      background: pct > 80 ? "var(--red)" : "var(--gold)",
                    }}
                  />
                </div>
              </div>

              {/* Details list */}
              {[
                ["Date",     formatShortDate(event.date)],
                ["Time",     event.time],
                ["Venue",    event.location],
                ["Capacity", `${event.capacity} guests`],
              ].map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    display: "flex", justifyContent: "space-between",
                    marginBottom: 10, fontSize: 14,
                  }}
                >
                  <span style={{ color: "var(--text3)" }}>{label}</span>
                  <span style={{ color: "var(--text)", fontWeight: 500 }}>{value}</span>
                </div>
              ))}

              <div className="divider" />

              <button
                className="btn-primary"
                disabled={soldOut}
                onClick={() => setShowModal(true)}
                style={{
                  width: "100%", justifyContent: "center",
                  fontSize: 15, padding: "14px 28px",
                }}
              >
                {soldOut ? "Sold Out" : "🎫 Book Ticket"}
              </button>

              {!soldOut && (
                <p
                  style={{
                    textAlign: "center", color: "var(--text3)",
                    fontSize: 12, marginTop: 12,
                  }}
                >
                  No payment required · Reserve your spot now
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <BookingModal event={event} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
