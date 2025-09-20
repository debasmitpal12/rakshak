import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const login = (email) => {
    setUser({ email });
    navigate("/dashboard");
  };

  const signup = (email) => {
    setUser({ email });
    navigate("/dashboard");
  };

  const logout = () => {
    setUser(null);
    navigate("/"); // ✅ redirect to homepage
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
