import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { userApi } from '../api/user_api'; // Додано імпорт апі користувача

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean; // Додано стан завантаження
  login: (email: string, token: string, user: User) => void;
  logout: () => void;
  updateProfile: (updated: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('magma_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('magma_access_token');
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Перевірка авторизації через cookies при монтуванні компонента (працює для Google OAuth)
  useEffect(() => {
    async function checkAuthStatus() {
      try {
        // Запит на GET /auth/me
        const currentUser = await userApi.getMe(); 
        if (currentUser) {
          setUser(currentUser);
        }
      } catch (error) {
        // Якщо куки відсутні або застаріли, очищаємо стан
        setUser(null);
        setToken(null);
        localStorage.removeItem('magma_user');
        localStorage.removeItem('magma_access_token');
      } finally {
        setIsLoading(false);
      }
    }

    checkAuthStatus();
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('magma_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('magma_user');
    }
  }, [user]);

  const login = (email: string, accessToken: string, userData: User) => {
    setToken(accessToken);
    setUser(userData);
    if (accessToken) {
      localStorage.setItem('magma_access_token', accessToken);
    }
  };

  const logout = async () => {
    try {
      await userApi.logout(); // Викликаємо /auth/logout для видалення cookies на бекенді
    } catch (e) {
      console.error('Logout error', e);
    } finally {
      setToken(null);
      setUser(null);
      localStorage.removeItem('magma_access_token');
      localStorage.removeItem('magma_refresh_token');
      localStorage.removeItem('magma_user');
    }
  };

  const updateProfile = (updated: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updated });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};