import { useApp } from "../context/AppContext.jsx";
import { CATEGORIES } from "../data/events.js";

export default function Footer() {
  const { navigate } = useApp();

  return (
    <footer
      style={{
        background: "var(--bg2)",
        borderTop: "1px solid var(--border)",
        padding: "48px 24px 32px",
        marginTop: 80,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 40,
            marginBottom: 40,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div
                style={{
                  width: 28, height: 28,
                  background: "var(--gold)",
                  borderRadius: 6,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14,
                }}
              >
                ✦
              </div>
              <span className="serif" style={{ fontSize: 18, fontWeight: 700 }}>
                Evento<span style={{ color: "var(--gold)" }}>.</span>
              </span>
            </div>
            <p style={{ color: "var(--text3)", fontSize: 13, lineHeight: 1.7, maxWidth: 220 }}>
              Your gateway to the best events in Abuja and beyond.
            </p>
          </div>

          {/* Platform links */}
          <div>
            <p
              style={{
                fontSize: 12, fontWeight: 600,
                letterSpacing: "0.1em", textTransform: "uppercase",
                color: "var(--text3)", marginBottom: 14,
              }}
            >
              Platform
            </p>
            {[
              ["Discover Events", "home"],
              ["Create Event",    "admin"],
              ["Admin Dashboard", "admin"],
            ].map(([label, page]) => (
              <p
                key={label}
                onClick={() => navigate(page)}
                style={{
                  color: "var(--text2)", fontSize: 14,
                  marginBottom: 8, cursor: "pointer",
                  transition: "color .2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "var(--gold)")}
                onMouseLeave={(e) => (e.target.style.color = "var(--text2)")}
              >
                {label}
              </p>
            ))}
          </div>

          {/* Categories */}
          <div>
            <p
              style={{
                fontSize: 12, fontWeight: 600,
                letterSpacing: "0.1em", textTransform: "uppercase",
                color: "var(--text3)", marginBottom: 14,
              }}
            >
              Categories
            </p>
            {CATEGORIES.slice(1).map((c) => (
              <p key={c} style={{ color: "var(--text2)", fontSize: 14, marginBottom: 8 }}>
                {c}
              </p>
            ))}
          </div>
        </div>

        <div className="divider" style={{ margin: "0 0 24px" }} />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ color: "var(--text3)", fontSize: 13 }}>
            © 2026 Evento. All rights reserved.
          </p>
          <p style={{ color: "var(--text3)", fontSize: 13 }}>Made with ✦ in Abuja</p>
        </div>
      </div>
    </footer>
  );
}
