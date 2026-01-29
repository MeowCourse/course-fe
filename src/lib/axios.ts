import axios, { InternalAxiosRequestConfig } from 'axios';

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

const refreshClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

// Helper function to decode JWT and get expiry time
const getTokenExpiry = (token: string): number | null => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
};

// Helper function to check if token is expired or about to expire (within 5 minutes)
const isTokenExpiredOrExpiring = (token: string): boolean => {
  const expiry = getTokenExpiry(token);
  if (!expiry) return false;
  return Date.now() >= expiry - 5 * 60 * 1000; // Refresh if expires within 5 minutes
};

// Flag to prevent refresh token loop
let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

const onRefreshed = (token: string) => {
  refreshSubscribers.forEach((callback) => callback(token));
  refreshSubscribers = [];
};

const addRefreshSubscriber = (callback: (token: string) => void) => {
  refreshSubscribers.push(callback);
};

axiosInstance.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  if (typeof window === 'undefined') return config;

  let token = localStorage.getItem('accessToken');

  if (token && isTokenExpiredOrExpiring(token)) {
    if (!isRefreshing) {
      isRefreshing = true;
      try {
        const response = await refreshClient.post(
          '/auth/refresh-token',
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const newToken = response.data.data.accessToken;
        localStorage.setItem('accessToken', newToken);
        token = newToken;
        onRefreshed(newToken);
      } catch (error) {
        localStorage.removeItem('accessToken');
        window.location.href = '/login';
        return Promise.reject(error);
      } finally {
        isRefreshing = false;
      }
    } else {
      return new Promise((resolve) => {
        addRefreshSubscriber((newToken: string) => {
          config.headers = config.headers || {};
          config.headers.Authorization = `Bearer ${newToken}`;
          resolve(config);
        });
      });
    }
  }

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
