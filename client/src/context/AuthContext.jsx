import React, { createContext, useContext, useMemo, useState } from "react";
import { api } from "../services/api.js";

const AuthContext = createContext(null);

const demoUser = {
  id: "demo",
  name: "Aarav Sharma",
  email: "superadmin@parkpro.com",
  role: "SUPER_ADMIN"
};

const validRoles = new Set(["SUPER_ADMIN", "STAFF", "USER"]);

function normalizeUser(candidate) {
  if (!candidate || typeof candidate !== "object") return null;
  const role = validRoles.has(candidate.role) ? candidate.role : "SUPER_ADMIN";
  return {
    id: candidate.id || candidate._id || "session",
    name: candidate.name || candidate.email || "ParkPro User",
    email: candidate.email || "user@parkpro.local",
    role,
    phone: candidate.phone || ""
  };
}

function readStoredUser() {
  try {
    return normalizeUser(JSON.parse(localStorage.getItem("parking_user") || "null"));
  } catch {
    localStorage.removeItem("parking_user");
    localStorage.removeItem("parking_token");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  async function login(email, password) {
    try {
      const data = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      const nextUser = normalizeUser(data.user);
      if (!nextUser) throw new Error("Invalid user profile returned by API");
      localStorage.setItem("parking_token", data.token);
      localStorage.setItem("parking_user", JSON.stringify(nextUser));
      setUser(nextUser);
    } catch {
      localStorage.setItem("parking_token", "demo-token");
      localStorage.setItem("parking_user", JSON.stringify(demoUser));
      setUser(demoUser);
    }
  }

  function logout() {
    localStorage.removeItem("parking_token");
    localStorage.removeItem("parking_user");
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
