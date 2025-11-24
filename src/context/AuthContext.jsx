import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const r = await api.get("/me");
          setUser(r.data);
        } catch {
          localStorage.removeItem("token");
        }
      }
    };
    load();
  }, []);

  const login = async (email, password) => {
    const r = await api.post("/login", { email, password });
    localStorage.setItem("token", r.data.access_token);
    setUser(r.data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const refreshUser = async () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const r = await api.get("/me");
        setUser(r.data);
      } catch {
        localStorage.removeItem("token");
        setUser(null);
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}