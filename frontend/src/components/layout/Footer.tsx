import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ShieldCheck, Truck, Headphones, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-obsidian-950 border-t border-obsidian-800 pt-16 pb-12 overflow-hidden text-gray-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Преимущества */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 mb-12 border-b border-obsidian-800">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-8 h-8 text-magma-amber shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-white uppercase">Офіційна гарантія</h4>
              <p className="text-xs text-gray-500 mt-1">До 3 років гарантії на всі товари та послуги.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="w-8 h-8 text-magma-amber shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-white uppercase">Швидка доставка</h4>
              <p className="text-xs text-gray-500 mt-1">Бронювання експрес-доставки по всій країні.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Headphones className="w-8 h-8 text-magma-amber shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-white uppercase">Підтримка 24/7</h4>
              <p className="text-xs text-gray-500 mt-1">Постійний зв'язок з нашими консультантами.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Cpu className="w-8 h-8 text-magma-amber shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-white uppercase">Бенчмаркінг</h4>
              <p className="text-xs text-gray-500 mt-1">Повний стрес-тест в усіх можливих сценаріях користування перед відправкою.</p>
            </div>
          </div>
        </div>

        {/* Ссылки */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Flame className="w-6 h-6 text-magma-orange" />
              <span className="text-xl font-extrabold tracking-wider text-white">MAGMA HARDWARE</span>
            </Link>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed mb-4">
              Магазин преміального комп'ютерного заліза
            </p>
            <span className="text-[11px] font-mono text-magma-amber">© 2026 MAGMA Inc. Всі права захищені.</span>
          </div>

          <div>
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">Каталог</h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/catalog?category=gpu" className="hover:text-magma-amber">Відеокарти</Link></li>
              <li><Link to="/catalog?category=cpu" className="hover:text-magma-amber">Процесори</Link></li>
              <li><Link to="/catalog?category=prebuilt" className="hover:text-magma-amber">Готові ПК</Link></li>
              <li><Link to="/catalog?category=motherboard" className="hover:text-magma-amber">Материнські плати</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">Покупателям</h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/wishlist" className="hover:text-magma-amber">Збережені товари</Link></li>
              <li><Link to="/compare" className="hover:text-magma-amber">Порівняння характеристик</Link></li>
              <li><Link to="/profile" className="hover:text-magma-amber">Відстежування заказів</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">Контакты</h5>
            <p className="text-xs text-gray-400 font-mono mb-2">support@magmahardware.com</p>
            <p className="text-xs text-gray-400 font-mono">8 (800) 777-99-00</p>
          </div>
        </div>
      </div>
    </footer>
  );
};