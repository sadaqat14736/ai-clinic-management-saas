// src/services/authService.js
import { apiRequest } from "./apiService";

/**
 * Login function
 */
export async function login({ email, password }) {
  try {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (data.data?.token) {
      localStorage.setItem("token", data.data.token);
      localStorage.setItem("role", data.data.role);
    }

    return data;
  } catch (err) {
    throw err;
  }
}

/**
 * Signup function
 */
export async function signup({ name, email, password, role }) {
  try {
    const data = await apiRequest("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    return data;
  } catch (err) {
    throw err;
  }
}

/**
 * Logout function
 */
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
}