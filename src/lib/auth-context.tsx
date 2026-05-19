"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authAPI, User } from "./api";

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  googleLogin: (googleToken: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored token on mount
    const storedToken = localStorage.getItem("easye_token");
    if (storedToken) {
      setToken(storedToken);
      authAPI
        .getMe(storedToken)
        .then((user) => setUser(user))
        .catch(() => {
          localStorage.removeItem("easye_token");
          setToken(null);
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const handleAuthResponse = (response: { access_token: string; user: User }) => {
    setToken(response.access_token);
    setUser(response.user);
    localStorage.setItem("easye_token", response.access_token);
  };

  const login = async (email: string, password: string) => {
    const response = await authAPI.login(email, password);
    handleAuthResponse(response);
  };

  const register = async (email: string, password: string, name: string) => {
    const response = await authAPI.register(email, password, name);
    handleAuthResponse(response);
  };

  const googleLogin = async (googleToken: string) => {
    const response = await authAPI.googleAuth(googleToken);
    handleAuthResponse(response);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("easye_token");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, login, register, googleLogin, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
