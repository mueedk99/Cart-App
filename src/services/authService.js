// services/authService.js

import { generateToken, decodeToken } from "../utils/fakeJWT";

// Fake database
const users = [
  {
    email: "admin@test.com",
    password: "1234",
    role: "admin",
  },
  {
    email: "user@test.com",
    password: "1234",
    role: "user",
  },
];

const authService = {
  login: async (email, password) => {
    // debug logging
    console.log("authService.login called", email, password);

    // simulate asynchronous server call
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );

    console.log("authService found user", user);

    if (!user) return null;

    const token = generateToken(user.role);
    localStorage.setItem("token", token);

    return user;
  },

  logout: () => {
    localStorage.removeItem("token");
  },

  getCurrentUser: () => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    return decodeToken(token);
  },

  getRole: () => {
    const user = authService.getCurrentUser();
    return user ? user.role : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },
};

export default authService;