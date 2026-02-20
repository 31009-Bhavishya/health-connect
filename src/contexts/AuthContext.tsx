import React, { createContext, useContext, useState, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

export type UserRole = "admin" | "doctor" | "patient" | "pharmacist";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => void;
  register: (name: string, email: string, password: string, role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const ROLE_DASHBOARDS: Record<UserRole, string> = {
  admin: "/admin",
  doctor: "/doctor",
  patient: "/patient",
  pharmacist: "/pharmacist",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  const login = (email: string, _password: string, role: UserRole) => {
    const mockUser: User = {
      id: "1",
      name: role.charAt(0).toUpperCase() + role.slice(1) + " User",
      email,
      role,
    };
    setUser(mockUser);
    navigate(ROLE_DASHBOARDS[role]);
  };

  const register = (name: string, email: string, _password: string, role: UserRole) => {
    const mockUser: User = { id: "1", name, email, role };
    setUser(mockUser);
    navigate(ROLE_DASHBOARDS[role]);
  };

  const logout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
