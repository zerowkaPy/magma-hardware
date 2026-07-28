import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Передача Cookies на бекенд
  timeout: 10000,
});

// Інтерцептор відповідей для автоматичного оновлення Access Token
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const detail = error.response?.data?.detail;

    // Автоматичний refresh ТІЛЬКИ якщо токен дійсно застарів на захищеному ендпоінті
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
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);