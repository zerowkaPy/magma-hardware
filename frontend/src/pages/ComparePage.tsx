import React from 'react';
import { useCompare } from '../contexts/CompareContext';
import { formatCurrency } from '../utils/formatters';
import { AlertCircle, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ComparePage: React.FC = () => {
  const { compareList, clearCompare, removeFromCompare } = useCompare();

  const isDifferentCategory =
    compareList.length === 2 && compareList[0].category !== compareList[1].category;

  const isMoreThanTwo = compareList.length > 2;

  // Отримуємо унікальний список усіх назв характеристик
  const allSpecNames = Array.from(
    new Set(
      compareList.flatMap((product) =>
        product.specs ? product.specs.map((spec) => spec.name) : []
      )
    )
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-100">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-white">Порівняння товарів</h1>
        {compareList.length > 0 && (
          <button
            onClick={clearCompare}
            className="text-xs text-magma-amber hover:underline font-mono"
          >
            Очистити список
          </button>
        )}
      </div>

      {compareList.length === 0 && (
        <div className="text-center py-16 space-y-4">
          <p className="text-gray-400">Немає товарів для порівняння</p>
          <Link
            to="/catalog"
            className="inline-block px-6 py-2.5 rounded-xl bg-magma-gradient font-bold text-white shadow-md hover:shadow-magma-sm transition-all"
          >
            Перейти до каталогу
          </Link>
        </div>
      )}

      {isMoreThanTwo && (
        <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">
            Одночасно можна порівнювати не більше ніж два товари. Будь ласка, вилучіть зайві.
          </span>
        </div>
      )}

      {isDifferentCategory && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">
            Порівняння можливе лише між товарами однієї категорії!
          </span>
        </div>
      )}

      {compareList.length > 0 && !isMoreThanTwo && !isDifferentCategory && (
        <div className="space-y-8">
          {/* Картки товарів */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {compareList.map((product) => (
              <div
                key={product.id}
                className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 relative flex flex-col justify-between"
              >
                <button
                  onClick={() => removeFromCompare(product.id)}
                  className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-400 rounded-xl bg-obsidian-900 border border-obsidian-750 transition-colors"
                  title="Видалити з порівняння"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 bg-obsidian-900 rounded-xl p-2 shrink-0 border border-obsidian-750">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase bg-obsidian-900 border border-obsidian-750 px-2.5 py-1 rounded-full text-magma-amber">
                      {product.brand}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-2">{product.name}</h3>
                    <p className="text-xl font-mono text-magma-amber font-bold mt-1">
                      {formatCurrency(product.price)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Таблиця порівняння характеристик */}
          {allSpecNames.length > 0 && (
            <div className="bg-obsidian-850 border border-obsidian-750 rounded-2xl overflow-hidden">
              <div className="p-4 bg-obsidian-900/50 border-b border-obsidian-750 font-bold text-white">
                Технічні характеристики
              </div>
              <div className="divide-y divide-obsidian-750">
                {allSpecNames.map((specName, index) => {
                  const spec1 = compareList[0]?.specs?.find((s) => s.name === specName)?.value || '—';
                  const spec2 = compareList[1]?.specs?.find((s) => s.name === specName)?.value || '—';

                  return (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-3 p-4 text-sm gap-2 hover:bg-obsidian-800/40">
                      <div className="font-mono text-gray-400 md:col-span-1">{specName}</div>
                      <div className="text-white font-medium">{spec1}</div>
                      {compareList.length === 2 && (
                        <div className="text-white font-medium">{spec2}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};