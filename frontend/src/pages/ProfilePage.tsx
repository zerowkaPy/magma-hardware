import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Package, User as UserIcon, Mail, ShieldCheck } from 'lucide-react';
import { apiClient } from '../api/client';

export const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      logout();
      navigate('/login');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 text-gray-100">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-obsidian-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Особистий кабінет</h1>
          <p className="text-xs font-mono text-gray-400 mt-1">Управління профілем та замовленнями</p>
        </div>
        
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-mono font-bold transition-all"
        >
          <LogOut className="w-4 h-4" /> Вийти
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Інформація користувача */}
        <div className="md:col-span-1 space-y-4 bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-magma-500/10 text-magma-amber border border-magma-500/20 flex items-center justify-center font-bold text-lg">
              {user?.firstName?.[0] || 'U'}
            </div>
            <div>
              <h3 className="font-bold text-white text-base">{user?.firstName} {user?.lastName}</h3>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Авторизовано
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-obsidian-800 space-y-3 text-xs font-mono">
            <div>
              <span className="text-gray-500 block mb-0.5">Email:</span>
              <span className="text-gray-200 font-semibold">{user?.email}</span>
            </div>
          </div>
        </div>

        {/* Навігація по розділах */}
        <div className="md:col-span-2 space-y-4">
          <Link
            to="/profile/orders"
            className="flex items-center justify-between p-6 rounded-2xl bg-obsidian-850 border border-obsidian-750 hover:border-magma-500/50 group transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-obsidian-800 text-magma-amber group-hover:bg-magma-500/10 transition-colors">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">Мої замовлення</h3>
                <p className="text-xs text-gray-400">Перегляд історії замовлень та статусів доставки</p>
              </div>
            </div>
            <span className="text-xs font-mono text-magma-amber group-hover:translate-x-1 transition-transform">
              Переглянути →
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};