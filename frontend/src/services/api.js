
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cybernex_access_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let refreshing = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const url = original?.url || '';

    const isAuthCall =
      url.includes('/api/auth/login') ||
      url.includes('/api/auth/refresh') ||
      url.includes('/api/auth/register') ||
      url.includes('/api/auth/forgot-password') ||
      url.includes('/api/auth/reset-password');

    if (
      error.response?.status === 401 &&
      !original?._retry &&
      !isAuthCall
    ) {
      original._retry = true;

      try {
        refreshing ||= api.post('/api/auth/refresh');

        const response = await refreshing;
        const token = response.data?.access_token;

        refreshing = null;

        if (token) {
          localStorage.setItem('cybernex_access_token', token);
          original.headers.Authorization = `Bearer ${token}`;
          return api(original);
        }
      } catch {
        refreshing = null;
        localStorage.removeItem('cybernex_access_token');
        window.dispatchEvent(new Event('cybernex:session-expired'));
      }
    }

    return Promise.reject(error);
  }
);

export function getErrorMessage(error) {
  const detail = error.response?.data?.detail;

  if (Array.isArray(detail)) {
    return detail.map((item) => item.msg).join(', ');
  }

  if (typeof detail === 'string') {
    return detail;
  }

  return (
    error.response?.data?.message ||
    error.message ||
    'Something went wrong. Please try again.'
  );
}

export default api;
