import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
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

  const { addToCart } = useCart();

  useEffect(() => {
    if (!slug) return;

    async function loadProduct() {
      try {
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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-white">
        Loading...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-white">
        Product not found.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-100">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Галерея */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl bg-obsidian-900 border border-obsidian-750 p-6 flex items-center justify-center">
            <img
              src={product.images[selectedImg] || product.images[0]}
              alt={product.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImg(idx)}
                className={`w-20 h-20 rounded-xl bg-obsidian-900 border p-2 shrink-0 ${
                  selectedImg === idx
                    ? 'border-magma-600'
                    : 'border-obsidian-750'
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
        </div>

        {/* Информация */}
        <div className="space-y-6">
          <span className="text-xs font-mono font-bold text-magma-amber uppercase tracking-wider bg-magma-orange/10 px-3 py-1 rounded-full border border-magma-orange/20">
            {product.brand}
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {product.name}
          </h1>

          <Rating
            value={product.rating}
            count={product.reviewCount}
            showText
          />

          <div className="text-3xl font-bold font-mono text-white">
            {formatCurrency(product.price)}
          </div>

          <p className="text-sm text-gray-300 leading-relaxed">
            {product.description}
          </p>

          <Button
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => addToCart(product)}
          >
            Добавить в корзину
          </Button>

          <div className="pt-6 border-t border-obsidian-750 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase font-mono">
              Характеристики
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {product.specs.map((spec, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-lg bg-obsidian-850 border border-obsidian-750"
                >
                  <span className="text-gray-400 block">{spec.name}</span>
                  <span className="text-white font-semibold">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};