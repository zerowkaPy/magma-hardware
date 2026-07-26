import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ShoppingBag, Check, Star, Sparkles, Flame, ShieldCheck, 
  Truck, RotateCcw, Image as ImageIcon, ArrowLeft, Tag
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { Button } from '../components/common/Button';
import { useCart } from '../contexts/CartContext';
import { Rating } from '../components/common/Rating';
import { Product } from '../types';
import { getProduct } from '../api/product';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImg, setSelectedImg] = useState(0);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    if (!slug) return;

    async function loadProduct() {
      try {
        setLoading(true);
        const data = await getProduct(slug);
        setProduct(data);
      } catch (err) {
        console.error(err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] text-gray-400 gap-3">
        <div className="w-8 h-8 border-2 border-magma-500 border-t-transparent rounded-full animate-spin" />
        <span className="font-mono text-sm">Завантаження даних про товар...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] text-center px-4">
        <h2 className="text-2xl font-bold text-white mb-2">Товар не знайдено</h2>
        <p className="text-gray-400 text-sm mb-6">Можливо, товар був видалений або посилання недійсне.</p>
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-obsidian-800 text-white hover:bg-obsidian-750 border border-obsidian-700 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> До каталогу
        </Link>
      </div>
    );
  }

  const isAvailable = product.inStock && product.stockQuantity > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 text-gray-100">
      {/* Клієнтська навігація / Назад */}
      <div className="mb-6">
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Назад до товарів
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Галерея зображень */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl bg-obsidian-900 border border-obsidian-750 p-6 flex items-center justify-center overflow-hidden group">
            {/* Плашки подій (isNew, isPopular, isFeatured, discount) */}
            <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
              {product.discountPercentage && product.discountPercentage > 0 ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold font-mono bg-red-500 text-white px-2.5 py-1 rounded-lg shadow-lg">
                  <Tag className="w-3 h-3" /> -{product.discountPercentage}%
                </span>
              ) : null}

              {product.isNew && (
                <span className="inline-flex items-center gap-1 text-xs font-bold font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-lg backdrop-blur-md">
                  <Sparkles className="w-3 h-3" /> NEW
                </span>
              )}

              {product.isPopular && (
                <span className="inline-flex items-center gap-1 text-xs font-bold font-mono bg-sky-500/20 text-sky-400 border border-sky-500/30 px-2.5 py-1 rounded-lg backdrop-blur-md">
                  <Flame className="w-3 h-3" /> POPULAR
                </span>
              )}

              {product.isFeatured && (
                <span className="inline-flex items-center gap-1 text-xs font-bold font-mono bg-magma-amber/20 text-magma-amber border border-magma-amber/30 px-2.5 py-1 rounded-lg backdrop-blur-md">
                  <Star className="w-3 h-3 fill-magma-amber" /> RECOMMENDED
                </span>
              )}
            </div>

            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[selectedImg] || product.images[0]}
                alt={product.name}
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <ImageIcon className="w-16 h-16 text-gray-700" />
            )}
          </div>

          {/* Прев'ю мініатюр */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(idx)}
                  className={`w-20 h-20 rounded-xl bg-obsidian-900 border p-2 shrink-0 transition-all ${
                    selectedImg === idx
                      ? 'border-magma-500 ring-2 ring-magma-500/20'
                      : 'border-obsidian-750 hover:border-obsidian-650'
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Деталі товару */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-mono font-bold text-magma-amber uppercase tracking-wider bg-magma-orange/10 px-3 py-1 rounded-full border border-magma-orange/20">
                {product.brand}
              </span>
              <span className="text-xs font-mono text-gray-500 uppercase">
                {product.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Рейтинг і Наявність */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-obsidian-800">
            <Rating
              value={product.rating}
              count={product.reviewCount}
              showText
            />

            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
              <span className={`text-xs font-mono font-semibold ${isAvailable ? 'text-emerald-400' : 'text-red-400'}`}>
                {isAvailable ? `В наявності (${product.stockQuantity} шт.)` : 'Немає в наявності'}
              </span>
            </div>
          </div>

          {/* Блок цін */}
          <div className="flex items-baseline gap-4">
            <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
              {formatCurrency(product.price)}
            </div>

            {product.originalPrice && product.originalPrice > product.price && (
              <div className="text-lg font-mono text-gray-500 line-through">
                {formatCurrency(product.originalPrice)}
              </div>
            )}
          </div>

          {/* Опис */}
          {product.description && (
            <div>
              <h3 className="text-xs font-mono uppercase text-gray-400 mb-2">Опис</h3>
              <p className="text-sm text-gray-300 leading-relaxed bg-obsidian-900/50 p-4 rounded-xl border border-obsidian-800">
                {product.description}
              </p>
            </div>
          )}

          {/* Ключові особливості (Highlights) */}
          {product.highlights && product.highlights.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-mono uppercase text-gray-400">Особливості</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {product.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-obsidian-850 p-2.5 rounded-lg border border-obsidian-750/50 text-gray-300">
                    <Check className="w-4 h-4 text-magma-amber shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Кнопка купити */}
          <div className="pt-2">
            <Button
              size="lg"
              disabled={!isAvailable}
              className={`w-full sm:w-auto px-8 py-3.5 flex items-center justify-center gap-2 font-bold transition-all ${
                added ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : ''
              }`}
              onClick={handleAddToCart}
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" /> Додано у кошик!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" /> Додати в кошик
                </>
              )}
            </Button>
          </div>

          {/* Блок із гарантіями/доставкою */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-obsidian-800 text-center text-xs text-gray-400">
            <div className="p-3 bg-obsidian-900/40 rounded-xl border border-obsidian-800 flex flex-col items-center gap-1.5">
              <Truck className="w-5 h-5 text-magma-amber" />
              <span>Швидка доставка</span>
            </div>
            <div className="p-3 bg-obsidian-900/40 rounded-xl border border-obsidian-800 flex flex-col items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-magma-amber" />
              <span>Офіційна гарантія</span>
            </div>
            <div className="p-3 bg-obsidian-900/40 rounded-xl border border-obsidian-800 flex flex-col items-center gap-1.5">
              <RotateCcw className="w-5 h-5 text-magma-amber" />
              <span>14 днів повернення</span>
            </div>
          </div>

          {/* Специфікації / Характеристики */}
          {product.specs && product.specs.length > 0 && (
            <div className="pt-6 border-t border-obsidian-800 space-y-3">
              <h3 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                Технічні характеристики
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {product.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-obsidian-850/60 border border-obsidian-800 flex justify-between items-center"
                  >
                    <span className="text-gray-400">{spec.name}</span>
                    <span className="text-white font-semibold font-mono text-right ml-2">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};