import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Attach the stored JWT to every outgoing request, if present
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('exhibit_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the backend ever responds 401, the token is invalid/expired —
// clear it so the app doesn't keep retrying with dead credentials.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('exhibit_token');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
