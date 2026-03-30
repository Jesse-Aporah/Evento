import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext.jsx";
import { CATEGORIES } from "../data/events.js";
import EventCard from "../components/EventCard.jsx";

export default function HomePage() {
  const { events } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("date");

  const filtered = useMemo(() => {
    return events
      .filter((e) => {
        const q = search.toLowerCase();
        const matchQ =
          !q ||
          e.title.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q));
        const matchC = category === "All" || e.category === category;
        return matchQ && matchC;
      })
      .sort((a, b) => {
        if (sortBy === "date") return new Date(a.date) - new Date(b.date);
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return 0;
      });
  }, [events, search, category, sortBy]);

  const featured = events.filter((e) => e.featured).slice(0, 3);
  const showFeatured = !search && category === "All";

  return (
    <div>
      {/* ── Hero ────────────────────────────────────────────── */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #0f0f0e 0%, #1a1a17 50%, #0f0f0e 100%)",
          padding: "80px 24px 64px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative glows */}
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 400,
            height: 400,
            background:
              "radial-gradient(circle, rgba(212,168,83,.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -40,
            left: -40,
            width: 300,
            height: 300,
            background:
              "radial-gradient(circle, rgba(212,168,83,.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          {/* Headline */}
          <div
            className="fade-up"
            style={{ textAlign: "center", marginBottom: 48 }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "var(--gold-dim)",
                border: "1px solid rgba(212,168,83,.25)",
                borderRadius: 20,
                padding: "6px 14px",
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  color: "var(--gold)",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                ✦ Discover · Attend · Experience
              </span>
            </div>

            <h1
              className="serif"
              style={{
                fontSize: "clamp(36px, 5vw, 72px)",
                fontWeight: 900,
                lineHeight: 1.1,
                marginBottom: 18,
                letterSpacing: "-0.03em",
              }}
            >
              Find Your Next
              <br />
              <span style={{ color: "var(--gold)" }}>Unforgettable</span> Event
            </h1>

            <p
              style={{
                color: "var(--text2)",
                fontSize: "clamp(15px, 2vw, 18px)",
                maxWidth: 520,
                margin: "0 auto",
              }}
            >
              From jazz nights to tech summits — discover the best events
              happening around you.
            </p>
          </div>

          {/* Search bar */}
          <div
            className="fade-up-1"
            style={{
              maxWidth: 700,
              margin: "0 auto",
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {/* Text search */}
            <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
              <span
                style={{
                  position: "absolute",
                  left: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text3)",
                  fontSize: 16,
                  pointerEvents: "none",
                }}
              >
                🔍
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events, venues, tags…"
                className="input"
                style={{ paddingLeft: 42, background: "rgba(255,255,255,.06)" }}
              />
            </div>

            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input"
              style={{
                width: "auto",
                minWidth: 140,
                background: "rgba(255,255,255,.06)",
              }}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input"
              style={{
                width: "auto",
                minWidth: 160,
                background: "rgba(255,255,255,.06)",
              }}
            >
              <option value="date">Sort: Date</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Stats strip ─────────────────────────────────────── */}
      <div
        style={{
          background: "var(--bg2)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "16px 24px",
            display: "flex",
            gap: 32,
            flexWrap: "wrap",
          }}
        >
          {[
            ["🎪", events.length, "Events Listed"],
            [
              "🎫",
              events.reduce((s, e) => s + e.capacity, 0).toLocaleString(),
              "Seats Available",
            ],
            ["📍", "Abuja", "Featured City"],
          ].map(([icon, val, lab]) => (
            <div
              key={lab}
              style={{ display: "flex", alignItems: "center", gap: 10 }}
            >
              <span style={{ fontSize: 18 }}>{icon}</span>
              <div>
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "var(--gold)",
                    lineHeight: 1,
                  }}
                >
                  {val}
                </p>
                <p
                  style={{
                    fontSize: 11,
                    color: "var(--text3)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  {lab}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────────── */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px" }}>
        {/* Featured section */}
        {showFeatured && (
          <section style={{ marginBottom: 64 }}>
            <div style={{ marginBottom: 24 }}>
              <p
                style={{
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "var(--gold)",
                  fontWeight: 600,
                  marginBottom: 4,
                }}
              >
                Editor's Pick
              </p>
              <h2 className="serif" style={{ fontSize: 28, fontWeight: 700 }}>
                Featured Events
              </h2>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 20,
              }}
            >
              {featured.map((e, i) => (
                <EventCard key={e.id} event={e} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* All / filtered events */}
        <section>
          <div style={{ marginBottom: 24 }}>
            <p
              style={{
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--text3)",
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              {filtered.length} event{filtered.length !== 1 ? "s" : ""} found
            </p>
            <h2 className="serif" style={{ fontSize: 28, fontWeight: 700 }}>
              {search || category !== "All"
                ? "Search Results"
                : "All Upcoming Events"}
            </h2>
          </div>

          {filtered.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "80px 20px",
                background: "var(--bg2)",
                borderRadius: "var(--radius)",
                border: "1px solid var(--border)",
              }}
            >
              <p style={{ fontSize: 48, marginBottom: 16 }}>🔍</p>
              <h3 className="serif" style={{ fontSize: 22, marginBottom: 8 }}>
                No events found
              </h3>
              <p style={{ color: "var(--text3)", marginBottom: 20 }}>
                Try adjusting your filters or search terms
              </p>
              <button
                className="btn-outline"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 20,
              }}
            >
              {filtered.map((e, i) => (
                <EventCard key={e.id} event={e} index={i} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
