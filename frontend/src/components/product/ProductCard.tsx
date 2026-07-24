import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Heart, Flame, ArrowLeftRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCompare } from '../../contexts/CompareContext';
import { Rating } from '../common/Rating';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toggleCompare, isInCompare } = useCompare();

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const isLiked = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group relative rounded-2xl bg-obsidian-850/90 border border-obsidian-750 p-4 transition-all duration-300 hover:border-magma-600/50 hover:shadow-magma-md flex flex-col justify-between overflow-hidden"
    >
      {/* Эффект следящего свечения */}
      {isHovered && (
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-100 transition-opacity duration-300 z-0"
          style={{
            background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 77, 0, 0.12), transparent 80%)`,
          }}
        />
      )}

      <div className="relative z-10">
        {/* Бейджи */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-magma-amber bg-magma-orange/10 px-2.5 py-0.5 rounded-full border border-magma-orange/20">
            {product.brand}
          </span>
          {product.discountPercentage ? (
            <span className="flex items-center gap-1 text-[11px] font-bold text-white bg-magma-gradient px-2 py-0.5 rounded-full shadow-sm">
              <Flame className="w-3 h-3 fill-current" /> -{product.discountPercentage}%
            </span>
          ) : null}
        </div>

        {/* Галерея/Изображение */}
        <div className="relative aspect-square w-full rounded-xl bg-obsidian-900/80 p-4 flex items-center justify-center overflow-hidden mb-4 group-hover:bg-obsidian-900 transition-colors border border-obsidian-800">
          <img
            src={product.images[0]}
            alt={product.name}
            className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105 filter drop-shadow-md"
            loading="lazy"
          />

          {/* Быстрые действия на ховер */}
          <div className="absolute inset-0 bg-obsidian-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2.5">
            {onQuickView && (
              <button
                onClick={() => onQuickView(product)}
                className="p-2.5 rounded-xl bg-obsidian-800 text-white hover:bg-magma-600 hover:text-white transition-all transform hover:scale-110 shadow-lg border border-obsidian-600"
                title="Быстрый просмотр"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => toggleWishlist(product)}
              className={`p-2.5 rounded-xl transition-all transform hover:scale-110 shadow-lg border ${
                isLiked
                  ? 'bg-magma-600 text-white border-magma-500'
                  : 'bg-obsidian-800 text-white hover:bg-magma-600 border-obsidian-600'
              }`}
              title="В избранное"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => toggleCompare(product)}
              className={`p-2.5 rounded-xl transition-all transform hover:scale-110 shadow-lg border ${
                isCompared
                  ? 'bg-magma-amber text-black border-magma-yellow'
                  : 'bg-obsidian-800 text-white hover:bg-magma-amber hover:text-black border-obsidian-600'
              }`}
              title="Сравнить"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Заголовок и рейтинг */}
        <div className="mb-2">
          <Rating value={product.rating} count={product.reviewCount} showText />
          <Link
            to={`/product/${product.slug}`}
            className="font-sans text-sm font-semibold text-gray-100 hover:text-magma-amber transition-colors line-clamp-2 mt-1.5 leading-snug"
          >
            {product.name}
          </Link>
        </div>
      </div>

      {/* Цена и Кнопка */}
      <div className="relative z-10 pt-3 border-t border-obsidian-750 flex items-center justify-between mt-3">
        <div>
          <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Цена</div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold font-mono text-white">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs font-mono text-gray-500 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => addToCart(product)}
          className="p-2.5 rounded-xl bg-magma-gradient text-white hover:shadow-magma-sm transition-all active:scale-95 border border-magma-500/50"
          title="В корзину"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};