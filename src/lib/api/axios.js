import axios from "axios";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Attach a bearer token when one exists (browser only — localStorage does not exist on the server).
axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = window.localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Legacy behaviour kept on purpose: the UI reads `data.success` / `data.message` from the
// error body instead of using a rejected promise. When there is no response at all
// (network error / timeout) return a synthetic body so callers never crash on `undefined`.
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    error.response ?? {
      data: {
        success: false,
        message: error.message || "Network error. Please check your connection and try again.",
      },
    }
);

export default axiosInstance;
