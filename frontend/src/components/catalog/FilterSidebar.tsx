import React from 'react';
import { Filter, X, Search } from 'lucide-react';
import { Button } from '../common/Button';

export const CATEGORIES = [
  { id: '', name: 'Усі категорії' },
  { id: 'gpu', name: 'Відеокарти' },
  { id: 'cpu', name: 'Процесори' },
  { id: 'motherboard', name: 'Материнські плати' },
  { id: 'ram', name: 'Оперативна пам’ять' },
  { id: 'storage', name: 'Накопичувачі (SSD/HDD)' },
  { id: 'cooling', name: 'Охолодження' },
  { id: 'power', name: 'Блоки живлення' },
  { id: 'case', name: 'Корпуси' },
  { id: 'prebuilt', name: 'Готові ПК' },
  { id: 'peripherals', name: 'Периферія' },
];

interface FilterSidebarProps {
  category: string;
  setCategory: (cat: string) => void;
  priceMin: string;
  setPriceMin: (price: string) => void;
  priceMax: string;
  setPriceMax: (price: string) => void;
  search: string;
  setSearch: (search: string) => void;
  onApply: () => void;
  onReset: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  category,
  setCategory,
  priceMin,
  setPriceMin,
  priceMax,
  setPriceMax,
  search,
  setSearch,
  onApply,
  onReset,
}) => {
  return (
    <aside className="w-full lg:w-64 bg-obsidian-850 p-5 rounded-2xl border border-obsidian-750 shadow-xl space-y-6 h-fit sticky top-24">
      <div className="flex items-center justify-between border-b border-obsidian-750 pb-4">
        <div className="flex items-center gap-2 text-white font-bold">
          <Filter className="w-5 h-5 text-magma-amber" />
          <span>Фільтри</span>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-gray-400 hover:text-magma-amber transition-colors flex items-center gap-1 font-mono"
        >
          <X className="w-3.5 h-3.5" /> Скинути
        </button>
      </div>

      {/* Пошук по назві */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-gray-300">Пошук</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Назва або бренд..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-obsidian-900 border border-obsidian-750 text-xs text-white placeholder-gray-500 rounded-xl pl-9 pr-3 py-2.5 outline-none focus:border-magma-600 transition-all"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3 pointer-events-none" />
        </div>
      </div>

      {/* Категорії */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-gray-300">Категорія</label>
        <div className="space-y-1 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-center justify-between ${
                category === cat.id
                  ? 'bg-magma-gradient text-white font-bold shadow-magma-sm'
                  : 'text-gray-400 hover:bg-obsidian-800 hover:text-gray-200'
              }`}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Ціновий діапазон */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-gray-300">Ціна (₴)</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Від"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className="bg-obsidian-900 border border-obsidian-750 text-xs text-white placeholder-gray-500 rounded-xl px-3 py-2 outline-none focus:border-magma-600 font-mono transition-all"
          />
          <input
            type="number"
            placeholder="До"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className="bg-obsidian-900 border border-obsidian-750 text-xs text-white placeholder-gray-500 rounded-xl px-3 py-2 outline-none focus:border-magma-600 font-mono transition-all"
          />
        </div>
      </div>

      {/* Кнопка застосування */}
      <Button onClick={onApply} size="sm" className="w-full font-bold">
        Застосувати
      </Button>
    </aside>
  );
};