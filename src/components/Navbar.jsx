import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";

export default function Navbar() {
  const { navigate, currentPage } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      style={{
        background: "rgba(15,15,14,.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          height: 64,
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          onClick={() => navigate("home")}
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
        >
          <div
            style={{
              width: 32, height: 32,
              background: "var(--gold)",
              borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <span style={{ fontSize: 16 }}>✦</span>
          </div>
          <span
            className="serif"
            style={{ fontSize: 20, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em" }}
          >
            Evento<span style={{ color: "var(--gold)" }}>.</span>
          </span>
        </div>

        {/* Desktop links */}
        <div
          className="hide-mobile"
          style={{ display: "flex", alignItems: "center", gap: 8 }}
        >
          <button
            onClick={() => navigate("home")}
            className="btn-ghost"
            style={{
              color: currentPage === "home" ? "var(--gold)" : "var(--text2)",
              borderColor: currentPage === "home" ? "rgba(212,168,83,.3)" : "transparent",
            }}
          >
            Discover
          </button>
          <button
            onClick={() => navigate("admin")}
            className="btn-ghost"
            style={{
              color: currentPage === "admin" ? "var(--gold)" : "var(--text2)",
              borderColor: currentPage === "admin" ? "rgba(212,168,83,.3)" : "transparent",
            }}
          >
            Admin
          </button>
          <button className="btn-primary btn-sm" onClick={() => navigate("admin")}>
            <span>+</span> Create Event
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="hide-desktop btn-ghost"
          onClick={() => setMenuOpen((o) => !o)}
          style={{ padding: "8px 12px" }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="hide-desktop"
          style={{
            borderTop: "1px solid var(--border)",
            padding: "12px 24px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {[
            ["home", "Discover"],
            ["admin", "Admin Dashboard"],
          ].map(([page, label]) => (
            <button
              key={page}
              onClick={() => { navigate(page); setMenuOpen(false); }}
              className="btn-ghost"
              style={{ textAlign: "left" }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
