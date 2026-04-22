import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const ADMIN_EMAIL = "admin@admin.com";
const ADMIN_PASSWORD = "admin123";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const login = (email, password) => {
    const isAdmin = email === ADMIN_EMAIL && password === ADMIN_PASSWORD;
    const userData = {
      id: isAdmin ? 0 : 1,
      email,
      name: isAdmin ? "Admin" : email.split("@")[0],
      role: isAdmin ? "admin" : "user",
    };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    return userData;
  };

  const register = (name, email, password) => {
    const userData = { id: Date.now(), email, name, role: "user" };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    return userData;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const toggleFavorite = (itemId) => {
    setFavorites((prev) => {
      const updated = prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId];
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const isFavorite = (itemId) => favorites.includes(itemId);
  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, favorites, toggleFavorite, isFavorite, isAdmin }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
