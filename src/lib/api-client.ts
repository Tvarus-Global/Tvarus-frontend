import axios from "axios";

// ============================================
// Axios Instance - Centralized API Client
// ============================================

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor — attach auth token
apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const authStorage =
        sessionStorage.getItem("tvarus-auth-storage") ||
        localStorage.getItem("tvarus-auth-storage");
      if (authStorage) {
        try {
          const parsed = JSON.parse(authStorage);
          const token = parsed?.state?.user?.token;
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        } catch {
          // Silent fail
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // Handle unauthorized — clear auth state
          if (typeof window !== "undefined") {
            localStorage.removeItem("tvarus-auth-storage");
            sessionStorage.removeItem("tvarus-auth-storage");
            window.location.replace("/login");
          }
          break;
        case 403:
          console.error("Forbidden: You do not have access to this resource.");
          break;
        case 500:
          console.error("Server error. Please try again later.");
          break;
        default:
          break;
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
