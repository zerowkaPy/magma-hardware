import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleAuthButton } from '../components/auth/GoogleAuthButton';
import { UserPlus, AlertCircle } from 'lucide-react';
import { userApi } from '../api/user_api';

export const RegisterPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const user = await userApi.register({
        email,
        password,
        first_name: firstName,
        last_name: lastName,
      });

      login(user.email, '', user);
      navigate('/profile');
    } catch (err: any) {
      setError(err.message || 'Не вдалося створити акаунт');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 sm:py-20">
      <div className="bg-obsidian-850 p-6 sm:p-8 rounded-2xl border border-obsidian-750 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-magma-500/10 text-magma-amber border border-magma-500/20 mb-1">
            <UserPlus className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">Створення акаунту</h1>
          <p className="text-xs text-gray-400">Заповніть форму або використайте Google для швидкої реєстрації</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Ім'я"
              placeholder="Олександр"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <Input
              label="Прізвище"
              placeholder="Шевченко"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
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
            {loading ? 'Створення...' : 'Зареєструватися'}
          </Button>
        </form>

        <GoogleAuthButton label="Зареєструватися через Google" />

        <p className="text-xs text-center text-gray-400 pt-2 border-t border-obsidian-800">
          Вже є акаунт?{' '}
          <Link to="/login" className="text-magma-amber font-semibold hover:underline">
            Увійти
          </Link>
        </p>
      </div>
    </div>
  );
};