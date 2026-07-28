import React, { useState, useMemo } from 'react';
import { useCompare } from '../contexts/CompareContext';
import { formatCurrency } from '../utils/formatters';
import { AlertCircle, Trash2, CheckCircle2, XCircle, Star, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ComparePage: React.FC = () => {
  const { compareList, clearCompare, removeFromCompare } = useCompare();
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  // Хелпер для безпечного витягування ID або slug
  const getProductId = (product: any): string => {
    return String(product.id || product.slug || '');
  };

  // Перевірка на категорії
  const categories = useMemo(() => {
    return Array.from(new Set(compareList.map((p) => p.category)));
  }, [compareList]);

  const isDifferentCategory = categories.length > 1;

  // Нормалізація специфікацій: беремо specs або створюємо з highlights
  const normalizedProducts = useMemo(() => {
    return compareList.map((product) => {
      let specs = product.specs;

      // Якщо specs відсутній або порожній, намагаємося заповнити його з highlights
      if ((!specs || specs.length === 0) && Array.isArray(product.highlights)) {
        specs = product.highlights.map((h: string, idx: number) => {
          const parts = h.split(/:(.+)/); // розділити по першому двокрапці, якщо є
          if (parts.length >= 2) {
            return { name: parts[0].trim(), value: parts[1].trim() };
          }
          return { name: `Особливість ${idx + 1}`, value: h };
        });
      }

      return {
        ...product,
        normalizedSpecs: specs || [],
      };
    });
  }, [compareList]);

  // Унікальні назви специфікацій
  const allSpecNames = useMemo(() => {
    const names = new Set<string>();
    normalizedProducts.forEach((product) => {
      product.normalizedSpecs.forEach((spec: any) => {
        const specName = spec.name || spec.key || spec.label;
        if (specName) names.add(specName);
      });
    });
    return Array.from(names);
  }, [normalizedProducts]);

  // Фільтрація специфікацій за відмінностями
  const filteredSpecNames = useMemo(() => {
    if (!onlyDifferences) return allSpecNames;

    return allSpecNames.filter((specName) => {
      const values = normalizedProducts.map((product) => {
        const found = product.normalizedSpecs.find(
          (s: any) => (s.name || s.key || s.label) === specName
        );
        return found ? String(found.value || found.val || '—') : '—';
      });
      return !values.every((val) => val === values[0]);
    });
  }, [allSpecNames, normalizedProducts, onlyDifferences]);

  const handleRemove = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    e.stopPropagation(); // Запобігає кліку по батьківських елементах
    const targetId = getProductId(product);
    if (targetId) {
      removeFromCompare(targetId);
    }
  };

  if (compareList.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-gray-100">
        <div className="text-center py-16 space-y-4 bg-obsidian-850 rounded-3xl border border-obsidian-750 p-8 max-w-xl mx-auto">
          <div className="w-16 h-16 bg-obsidian-800 rounded-2xl flex items-center justify-center mx-auto text-gray-500 mb-4">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">Список порівняння порожній</h2>
          <p className="text-gray-400 text-sm">
            Додайте щонайменше два товари з каталогу, щоб порівняти їхні характеристики та ціни.
          </p>
          <div className="pt-4">
            <Link
              to="/catalog"
              className="inline-block px-6 py-3 rounded-xl bg-magma-gradient font-bold text-white shadow-md hover:shadow-magma-sm transition-all text-sm"
            >
              Перейти до каталогу
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-gray-100">
      {/* Шапка */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Порівняння товарів
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Обрано товарів: <span className="text-magma-amber font-mono font-bold">{compareList.length}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setOnlyDifferences(!onlyDifferences)}
            className={`flex items-center gap-2 text-xs font-medium px-4 py-2.5 rounded-xl border transition-all ${
              onlyDifferences
                ? 'bg-magma-amber/10 border-magma-amber text-magma-amber'
                : 'bg-obsidian-850 border-obsidian-750 text-gray-300 hover:text-white'
            }`}
          >
            {onlyDifferences ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {onlyDifferences ? 'Показано лише відмінності' : 'Тільки відмінності'}
          </button>

          <button
            onClick={clearCompare}
            className="text-xs text-red-400 hover:text-red-300 font-mono px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 hover:border-red-500/40 transition-colors"
          >
            Очистити все
          </button>
        </div>
      </div>

      {isDifferentCategory && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">
            Ви порівнюєте товари з різних категорій ({categories.join(', ')}).
          </span>
        </div>
      )}

      {/* Таблиця */}
      <div className="relative overflow-x-auto rounded-2xl border border-obsidian-750 bg-obsidian-850">
        <div className="min-w-[700px]">
          {/* Картки товарів (Sticky Top) */}
          <div className="sticky top-0 z-20 bg-obsidian-900 border-b border-obsidian-750 shadow-md">
            <div
              className="grid divide-x divide-obsidian-750"
              style={{
                gridTemplateColumns: `220px repeat(${compareList.length}, minmax(220px, 1fr))`,
              }}
            >
              <div className="p-4 flex items-end font-mono text-xs uppercase text-gray-400 tracking-wider font-semibold">
                Параметри
              </div>

              {normalizedProducts.map((product) => (
                <div key={getProductId(product)} className="p-5 relative flex flex-col justify-between bg-obsidian-900">
                  <button
                    type="button"
                    onClick={(e) => handleRemove(e, product)}
                    className="absolute top-3 right-3 p-1.5 text-gray-400 hover:text-red-400 rounded-lg bg-obsidian-800 hover:bg-obsidian-750 border border-obsidian-700 transition-colors z-30 cursor-pointer"
                    title="Видалити з порівняння"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="space-y-3">
                    <div className="w-28 h-28 mx-auto bg-obsidian-950 rounded-xl p-2 border border-obsidian-800 flex items-center justify-center">
                      <img
                        src={product.images?.[0] || ''}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase bg-obsidian-800 border border-obsidian-700 px-2 py-0.5 rounded-full text-magma-amber">
                        {product.brand}
                      </span>
                      <Link
                        to={`/product/${product.slug}`}
                        className="block text-sm font-bold text-white mt-1 hover:text-magma-amber transition-colors line-clamp-2"
                        title={product.name}
                      >
                        {product.name}
                      </Link>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-obsidian-800">
                    <div className="text-lg font-mono text-magma-amber font-bold">
                      {formatCurrency(product.price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Базові блоки */}
          <div className="divide-y divide-obsidian-750 border-b border-obsidian-750 bg-obsidian-850/50">
            <div
              className="grid divide-x divide-obsidian-750 hover:bg-obsidian-800/30"
              style={{ gridTemplateColumns: `220px repeat(${compareList.length}, minmax(220px, 1fr))` }}
            >
              <div className="p-4 text-xs font-mono text-gray-400 font-semibold self-center">Наявність</div>
              {normalizedProducts.map((product) => (
                <div key={getProductId(product)} className="p-4 text-sm self-center">
                  {product.inStock ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                      <CheckCircle2 className="w-4 h-4" /> В наявності ({product.stockQuantity})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-red-400 font-medium">
                      <XCircle className="w-4 h-4" /> Немає в наявності
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Специфікації (Specs) */}
          {filteredSpecNames.length > 0 ? (
            <div className="divide-y divide-obsidian-750">
              <div className="p-3 bg-obsidian-900/60 font-mono text-xs uppercase text-magma-amber font-bold tracking-wider">
                Технічні характеристики
              </div>

              {filteredSpecNames.map((specName, index) => {
                const values = normalizedProducts.map((product) => {
                  const spec = product.normalizedSpecs.find(
                    (s: any) => (s.name || s.key || s.label) === specName
                  );
                  return spec ? String(spec.value || spec.val || '—') : '—';
                });

                const isDifferent = !values.every((val) => val === values[0]);

                return (
                  <div
                    key={index}
                    className={`grid divide-x divide-obsidian-750 transition-colors ${
                      isDifferent ? 'bg-magma-amber/[0.02] hover:bg-magma-amber/[0.05]' : 'hover:bg-obsidian-800/30'
                    }`}
                    style={{
                      gridTemplateColumns: `220px repeat(${compareList.length}, minmax(220px, 1fr))`,
                    }}
                  >
                    <div className="p-4 text-xs font-mono text-gray-400 font-medium flex items-center gap-2">
                      {specName}
                      {isDifferent && compareList.length > 1 && (
                        <span className="w-1.5 h-1.5 rounded-full bg-magma-amber" title="Відрізняється" />
                      )}
                    </div>

                    {values.map((value, idx) => (
                      <div
                        key={idx}
                        className={`p-4 text-sm self-center font-medium ${
                          isDifferent && compareList.length > 1 ? 'text-white' : 'text-gray-300'
                        }`}
                      >
                        {value}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 text-center text-gray-400 text-sm">
              Характеристики відсутні або однакові
            </div>
          )}
        </div>
      </div>
    </div>
  );
};