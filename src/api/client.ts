import axios, { type InternalAxiosRequestConfig } from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = 'https://hms-server-mu.vercel.app';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
client.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('accessToken');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
client.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token available');

        const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refreshToken,
        });

        const tokenData = data.data;
        localStorage.setItem('accessToken', tokenData.accessToken);
        
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${tokenData.accessToken}`;
        }
        
        return client(originalRequest);
      } catch (refreshError) {
        // Refresh failed, clear storage and logout
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        
        // Only redirect if not already on login page
        if (!window.location.pathname.includes('/login')) {
          window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
          toast.error('Session expired. Please login again.');
        }
        
        return Promise.reject(refreshError);
      }
    }

    // Global Error Handling
    const message = error.response?.data?.message || 'An unexpected error occurred';
    const status = error.response?.status;

    switch (status) {
      case 400:
        toast.error(`Validation Error: ${message}`);
        break;
      case 401:
        // Handle 401 is already mostly handled by the refresh logic above
        // but if refresh fails, it will reach here
        if (!originalRequest._retry) {
           toast.error('Authentication required. Please login.');
        }
        break;
      case 404:
        toast.error('Resource not found');
        break;
      case 409:
        toast.error('Conflict: This room may have just been booked. Please try again.');
        break;
      case 500:
        toast.error('Server error. Please try again later.');
        break;
      default:
        if (status !== 401) {
          toast.error(message);
        }
    }

    return Promise.reject(error);
  }
);

export default client;
