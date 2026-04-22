// Format price
export const formatPrice = (price) => `$${Number(price).toLocaleString()}`;

// Format date
export const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
  });
};

// Truncate text
export const truncate = (str, n = 80) =>
  str && str.length > n ? str.slice(0, n) + "…" : str;

// Validate email
export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Validate password
export const isValidPassword = (password) => password && password.length >= 6;

// Capitalize
export const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

// Generate random ID
export const genId = () => Date.now() + Math.floor(Math.random() * 1000);
