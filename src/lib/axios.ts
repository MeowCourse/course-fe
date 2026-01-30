import axios from 'axios';

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true, // Enable sending cookies with requests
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

// Helper function to check if token is expired
const isTokenExpired = (token: string): boolean => {
  const expiry = getTokenExpiry(token);
  if (!expiry) return false;
  return Date.now() >= expiry; // Check if already expired
};

// Flag to prevent refresh token loop
let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

const onRefreshed = (token: string) => {
  failedQueue.forEach(({ resolve }) => resolve(token));
  failedQueue = [];
  refreshSubscribers.forEach((callback) => callback(token));
  refreshSubscribers = [];
};

const onRefreshFailed = (error: any) => {
  failedQueue.forEach(({ reject }) => reject(error));
  failedQueue = [];
};

const addRefreshSubscriber = (callback: (token: string) => void) => {
  refreshSubscribers.push(callback);
};

// ========================================
// TOKEN REFRESH FLOW
// ========================================
// 1. User signs in
//    - Backend: returns accessToken + sets refreshToken in httpOnly cookie
//    - Frontend: stores only accessToken in localStorage
//
// 2. Frontend makes API call with accessToken
//    - Request interceptor adds: Authorization: Bearer <accessToken>
//
// 3. When accessToken expires (401 response)
//    - Response interceptor catches 401
//    - Calls /auth/refresh-token with withCredentials:true
//    - Browser automatically sends refreshToken cookie
//    - Backend validates cookie + returns new accessToken
//    - Frontend stores new accessToken + retries original request
// ========================================

// Async function to refresh token using httpOnly cookie
const refreshAccessToken = async (): Promise<string | null> => {
  try {
    // Call refresh endpoint without accessToken header
    // Browser will automatically include httpOnly refreshToken cookie
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh-token`,
      {},
      {
        withCredentials: true, // Enable cookie sending
      }
    );
    
    // Extract new accessToken from response
    const newToken =
      response.data?.data?.accessToken ||
      response.data?.accessToken ||
      response.data?.token ||
      response.data?.access_token;
    
    if (newToken) {
      localStorage.setItem('accessToken', newToken);
      return newToken;
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};

axiosInstance.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    
    if (token && !isTokenExpired(token)) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Response interceptor to handle 401 errors and retry
axiosInstance.interceptors.response.use(
  (res) => {
    if (res.config.responseType === 'blob' || res.config.responseType === 'arraybuffer') {
      return res;
    }
    return res.data;
  },
  async (error) => {
    const originalRequest = error.config;

    // Prevent retry for refresh endpoint itself to avoid infinite loops
    if (originalRequest?.url?.includes('/auth/refresh-token')) {
      return Promise.reject(error);
    }

    // If error is 401 and we haven't already retried this request
    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;
        try {
          const token = localStorage.getItem('accessToken');
          if (!token) {
            throw new Error('No access token found');
          }
          
          const newToken = await refreshAccessToken();
          if (newToken) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            onRefreshed(newToken);
            // Retry with new token
            return axiosInstance(originalRequest);
          } else {
            // Token refresh failed - clear storage and redirect
            localStorage.removeItem('accessToken');
            if (typeof window !== 'undefined') {
              setTimeout(() => {
                window.location.href = '/login';
              }, 100);
            }
            return Promise.reject(new Error('Token refresh failed'));
          }
        } catch (refreshError) {
          onRefreshFailed(refreshError);
          localStorage.removeItem('accessToken');
          if (typeof window !== 'undefined') {
            setTimeout(() => {
              window.location.href = '/login';
            }, 100);
          }
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      } else {
        // Wait for token refresh to complete, then retry
        return new Promise((resolve, reject) => {
          const retryWithNewToken = (newToken: string) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
            } else {
              originalRequest.headers = {
                Authorization: `Bearer ${newToken}`,
              };
            }
            resolve(axiosInstance(originalRequest));
          };
          
          failedQueue.push({
            resolve: retryWithNewToken,
            reject: reject,
          });
        });
      }
    }

    // If it's a 401 and we've already retried, or other errors
    return Promise.reject(error);
  }
);

