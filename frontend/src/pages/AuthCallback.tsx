import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { apiClient } from '../api/client';

export const AuthCallback: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    // Отримуємо профіль користувача (cookies відправляються автоматично)
    apiClient.get('/auth/me')
      .then((res) => {
        login(res.data.email, '', res.data);
        navigate('/profile');
      })
      .catch((err) => {
        console.error('Auth error:', err);
        navigate('/login');
      });
  }, [navigate, login]);

  return (
    <div className="flex justify-center items-center min-h-[60vh] text-white">
      <div className="w-8 h-8 border-2 border-magma-500 border-t-transparent rounded-full animate-spin" />
      <span className="ml-3 font-mono text-sm">Авторизація...</span>
    </div>
  );
};