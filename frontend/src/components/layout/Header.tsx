import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  ArrowLeftRight,
  User as UserIcon,
  Search,
  Menu,
  X,
  Flame,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCompare } from '../../contexts/CompareContext';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../common/Button';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const { items, setIsCartDrawerOpen } = useCart();
  const { wishlist } = useWishlist();
  const { compareList } = useCompare();
  const { user, isAuthenticated, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-obsidian-950/85 backdrop-blur-xl border-b border-obsidian-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Бренд Лого */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-magma-gradient p-0.5 flex items-center justify-center shadow-magma-sm group-hover:shadow-magma-md transition-shadow">
              <div className="w-full h-full bg-obsidian-900 rounded-[10px] flex items-center justify-center">
                <Flame className="w-6 h-6 text-magma-orange animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-xl font-black tracking-wider text-white group-hover:text-magma-amber transition-colors">
                MAGMA
              </span>
              <span className="font-mono text-[9px] text-magma-orange tracking-widest uppercase -mt-1">
                HARDWARE
              </span>
            </div>
          </Link>

          {/* Быстрый поиск */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-md relative items-center"
          >
            <input
              type="text"
              placeholder="Пошук..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-obsidian-900 border border-obsidian-750 text-xs text-white placeholder-gray-500 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-magma-600 focus:ring-1 focus:ring-magma-600 transition-all"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
          </form>

          {/* Навигация */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <Link to="/catalog" className="text-gray-300 hover:text-magma-amber transition-colors">
              Каталог
            </Link>
            <Link
              to="/catalog?category=prebuilt"
              className="text-magma-amber font-semibold hover:text-white transition-colors flex items-center gap-1"
            >
              <Flame className="w-4 h-4" /> Готові ПК
            </Link>
          </nav>

          {/* Модуль Пользователя и Индикаторы */}
          <div className="flex items-center gap-3">
            {/* Сравнение */}
            <Link
              to="/compare"
              className="relative p-2.5 rounded-xl bg-obsidian-900 border border-obsidian-750 text-gray-300 hover:text-white hover:border-magma-600/40 transition-colors"
              title="Сравнение"
            >
              <ArrowLeftRight className="w-5 h-5" />
              {compareList.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-magma-amber text-black font-mono font-bold text-[10px] flex items-center justify-center">
                  {compareList.length}
                </span>
              )}
            </Link>

            {/* Избранное */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-xl bg-obsidian-900 border border-obsidian-750 text-gray-300 hover:text-white hover:border-magma-600/40 transition-colors"
              title="Избранное"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-magma-600 text-white font-mono font-bold text-[10px] flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Корзина Drawer Trigger */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative p-2.5 rounded-xl bg-magma-gradient text-white shadow-magma-sm hover:shadow-magma-md transition-shadow flex items-center justify-center"
              title="Корзина"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white text-magma-600 font-mono font-bold text-[10px] flex items-center justify-center border-2 border-obsidian-950">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Профиль / Вход */}
            <div className="relative">
              {isAuthenticated ? (
                <div>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl bg-obsidian-900 border border-obsidian-750 hover:border-magma-600/50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-magma-orange/20 text-magma-amber flex items-center justify-center font-bold text-xs font-mono">
                      {user?.firstName?.[0] || 'U'}
                    </div>
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 rounded-xl bg-obsidian-850 border border-obsidian-750 shadow-magma-md py-2 z-50 text-xs">
                      <div className="px-4 py-2 border-b border-obsidian-750">
                        <p className="font-bold text-white">{user?.firstName} {user?.lastName}</p>
                        <p className="text-gray-400 font-mono text-[10px] truncate">{user?.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-gray-300 hover:bg-obsidian-750 hover:text-white"
                      >
                        <UserIcon className="w-4 h-4" /> Особистий кабінет
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                        }}
                        className="w-full text-left flex items-center gap-2 px-4 py-2 text-rose-400 hover:bg-rose-500/10"
                      >
                        <LogOut className="w-4 h-4" /> Вийти з кабінету
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login">
                  <Button variant="secondary" size="sm" icon={<UserIcon className="w-4 h-4" />}>
                    Увійти
                  </Button>
                </Link>
              )}
            </div>

            {/* Кнопка мобильного меню */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-obsidian-900 border border-obsidian-750 text-gray-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};