// hooks/useAuth.js

import { useState, useEffect } from "react";
import authService from "../services/authService";

const useAuth = () => {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const currentRole = authService.getRole();
    setRole(currentRole);
  }, []);

  const login = async (email, password) => {
    const user = await authService.login(email, password);
    if (user) {
      setRole(user.role);
      return user;
    }
    return null;
  };

  const logout = () => {
    authService.logout();
    setRole(null);
  };

  return {
    role,
    login,
    logout,
    isAuthenticated: !!role,
  };
};

export default useAuth;