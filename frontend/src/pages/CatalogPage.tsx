import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/product/ProductCard';
import { FilterSidebar } from '../components/catalog/FilterSidebar';
import { Product } from '../types';
import { getProducts } from '../api/product';
import { PackageX } from 'lucide-react';

export const CatalogPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();

  // Локальний стан фільтрів для бічної панелі
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [priceMin, setPriceMin] = useState(searchParams.get('price_min') || '');
  const [priceMax, setPriceMax] = useState(searchParams.get('price_max') || '');

  // Синхронізація з URL при завантаженні/зміні URL
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setCategory(searchParams.get('category') || '');
    setPriceMin(searchParams.get('price_min') || '');
    setPriceMax(searchParams.get('price_max') || '');
  }, [searchParams]);

  // Завантаження товарів з бекенду
  const fetchFilteredProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts({
        search: searchParams.get('search') || undefined,
        category: searchParams.get('category') || undefined,
        price_min: searchParams.get('price_min') ? Number(searchParams.get('price_min')) : undefined,
        price_max: searchParams.get('price_max') ? Number(searchParams.get('price_max')) : undefined,
      });
      setProducts(data);
    } catch (err) {
      console.error('Помилка завантаження товарів:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilteredProducts();
  }, [searchParams]);

  // При натисканні "Застосувати" оновлюємо URL
  const handleApplyFilters = () => {
    const params: Record<string, string> = {};
    if (search.trim()) params.search = search.trim();
    if (category) params.category = category;
    if (priceMin) params.price_min = priceMin;
    if (priceMax) params.price_max = priceMax;

    setSearchParams(params);
  };

  // Скидання всіх фільтрів
  const handleResetFilters = () => {
    setSearch('');
    setCategory('');
    setPriceMin('');
    setPriceMax('');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Каталог товарів</h1>
          <p className="text-xs font-mono text-gray-400 mt-1">
            Знайдено товарів: <span className="text-magma-amber font-bold">{products.length}</span>
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Блок фільтрів зліва */}
        <div className="w-full lg:w-64 shrink-0">
          <FilterSidebar
            category={category}
            setCategory={setCategory}
            priceMin={priceMin}
            setPriceMin={setPriceMin}
            priceMax={priceMax}
            setPriceMax={setPriceMax}
            search={search}
            setSearch={setSearch}
            onApply={handleApplyFilters}
            onReset={handleResetFilters}
          />
        </div>

        {/* Cітка товарів */}
        <div className="flex-1">
          {loading ? (
            <div className="flex justify-center items-center min-h-[40vh] text-gray-400 font-mono">
              Завантаження товарів...
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[40vh] text-center p-8 bg-obsidian-850 border border-obsidian-750 rounded-2xl">
              <PackageX className="w-12 h-12 text-gray-500 mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">Нічого не знайдено</h3>
              <p className="text-xs text-gray-400 max-w-sm mb-4">
                За вашим запитом не знайдено жодного товару. Спробуйте змінити параметри фільтрів.
              </p>
              <button
                onClick={handleResetFilters}
                className="text-xs font-bold text-magma-amber hover:underline"
              >
                Скинути всі фільтри
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};