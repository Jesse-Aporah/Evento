import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import AdminLogin from "../components/AdminLogin.jsx";
import EventFormModal from "../components/EventFormModal.jsx";
import { formatShortDate, formatPrice, getCategoryBadge } from "../utils/formatters.js";

export default function AdminPage() {
  const {
    adminAuthed, setAdminAuthed,
    events, bookings,
    deleteEvent, navigate,
    addEvent, updateEvent,
    getBookingsForEvent,
  } = useApp();

  const [activeTab,     setActiveTab]     = useState("events");
  const [showForm,      setShowForm]      = useState(false);
  const [editingEvent,  setEditingEvent]  = useState(null);
  const [expandedEvent, setExpandedEvent] = useState(null);

  if (!adminAuthed) {
    return <AdminLogin onAuth={() => setAdminAuthed(true)} />;
  }

  /* ── Aggregate stats ──────────────────────────────────── */
  const totalRevenue = bookings.reduce((sum, b) => {
    const ev = events.find((e) => e.id === b.eventId);
    return sum + (ev ? ev.price * Number(b.tickets) : 0);
  }, 0);

  const openForm  = (event = null) => { setEditingEvent(event); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditingEvent(null); };
  const saveForm  = (ev) => {
    editingEvent ? updateEvent(ev) : addEvent(ev);
    closeForm();
  };

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px" }}>

      {/* ── Page header ─────────────────────────────────────── */}
      <div
        className="fade-up"
        style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "flex-start", marginBottom: 36,
          flexWrap: "wrap", gap: 16,
        }}
      >
        <div>
          <p
            style={{
              fontSize: 11, textTransform: "uppercase",
              letterSpacing: "0.1em", color: "var(--gold)",
              fontWeight: 600, marginBottom: 4,
            }}
          >
            Admin Panel
          </p>
          <h1 className="serif" style={{ fontSize: 32, fontWeight: 700 }}>
            Event Dashboard
          </h1>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            className="btn-ghost"
            onClick={() => { setAdminAuthed(false); navigate("home"); }}
          >
            ← Exit Admin
          </button>
          <button className="btn-primary" onClick={() => openForm()}>
            + New Event
          </button>
        </div>
      </div>

      {/* ── Stats cards ─────────────────────────────────────── */}
      <div
        className="fade-up-1"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: 16, marginBottom: 36,
        }}
      >
        {[
          ["🎪", "Total Events",    events.length,                              "var(--gold)"],
          ["🎫", "Total Bookings",  bookings.length,                            "#76c893"],
          ["💰", "Revenue",         `₦${totalRevenue.toLocaleString()}`,        "#7fb3d3"],
          ["👥", "Capacity",        events.reduce((s, e) => s + e.capacity, 0).toLocaleString(), "#c39bd3"],
        ].map(([icon, label, val, color]) => (
          <div
            key={label}
            style={{
              background: "var(--bg2)",
              border: "1px solid var(--border)",
              borderRadius: 12, padding: "20px",
            }}
          >
            <p style={{ fontSize: 24, marginBottom: 8 }}>{icon}</p>
            <p style={{ fontSize: 22, fontWeight: 700, color, lineHeight: 1 }}>{val}</p>
            <p
              style={{
                fontSize: 12, color: "var(--text3)",
                marginTop: 4, textTransform: "uppercase", letterSpacing: "0.06em",
              }}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* ── Tabs ────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex", gap: 4,
          borderBottom: "1px solid var(--border)",
          marginBottom: 28,
        }}
      >
        {[["events", "Events"], ["bookings", "Bookings"]].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setActiveTab(k)}
            style={{
              background: "none", border: "none",
              padding: "10px 20px", fontSize: 14,
              fontWeight: 500, cursor: "pointer",
              fontFamily: "inherit",
              color: activeTab === k ? "var(--gold)" : "var(--text2)",
              borderBottom: `2px solid ${activeTab === k ? "var(--gold)" : "transparent"}`,
              transition: "all .2s",
              marginBottom: -1,
            }}
          >
            {l}
          </button>
        ))}
      </div>

      {/* ── Events tab ──────────────────────────────────────── */}
      {activeTab === "events" && (
        <div className="fade-up">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {events.map((ev) => {
              const evBookings = getBookingsForEvent(ev.id);
              const bCount     = evBookings.reduce((s, b) => s + Number(b.tickets), 0);
              const isOpen     = expandedEvent === ev.id;

              return (
                <div
                  key={ev.id}
                  style={{
                    background: "var(--bg2)",
                    border: "1px solid var(--border)",
                    borderRadius: 12, overflow: "hidden",
                  }}
                >
                  {/* Row */}
                  <div
                    style={{
                      display: "flex", alignItems: "center",
                      gap: 16, padding: "16px 20px",
                      flexWrap: "wrap",
                    }}
                  >
                    <img
                      src={ev.image}
                      alt={ev.title}
                      style={{
                        width: 68, height: 68,
                        objectFit: "cover", borderRadius: 8, flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 160 }}>
                      <div
                        style={{
                          display: "flex", gap: 8,
                          alignItems: "center", marginBottom: 4, flexWrap: "wrap",
                        }}
                      >
                        <span className={`tag ${getCategoryBadge(ev.category)}`}>
                          {ev.category}
                        </span>
                        {ev.featured && (
                          <span style={{ fontSize: 10, color: "var(--gold)", fontWeight: 600 }}>
                            ★ Featured
                          </span>
                        )}
                      </div>
                      <h4 style={{ fontWeight: 600, fontSize: 15, marginBottom: 2 }}>
                        {ev.title}
                      </h4>
                      <p style={{ fontSize: 12, color: "var(--text3)" }}>
                        {formatShortDate(ev.date)} · {ev.location}
                      </p>
                    </div>

                    <div style={{ textAlign: "center" }}>
                      <p style={{ fontSize: 16, fontWeight: 700, color: "var(--gold)" }}>
                        {formatPrice(ev.price)}
                      </p>
                      <p style={{ fontSize: 11, color: "var(--text3)" }}>per ticket</p>
                    </div>

                    <div style={{ textAlign: "center" }}>
                      <p style={{ fontSize: 16, fontWeight: 700 }}>
                        {bCount}
                        <span style={{ fontSize: 12, color: "var(--text3)", fontWeight: 400 }}>
                          /{ev.capacity}
                        </span>
                      </p>
                      <p style={{ fontSize: 11, color: "var(--text3)" }}>booked</p>
                    </div>

                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <button
                        className="btn-ghost btn-sm"
                        onClick={() =>
                          setExpandedEvent(isOpen ? null : ev.id)
                        }
                      >
                        {isOpen ? "▲" : "▼"}
                      </button>
                      <button
                        className="btn-ghost btn-sm"
                        onClick={() => openForm(ev)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-danger"
                        onClick={() => {
                          if (window.confirm(`Delete "${ev.title}"? This cannot be undone.`))
                            deleteEvent(ev.id);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {/* Expanded attendees */}
                  {isOpen && (
                    <div
                      style={{
                        borderTop: "1px solid var(--border)",
                        padding: "16px 20px",
                        background: "var(--bg3)",
                      }}
                    >
                      {evBookings.length === 0 ? (
                        <p style={{ color: "var(--text3)", fontSize: 13 }}>
                          No bookings yet for this event.
                        </p>
                      ) : (
                        <>
                          <p
                            style={{
                              fontSize: 12, color: "var(--text3)",
                              marginBottom: 10,
                              textTransform: "uppercase", letterSpacing: "0.06em",
                            }}
                          >
                            Attendee List ({evBookings.length})
                          </p>
                          <div style={{ display: "grid", gap: 6 }}>
                            {evBookings.map((b) => (
                              <div
                                key={b.id}
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  fontSize: 13,
                                  background: "var(--bg2)",
                                  padding: "8px 12px",
                                  borderRadius: 6,
                                  flexWrap: "wrap",
                                  gap: 8,
                                }}
                              >
                                <span style={{ fontWeight: 500 }}>{b.name}</span>
                                <span style={{ color: "var(--text3)" }}>{b.email}</span>
                                <span style={{ color: "var(--gold)", fontWeight: 600 }}>
                                  {b.tickets} ticket{b.tickets > 1 ? "s" : ""}
                                </span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Bookings tab ────────────────────────────────────── */}
      {activeTab === "bookings" && (
        <div className="fade-up">
          {bookings.length === 0 ? (
            <div
              style={{
                textAlign: "center", padding: 60,
                background: "var(--bg2)",
                borderRadius: "var(--radius)",
                border: "1px solid var(--border)",
              }}
            >
              <p style={{ fontSize: 48, marginBottom: 16 }}>🎫</p>
              <p className="serif" style={{ fontSize: 20, marginBottom: 8 }}>
                No bookings yet
              </p>
              <p style={{ color: "var(--text3)" }}>
                Bookings will appear here as guests RSVP.
              </p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    {["Guest", "Event", "Tickets", "Total", "Booked At"].map((h) => (
                      <th
                        key={h}
                        style={{
                          textAlign: "left", padding: "10px 12px",
                          fontSize: 11, color: "var(--text3)",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em", fontWeight: 600,
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...bookings].reverse().map((b) => {
                    const ev = events.find((e) => e.id === b.eventId);
                    return (
                      <tr
                        key={b.id}
                        style={{ borderBottom: "1px solid var(--border)", transition: "background .15s" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg2)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <td style={{ padding: "12px 12px" }}>
                          <p style={{ fontWeight: 500, fontSize: 14 }}>{b.name}</p>
                          <p style={{ fontSize: 12, color: "var(--text3)" }}>{b.email}</p>
                        </td>
                        <td style={{ padding: "12px 12px", fontSize: 14 }}>
                          {ev?.title || <span style={{ color: "var(--text3)" }}>Deleted</span>}
                        </td>
                        <td style={{ padding: "12px 12px", fontSize: 14 }}>{b.tickets}</td>
                        <td
                          style={{
                            padding: "12px 12px", fontSize: 14,
                            color: "var(--gold)", fontWeight: 600,
                          }}
                        >
                          {ev ? formatPrice(ev.price * Number(b.tickets)) : "—"}
                        </td>
                        <td style={{ padding: "12px 12px", fontSize: 12, color: "var(--text3)" }}>
                          {new Date(b.bookedAt).toLocaleString("en-NG", {
                            month: "short", day: "numeric",
                            hour: "2-digit", minute: "2-digit",
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Form modal */}
      {showForm && (
        <EventFormModal
          event={editingEvent}
          onClose={closeForm}
          onSave={saveForm}
        />
      )}
    </div>
  );
}
