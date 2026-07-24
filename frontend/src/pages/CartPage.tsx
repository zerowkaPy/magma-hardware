import React from 'react';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/formatters';
import { Button } from '../components/common/Button';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

export const CartPage: React.FC = () => {
  const { items, removeFromCart, updateQuantity, subtotal, total, deliveryFee } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-100">
      <h1 className="text-3xl font-extrabold text-white mb-8">Корзина покупок</h1>

      {items.length === 0 ? (
        <div className="text-center py-16 space-y-4">
          <p className="text-gray-400">Корзина пуста</p>
          <Link to="/catalog">
            <Button>Перейти в каталог</Button>
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center gap-4 p-4 rounded-2xl bg-obsidian-850 border border-obsidian-750"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-20 h-20 object-contain bg-obsidian-900 rounded-xl p-2"
                />
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-white">{product.name}</h3>
                  <div className="text-sm font-mono text-magma-amber font-bold mt-1">
                    {formatCurrency(product.price)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="w-7 h-7 rounded-lg bg-obsidian-750 text-white font-bold"
                  >
                    -
                  </button>
                  <span className="font-mono text-sm w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="w-7 h-7 rounded-lg bg-obsidian-750 text-white font-bold"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-gray-500 hover:text-rose-400 p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-obsidian-850 border border-obsidian-750 space-y-4 h-fit">
            <h3 className="text-lg font-bold text-white">Итого заказа</h3>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Товары:</span>
              <span className="font-mono text-white">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Доставка:</span>
              <span className="font-mono text-white">{formatCurrency(deliveryFee)}</span>
            </div>
            <div className="pt-4 border-t border-obsidian-750 flex justify-between font-bold">
              <span>Всего к оплате:</span>
              <span className="font-mono text-magma-amber text-xl">{formatCurrency(total)}</span>
            </div>
            <Link to="/checkout" className="block">
              <Button size="lg" className="w-full">
                Оформить заказ
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};