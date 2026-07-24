import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-gray-100">
      <h1 className="text-3xl font-extrabold text-white mb-8">Личный кабинет</h1>
      <div className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-4">
        <div>
          <span className="text-xs font-mono text-gray-400 block">Имя</span>
          <span className="text-lg font-bold text-white">{user?.firstName} {user?.lastName}</span>
        </div>
        <div>
          <span className="text-xs font-mono text-gray-400 block">Email</span>
          <span className="text-base font-mono text-magma-amber">{user?.email}</span>
        </div>
      </div>
    </div>
  );
};