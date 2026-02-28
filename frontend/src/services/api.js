import axios from 'axios';
import { API_URL } from '../utils/constants.js';
import toast from 'react-hot-toast';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.error || error.message || 'Something went wrong';
    
    // Don't show toast for network errors or 401 on initial auth check
    const isNetworkError = !error.response;
    const isAuthCheck = error.config?.url?.includes('/auth/me');
    
    if (error.response?.status === 401) {
      // Only redirect if not already on login/register page
      if (!window.location.pathname.includes('/login') && 
          !window.location.pathname.includes('/register')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    
    // Only show toast for non-network errors and non-auth-check errors
    if (!isNetworkError && !isAuthCheck) {
      toast.error(message);
    }
    
    return Promise.reject(error);
  }
);

export default api;

