"use client";

import { createContext, useContext, useState } from "react";

import {
  registerUser,
  loginUser,
  getCurrentUser,
} from "@/services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  // Login
  const login = async (credentials) => {
    const response = await loginUser(credentials);

    const receivedToken = response.token;
    const receivedUser = response.data;

    localStorage.setItem("token", receivedToken);

    setToken(receivedToken);
    setUser(receivedUser);

    return receivedUser;
  };

  // Register
  const register = async (userData) => {
    return await registerUser(userData);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        setUser,
        setToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
