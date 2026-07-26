import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleAuthButton } from '../components/auth/GoogleAuthButton';
import { LogIn, AlertCircle } from 'lucide-react';
import { userApi } from '../api/user_api';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const user = await userApi.login({ email, password });
      login(user.email, '', user);
      navigate('/profile');
    } catch (err: any) {
      setError(err.message || 'Виникла помилка під час входу');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 sm:py-20">
      <div className="bg-obsidian-850 p-6 sm:p-8 rounded-2xl border border-obsidian-750 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-magma-500/10 text-magma-amber border border-magma-500/20 mb-1">
            <LogIn className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">Вхід до акаунту</h1>
          <p className="text-xs text-gray-400">Введіть свої дані для входу в особистий кабінет</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="example@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Пароль"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button size="lg" className="w-full font-bold" disabled={loading}>
            {loading ? 'Вхід...' : 'Увійти'}
          </Button>
        </form>

        <GoogleAuthButton label="Увійти через Google" />

        <p className="text-xs text-center text-gray-400 pt-2 border-t border-obsidian-800">
          Ще не маєте акаунту?{' '}
          <Link to="/register" className="text-magma-amber font-semibold hover:underline">
            Зареєструватися
          </Link>
        </p>
      </div>
    </div>
  );
};