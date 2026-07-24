import React from 'react';
import { FilterState, ProductCategory } from '../../types';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { Search, RotateCcw } from 'lucide-react';
import { getCategoryName } from '../../utils/formatters';

interface ProductFiltersProps {
  filters: FilterState;
  onChange: (newFilters: Partial<FilterState>) => void;
  onReset: () => void;
  brandsList: string[];
}

const CATEGORIES: ProductCategory[] = [
  'gpu',
  'cpu',
  'motherboard',
  'ram',
  'storage',
  'cooling',
  'power',
  'case',
  'prebuilt',
  'peripherals',
];

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onChange,
  onReset,
  brandsList,
}) => {
  const handleBrandToggle = (brand: string) => {
    const exists = filters.brands.includes(brand);
    const updated = exists
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onChange({ brands: updated });
  };

  return (
    <div className="p-5 rounded-2xl bg-obsidian-850/90 border border-obsidian-750 space-y-6 text-gray-200">
      <div className="flex items-center justify-between pb-3 border-b border-obsidian-750">
        <h3 className="font-sans text-base font-bold text-white uppercase tracking-wider">
          Фильтры
        </h3>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs text-magma-amber hover:underline font-mono"
        >
          <RotateCcw className="w-3 h-3" /> Сброс
        </button>
      </div>

      {/* Поиск */}
      <div>
        <Input
          placeholder="Поиск комплектующих..."
          value={filters.searchQuery}
          onChange={(e) => onChange({ searchQuery: e.target.value })}
          leftIcon={<Search className="w-4 h-4" />}
        />
      </div>

      {/* Категории */}
      <div>
        <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-2.5">
          Категория
        </h4>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          <button
            onClick={() => onChange({ category: '' })}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filters.category === ''
                ? 'bg-magma-600 text-white font-bold'
                : 'text-gray-300 hover:bg-obsidian-750'
            }`}
          >
            Все категории
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onChange({ category: cat })}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filters.category === cat
                  ? 'bg-magma-600 text-white font-bold'
                  : 'text-gray-300 hover:bg-obsidian-750'
              }`}
            >
              {getCategoryName(cat)}
            </button>
          ))}
        </div>
      </div>

      {/* Бренд */}
      <div>
        <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-2.5">
          Бренды
        </h4>
        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
          {brandsList.map((b) => (
            <label
              key={b}
              className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer hover:text-white"
            >
              <input
                type="checkbox"
                checked={filters.brands.includes(b)}
                onChange={() => handleBrandToggle(b)}
                className="rounded border-obsidian-600 bg-obsidian-900 text-magma-600 focus:ring-magma-600"
              />
              <span>{b}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Цена */}
      <div>
        <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-2.5">
          Диапазон цен (₽)
        </h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={filters.priceRange[0]}
            onChange={(e) =>
              onChange({ priceRange: [Number(e.target.value), filters.priceRange[1]] })
            }
            className="w-full bg-obsidian-900 border border-obsidian-750 rounded-lg px-2.5 py-1.5 text-xs text-white"
            placeholder="От"
          />
          <span className="text-gray-500">-</span>
          <input
            type="number"
            value={filters.priceRange[1]}
            onChange={(e) =>
              onChange({ priceRange: [filters.priceRange[0], Number(e.target.value)] })
            }
            className="w-full bg-obsidian-900 border border-obsidian-750 rounded-lg px-2.5 py-1.5 text-xs text-white"
            placeholder="До"
          />
        </div>
      </div>

      {/* Наличие */}
      <div className="pt-2">
        <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer hover:text-white">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ inStockOnly: e.target.checked })}
            className="rounded border-obsidian-600 bg-obsidian-900 text-magma-600 focus:ring-magma-600"
          />
          <span>Только в наличии</span>
        </label>
      </div>
    </div>
  );
};