import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Передача Cookies
  timeout: 10000,
});

// Інтерцептор відповідей для автоматичного оновлення Access Token
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const detail = error.response?.data?.detail;

    // Спроба оновити access token при отриманні 401 з деталлю "Access token expired"
    if (
      error.response?.status === 401 &&
      detail === 'Access token expired' &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        await apiClient.post('/auth/refresh');
        return apiClient(originalRequest); // Повторюємо початковий запит
      } catch (refreshError: any) {
        // Якщо refresh токен також застарів або виникла помилка
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    // Якщо Refresh token застарів чи виникла інша 401
    if (
      error.response?.status === 401 &&
      (detail === 'Refresh token expired' || !originalRequest._retry)
    ) {
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);