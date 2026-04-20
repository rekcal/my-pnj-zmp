import axios from "axios";

// ============================================================
// Axios Instance — configured for MyPNJ API
// ============================================================

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.pnj.com.vn/mypnj/v1";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "X-App-Version": "1.0.0",
    "X-Platform": "zalo-miniapp",
  },
});

// ============================================================
// Request Interceptor — attach auth token
// ============================================================

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("mypnj_access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ============================================================
// Response Interceptor — handle errors globally
// ============================================================

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // 401 → try refresh token once
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem("mypnj_refresh_token");

      if (refreshToken) {
        try {
          const res = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken });
          const { accessToken } = res.data.data;
          localStorage.setItem("mypnj_access_token", accessToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return axiosInstance(originalRequest);
        } catch {
          // Refresh failed → clean up and redirect to login
          localStorage.removeItem("mypnj_access_token");
          localStorage.removeItem("mypnj_refresh_token");
          window.dispatchEvent(new CustomEvent("mypnj:auth:logout"));
        }
      }
    }

    // 403 → account blocked
    if (error.response?.status === 403) {
      window.dispatchEvent(new CustomEvent("mypnj:auth:blocked"));
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
