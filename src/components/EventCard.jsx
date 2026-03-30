import { useApp } from "../context/AppContext.jsx";
import { formatShortDate, formatPrice, getCategoryBadge } from "../utils/formatters.js";

export default function EventCard({ event, index = 0 }) {
  const { navigate, getBookingsForEvent } = useApp();

  const bookings   = getBookingsForEvent(event.id);
  const booked     = bookings.reduce((s, b) => s + Number(b.tickets), 0);
  const spotsLeft  = event.capacity - booked;
  const pct        = Math.round((booked / event.capacity) * 100);

  return (
    <div
      className="card-hover fade-up"
      onClick={() => navigate("event", event.id)}
      style={{
        animationDelay: `${index * 0.07}s`,
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        cursor: "pointer",
        position: "relative",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: 210, overflow: "hidden", background: "var(--bg3)" }}>
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transition: "transform .45s ease",
            display: "block",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.06)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        />
        {/* gradient overlay */}
        <div
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,.72))",
          }}
        />

        {event.featured && (
          <div
            style={{
              position: "absolute", top: 12, left: 12,
              background: "var(--gold)", color: "#000",
              fontSize: 10, fontWeight: 700,
              letterSpacing: "0.08em", textTransform: "uppercase",
              padding: "3px 8px", borderRadius: 4,
            }}
          >
            Featured
          </div>
        )}

        {/* Category badge */}
        <div style={{ position: "absolute", bottom: 12, left: 12 }}>
          <span className={`tag ${getCategoryBadge(event.category)}`}>{event.category}</span>
        </div>

        {/* Price pill */}
        <div
          style={{
            position: "absolute", bottom: 12, right: 12,
            background: "rgba(0,0,0,.65)", backdropFilter: "blur(4px)",
            padding: "4px 10px", borderRadius: 6,
            fontSize: 14, fontWeight: 700, color: "var(--gold)",
          }}
        >
          {formatPrice(event.price)}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: 20 }}>
        {/* Date + time */}
        <div style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "var(--gold)", fontWeight: 600 }}>
            {formatShortDate(event.date)}
          </span>
          <span style={{ color: "var(--text3)", fontSize: 12 }}>·</span>
          <span style={{ fontSize: 12, color: "var(--text3)" }}>{event.time}</span>
        </div>

        <h3
          className="serif"
          style={{ fontSize: 18, fontWeight: 700, color: "var(--text)", marginBottom: 8, lineHeight: 1.3 }}
        >
          {event.title}
        </h3>

        <p style={{ fontSize: 13, color: "var(--text3)", display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
          <span>📍</span> {event.location}
        </p>

        {/* Capacity bar */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: 11, color: "var(--text3)" }}>{booked} attending</span>
            <span style={{ fontSize: 11, color: spotsLeft < 20 ? "var(--red)" : "var(--text3)" }}>
              {spotsLeft > 0 ? `${spotsLeft} spots left` : "Sold out"}
            </span>
          </div>
          <div style={{ height: 3, background: "var(--bg3)", borderRadius: 2 }}>
            <div
              style={{
                height: "100%", borderRadius: 2,
                width: `${pct}%`,
                background: pct > 80 ? "var(--red)" : "var(--gold)",
                transition: "width .6s ease",
              }}
            />
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {event.tags.map((t) => (
            <span key={t} className="tag badge-default" style={{ fontSize: 10 }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
