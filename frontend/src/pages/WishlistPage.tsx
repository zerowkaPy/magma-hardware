import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { ProductCard } from '../components/product/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist, clearWishlist } = useWishlist();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 text-gray-100">
      {/* Клієнтська навігація */}
      <div className="mb-6">
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Назад до каталогу
        </Link>
      </div>

      {/* Заголовок та дії */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-obsidian-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Heart className="w-7 h-7 text-magma-500 fill-magma-500/20" />
            Список обраного
          </h1>
          <p className="text-xs font-mono text-gray-400 mt-1">
            {wishlist.length > 0 
              ? `Збережено товарів: ${wishlist.length}` 
              : 'Зберігайте товари, які вас зацікавили'}
          </p>
        </div>

        {wishlist.length > 0 && clearWishlist && (
          <button
            onClick={clearWishlist}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-obsidian-900 border border-obsidian-800 text-xs font-mono text-gray-400 hover:text-red-400 hover:border-red-500/30 transition-all self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" /> Очистити все
          </button>
        )}
      </div>

      {/* Основний вміст */}
      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] py-12 px-4 text-center rounded-2xl bg-obsidian-900/40 border border-obsidian-800/60">
          <div className="w-16 h-16 rounded-2xl bg-obsidian-800/80 border border-obsidian-750 flex items-center justify-center mb-4 text-gray-500">
            <Heart className="w-8 h-8 stroke-1" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Ваш список обраного порожній</h2>
          <p className="text-gray-400 text-sm max-w-md mb-6">
            Додавайте товари до списку бажань, натиснувши на іконку сердечка на картці товару, щоб не загубити цікаві пропозиції.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-magma-600 hover:bg-magma-500 text-white font-semibold text-sm transition-all shadow-lg shadow-magma-600/20"
          >
            <ShoppingBag className="w-4 h-4" /> Перейти до каталогу
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};