import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../api/axios.js";

const AuthContext = createContext(null);
const TOKEN_KEY = "auth_token";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || "");
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));

  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoadingUser(false);
      localStorage.removeItem(TOKEN_KEY);
      return;
    }

    localStorage.setItem(TOKEN_KEY, token);
    let cancelled = false;

    async function fetchMe() {
      setLoadingUser(true);
      try {
        const { data } = await api.get("/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!cancelled && data?.success) {
          setUser(data.data);
        }
      } catch {
        if (!cancelled) {
          setToken("");
          setUser(null);
          localStorage.removeItem(TOKEN_KEY);
        }
      } finally {
        if (!cancelled) setLoadingUser(false);
      }
    }

    fetchMe();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      loadingUser,
      setAuth(payload) {
        setToken(payload?.token || "");
        setUser(payload?.user || null);
      },
      logout() {
        setToken("");
        setUser(null);
        localStorage.removeItem(TOKEN_KEY);
      },
    }),
    [token, user, loadingUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
