import { useEffect } from "react";
import { AppProvider, useApp } from "./context/AppContext.jsx";
import { injectGlobalStyles } from "./utils/injectStyles.js";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import EventDetailPage from "./pages/EventDetailPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";

function AppContent() {
  const { currentPage } = useApp();

  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Navbar />
      <main style={{ flex: 1 }}>
        {currentPage === "home" && <HomePage />}
        {currentPage === "event" && <EventDetailPage />}
        {currentPage === "admin" && <AdminPage />}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  useEffect(() => {
    injectGlobalStyles();
  }, []);

  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
