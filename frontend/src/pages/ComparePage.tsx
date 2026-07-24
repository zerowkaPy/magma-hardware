import React from 'react';
import { useCompare } from '../contexts/CompareContext';
import { formatCurrency } from '../utils/formatters';

export const ComparePage: React.FC = () => {
  const { compareList, clearCompare } = useCompare();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-100">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-white">Сравнение товаров</h1>
        {compareList.length > 0 && (
          <button onClick={clearCompare} className="text-xs text-magma-amber hover:underline font-mono">
            Очистить список
          </button>
        )}
      </div>

      {compareList.length === 0 ? (
        <p className="text-gray-400">Нет товаров для сравнения</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {compareList.map((p) => (
            <div key={p.id} className="bg-obsidian-850 p-4 rounded-xl border border-obsidian-750">
              <img src={p.images[0]} alt="" className="w-full h-32 object-contain mb-2" />
              <h4 className="text-xs font-bold text-white line-clamp-2">{p.name}</h4>
              <p className="text-sm font-mono text-magma-amber font-bold mt-2">
                {formatCurrency(p.price)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};