# ✦ Evento — Event Booking Platform

A modern, responsive event booking platform built with **React 18**, modular component architecture, and a dark luxury design aesthetic.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## 📁 Project Structure

```
evento/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Root component + router
    │
    ├── context/
    │   └── AppContext.js         # Global state (events, bookings, navigation, auth)
    │
    ├── data/
    │   └── events.js             # Seed events with curated Unsplash photos
    │
    ├── utils/
    │   ├── formatters.js         # formatDate, formatPrice, getCategoryBadge
    │   ├── validate.js           # Form validation utility
    │   └── injectStyles.js       # Global CSS variables + utility classes
    │
    ├── components/
    │   ├── Navbar.jsx            # Sticky top navigation
    │   ├── Footer.jsx            # Site footer with links
    │   ├── EventCard.jsx         # Event listing card with image + capacity bar
    │   ├── BookingModal.jsx      # RSVP / ticket booking modal
    │   ├── AdminLogin.jsx        # Password gate for admin panel
    │   └── EventFormModal.jsx    # Create / edit event form
    │
    └── pages/
        ├── HomePage.jsx          # Browse, search, filter events
        ├── EventDetailPage.jsx   # Full event view + booking sidebar
        └── AdminPage.jsx         # Admin dashboard (events + bookings tabs)
```

---

## ✨ Features

### User
- **Browse events** — responsive card grid with curated photos, capacity bars, tags
- **Search + filter** — by keyword, category, and sort by date or price
- **Event detail** — full-page view with sticky booking sidebar
- **Book tickets** — modal form with validation, capacity check, and success screen
- **Responsive** — mobile-first layout, collapsible nav, fluid grids

### Admin
- **Login gate** — password: `admin123`
- **Dashboard stats** — total events, bookings, revenue, capacity
- **Manage events** — create, edit, delete; expand rows to see attendees
- **Bookings table** — all RSVPs with guest info, ticket count, total value
- **Event form** — full create/edit with image preview and tag input

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#0f0f0e` | Page background |
| `--bg2` | `#181815` | Cards, panels |
| `--gold` | `#d4a853` | Primary accent |
| `--text` | `#f0ede8` | Body text |
| `--text2` | `#a09d96` | Secondary text |
| `--border` | `#2e2e2b` | Dividers, card borders |

**Fonts:** Playfair Display (headings) + DM Sans (body) — loaded via Google Fonts

---

## 🗂 State Management

All state lives in `AppContext` (no external state library needed):

```js
const { 
  events, bookings,           // data
  currentPage, navigate,      // routing
  addEvent, updateEvent,      // CRUD
  deleteEvent, addBooking,
  getBookingsForEvent,        // derived
  adminAuthed, setAdminAuthed // auth
} = useApp();
```

---

## 📸 Event Photos

All 8 seed events use curated **Unsplash** photos matched to their theme:

| Event | Theme |
|-------|-------|
| Jazz Under the Stars | Outdoor concert warm stage lighting |
| Tech Innovation Summit | Large conference auditorium |
| Food & Culture Festival | Vibrant dishes and street food |
| Contemporary Art Exhibition | Clean gallery with colourful paintings |
| Wellness & Yoga Retreat | Sunrise yoga silhouettes on lakeside |
| Afrobeats Block Party | High-energy outdoor concert crowd |
| Business & Entrepreneurship Forum | Professional panel discussion |
| Photography Masterclass | Photographer at golden hour |

---

## 🔧 Tech Stack

- **React 18** — UI framework
- **Vite** — build tool + dev server
- **CSS custom properties** — design tokens (no Tailwind dependency at runtime)
- **In-memory state** — simulated backend via React Context
- **Unsplash CDN** — optimised event images

---

*Built with ✦ — Evento © 2026*
