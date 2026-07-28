import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { userApi, UserProfile } from '../../api/user_api';
import { ShieldAlert } from 'lucide-react';

export const AdminRoute: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const checkRole = async () => {
      try {
        const userData = await userApi.getMe();
        setUser(userData);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkRole();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-white font-mono text-sm">
        Перевірка прав доступу...
      </div>
    );
  }

  // Якщо не увійшов або роль не admin
  if (!user || user.role_type !== 'admin') {
    return (
      <div className="max-w-md mx-auto my-20 px-4">
        <div className="bg-obsidian-850 p-8 rounded-2xl border border-red-500/30 text-center space-y-4 shadow-xl">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-white">Доступ заборонено</h2>
          <p className="text-xs text-gray-400">
            Цей розділ призначений виключно для адміністраторів системи.
          </p>
        </div>
      </div>
    );
  }

  return <Outlet />;
};