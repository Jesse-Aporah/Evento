import { createContext, useContext, useState, useCallback } from "react";
import { SEED_EVENTS } from "../data/events.js";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [events, setEvents]           = useState(SEED_EVENTS);
  const [bookings, setBookings]       = useState([]);
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [adminAuthed, setAdminAuthed] = useState(false);

  const navigate = useCallback((page, eventId = null) => {
    setCurrentPage(page);
    if (eventId) setSelectedEventId(eventId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const addEvent = useCallback((event) => {
    setEvents((prev) => [
      ...prev,
      { ...event, id: Date.now().toString(), featured: false },
    ]);
  }, []);

  const updateEvent = useCallback((updated) => {
    setEvents((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
  }, []);

  const deleteEvent = useCallback((id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setBookings((prev) => prev.filter((b) => b.eventId !== id));
  }, []);

  const addBooking = useCallback((booking) => {
    setBookings((prev) => [
      ...prev,
      { ...booking, id: Date.now().toString(), bookedAt: new Date().toISOString() },
    ]);
  }, []);

  const getBookingsForEvent = useCallback(
    (eventId) => bookings.filter((b) => b.eventId === eventId),
    [bookings]
  );

  return (
    <AppContext.Provider
      value={{
        events, bookings, currentPage, selectedEventId, adminAuthed,
        navigate, addEvent, updateEvent, deleteEvent,
        addBooking, getBookingsForEvent, setAdminAuthed,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
