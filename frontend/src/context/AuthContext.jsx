// src/context/AuthContext.jsx
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // initialize synchronously from localStorage to avoid render-race
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("talksphere-user");
    return raw ? JSON.parse(raw) : null;
  });

  const login = (token, userObj = null) => {
    if (token) localStorage.setItem("token", token);
    if (userObj) localStorage.setItem("talksphere-user", JSON.stringify(userObj));
    setIsLoggedIn(true);
    setUser(userObj);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("talksphere-user");
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// helpful error when used outside provider
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
