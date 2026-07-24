import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { useNavigate, Link } from 'react-router-dom';

export const RegisterPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, 'mock_jwt_token', {
      id: 'u2',
      email,
      firstName,
      lastName: '',
      role: 'CUSTOMER',
      addresses: [],
      createdAt: new Date().toISOString(),
    });
    navigate('/profile');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="bg-obsidian-850 p-8 rounded-2xl border border-obsidian-750 space-y-6">
        <h1 className="text-2xl font-bold text-white text-center">Регистрация</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Имя"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button size="lg" className="w-full">
            Создать аккаунт
          </Button>
        </form>
        <p className="text-xs text-center text-gray-400">
          Уже есть аккаунт?{' '}
          <Link to="/login" className="text-magma-amber hover:underline">
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
};