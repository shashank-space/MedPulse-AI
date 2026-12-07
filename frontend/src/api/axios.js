import axios from "axios";
import { API_CONFIG, STORAGE_KEYS } from "../utils/constants";

const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
    return Promise.reject(error);
  }
);

/**
 * Runs a backend API call when VITE_USE_MOCK_API is disabled, or executes the
 * local mock handler for seamless frontend demo operation.
 * If the backend is unreachable (network error), falls back to mock data.
 */
export async function executeWithFallback(apiCall, mockHandler) {
  if (API_CONFIG.USE_MOCK && typeof mockHandler === "function") {
    return await mockHandler();
  }

  try {
    const response = await apiCall();
    return response?.data ?? response;
  } catch (error) {
    // Only fall back when the server is unreachable (no HTTP response)
    if (!error.response && typeof mockHandler === "function") {
      return await mockHandler();
    }
    throw error;
  }
}

export default api;
