import React, { useEffect, useState } from 'react';
import { useSearchParams } from "react-router-dom";
import { ProductCard } from '../components/product/ProductCard';
import { Product } from '../types';
import { getProducts, searchProducts} from '../api/product';

export const CatalogPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();

  const search = searchParams.get("search") || "";

  useEffect(() => {
  async function loadProducts() {
    try {
      const data = search
        ? await searchProducts(search)
        : await getProducts();

      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  loadProducts();
}, [search]);
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-white mb-8">
        Каталог товарів
      </h1>

      <div className="text-xs font-mono text-gray-400 mb-6">
        Знайдено товарів:{' '}
        <span className="text-white font-bold">
          {products.length}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
};