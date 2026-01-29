import axios, { InternalAxiosRequestConfig } from 'axios';

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

const refreshClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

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
