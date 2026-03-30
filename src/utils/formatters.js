// src/utils/formatters.js

/**
 * Format a YYYY-MM-DD date string to a long readable date.
 * e.g. "2026-04-12" → "Sunday, April 12, 2026"
 */
export const formatDate = (dateStr) => {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-NG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

/**
 * Format a YYYY-MM-DD date string to a short display date.
 * e.g. "2026-04-12" → "Apr 12"
 */
export const formatShortDate = (dateStr) => {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-NG", { month: "short", day: "numeric" });
};

/**
 * Format a price in Naira.
 * e.g. 5000 → "₦5,000" | 0 → "Free"
 */
export const formatPrice = (n) =>
  n === 0 ? "Free" : `₦${Number(n).toLocaleString()}`;

/**
 * Return the CSS badge class for a given event category.
 */
export const getCategoryBadge = (cat) => {
  const map = {
    Music: "badge-music",
    Technology: "badge-technology",
    Food: "badge-food",
    Art: "badge-art",
    Wellness: "badge-wellness",
    Business: "badge-business",
  };
  return map[cat] || "badge-default";
};
