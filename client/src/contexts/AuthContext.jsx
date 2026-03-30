import { createContext, useContext, useMemo, useState } from "react";
import { apiRequest } from "../api/apiClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("sdlc-token") || "");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("sdlc-user") || "null")
  );
  const [authLoading, setAuthLoading] = useState(false);

  const authenticate = async (path, payload) => {
    setAuthLoading(true);
    try {
      const data = await apiRequest({
        path,
        method: "POST",
        body: payload
      });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("sdlc-token", data.token);
      localStorage.setItem("sdlc-user", JSON.stringify(data.user));
      return data;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("sdlc-token");
    localStorage.removeItem("sdlc-user");
  };

  const value = useMemo(
    () => ({
      token,
      user,
      authLoading,
      isAuthenticated: Boolean(token),
      login: (payload) => authenticate("/auth/login", payload),
      register: (payload) => authenticate("/auth/register", payload),
      logout
    }),
    [token, user, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
