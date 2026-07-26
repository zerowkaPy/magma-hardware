import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, PlusCircle, LayoutGrid, Search, AlertCircle, Eye, Edit3, Trash2 } from 'lucide-react';
import { ProductForm } from '../components/admin/ProductForm';
import { ProductDetailModal } from '../components/admin/ProductDetailModal';
import { Product } from '../types';
import { getProducts, deleteProduct } from '../api/product';
import { formatCurrency } from '../utils/formatters';

export const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'create' | 'list'>('create');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const fetchProductsList = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProducts();
      setProducts(data);
    } catch (err: any) {
      setError('Не вдалося завантажити список товарів.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'list') {
      fetchProductsList();
    }
  }, [activeTab]);

  const handleQuickDelete = async (e: React.MouseEvent, slug: string) => {
    e.stopPropagation();
    if (!window.confirm('Ви дійсно бажаєте видалити цей товар?')) return;

    try {
      await deleteProduct(slug);
      fetchProductsList();
    } catch (err) {
      alert('Помилка при видаленні товару.');
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-obsidian-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-obsidian-800 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <Package className="w-8 h-8 text-magma-amber" /> Адмін-панель
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Управління каталогом та додавання новітнього комплектуючого обладнання
            </p>
          </div>

          <div className="flex bg-obsidian-900 border border-obsidian-800 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('create')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'create'
                  ? 'bg-magma-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <PlusCircle className="w-4 h-4" /> Додати товар
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'list'
                  ? 'bg-magma-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" /> Список товарів
            </button>
          </div>
        </div>

        {activeTab === 'create' ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ProductForm onSuccess={() => fetchProductsList()} />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="relative">
              <Search className="w-5 h-5 absolute left-4 top-3 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Пошук за назвою або брендом..."
                className="w-full bg-obsidian-850 border border-obsidian-750 pl-12 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-magma-500 text-white"
              />
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {loading ? (
              <div className="text-center py-12 text-gray-400">Завантаження товарів...</div>
            ) : (
              <div className="bg-obsidian-850 border border-obsidian-750 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-obsidian-750 bg-obsidian-900/50 text-xs font-mono uppercase text-gray-400">
                      <th className="p-4">Товар</th>
                      <th className="p-4">Категорія</th>
                      <th className="p-4">Ціна</th>
                      <th className="p-4">Залишок</th>
                      <th className="p-4 text-right">Дії</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-obsidian-750 text-sm">
                    {filteredProducts.map((p) => (
                      <tr
                        key={p.id}
                        onClick={() => setSelectedSlug(p.slug)}
                        className="hover:bg-obsidian-800/60 transition-colors cursor-pointer group"
                      >
                        <td className="p-4 flex items-center gap-3">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-10 h-10 object-contain rounded-lg bg-obsidian-900 p-1 border border-obsidian-750"
                          />
                          <div>
                            <div className="font-semibold text-white group-hover:text-magma-amber transition-colors">
                              {p.name}
                            </div>
                            <div className="text-xs text-gray-400 font-mono">{p.brand}</div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-xs font-mono uppercase bg-obsidian-900 border border-obsidian-750 px-2.5 py-1 rounded-full text-magma-amber">
                            {p.category}
                          </span>
                        </td>
                        <td className="p-4 font-mono font-bold text-white">
                          {formatCurrency(p.price)}
                        </td>
                        <td className="p-4 font-mono">
                          <span className={p.inStock ? 'text-emerald-400' : 'text-red-400'}>
                            {p.stockQuantity} шт.
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedSlug(p.slug);
                              }}
                              className="p-2 rounded-lg bg-obsidian-800 hover:bg-obsidian-700 text-gray-300 hover:text-white transition-colors"
                              title="Перегляд / Редагування"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => handleQuickDelete(e, p.slug)}
                              className="p-2 rounded-lg bg-obsidian-800 hover:bg-red-500/20 text-gray-300 hover:text-red-400 transition-colors"
                              title="Видалити"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredProducts.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center py-8 text-gray-500">
                          Товари не знайдені.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        )}

        <ProductDetailModal
          slug={selectedSlug}
          onClose={() => setSelectedSlug(null)}
          onProductUpdated={() => fetchProductsList()}
          onProductDeleted={() => fetchProductsList()}
        />
      </div>
    </div>
  );
};