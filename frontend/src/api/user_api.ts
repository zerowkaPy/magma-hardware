import { apiClient } from './client';

export interface UserProfile {
  id: number;
  email: string;
  first_name?: string;
  last_name?: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export const userApi = {
  // Реєстрація за допомогою пошти та пароля
  register: async (data: RegisterCredentials): Promise<UserProfile> => {
    try {
      const response = await apiClient.post<UserProfile>('/auth/register', data);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 409) {
        throw new Error('Цей email вже зареєстрований.');
      }
      throw new Error(error.response?.data?.detail || 'Помилка під час реєстрації.');
    }
  },

  // Авторизація за допомогою пошти та пароля
  login: async (data: LoginCredentials): Promise<UserProfile> => {
    try {
      const response = await apiClient.post<UserProfile>('/auth/login', data);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 403) {
        if (error.response?.data?.detail?.includes('Google')) {
          throw new Error('Акаунт зареєстровано через Google. Увійдіть за допомогою Google.');
        }
        throw new Error('Помилка авторизації. Перевірте вхідні дані.');
      }
      throw new Error(error.response?.data?.detail || 'Не вдалося увійти.');
    }
  },

  // Перенаправлення на сторінку Google OAuth
  getGoogleLoginUrl: (): string => {
    const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
    return `${baseURL}/auth/google/login`;
  },

  // Оновлення токенів
  refreshToken: async (): Promise<void> => {
    await apiClient.post('/auth/refresh');
  },

  // Отримання даних поточного користувача
  getMe: async (): Promise<UserProfile> => {
    const response = await apiClient.get<UserProfile>('/auth/me');
    return response.data;
  },

  // Вихід з акаунту
  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  }
};