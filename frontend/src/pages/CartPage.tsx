import React from 'react';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/formatters';
import { Button } from '../components/common/Button';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';

export const CartPage: React.FC = () => {
  const { items, removeFromCart, updateQuantity, subtotal, total, deliveryFee } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 text-gray-100">
      <div className="mb-6">
        <Link to="/products" className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Продовжити покупки
        </Link>
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-8 flex items-center gap-3">
        <ShoppingBag className="w-8 h-8 text-magma-amber" /> Кошик покупок
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-obsidian-850/50 rounded-2xl border border-obsidian-750 space-y-4">
          <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto stroke-1" />
          <p className="text-gray-400">Ваш кошик порожній</p>
          <Link to="/products" className="inline-block">
            <Button size="lg">Перейти до каталогу</Button>
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-3">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center gap-4 p-4 rounded-2xl bg-obsidian-850 border border-obsidian-750 hover:border-obsidian-650 transition-all"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-20 h-20 object-contain bg-obsidian-900 rounded-xl p-2 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-white truncate">{product.name}</h3>
                  <div className="text-sm font-mono text-magma-amber font-bold mt-1">
                    {formatCurrency(product.price)}
                  </div>
                </div>

                {/* Лічильник */}
                <div className="flex items-center gap-1 bg-obsidian-900 p-1 rounded-xl border border-obsidian-750">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="w-7 h-7 rounded-lg bg-obsidian-800 hover:bg-obsidian-750 text-white flex items-center justify-center transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-sm w-8 text-center font-bold">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="w-7 h-7 rounded-lg bg-obsidian-800 hover:bg-obsidian-750 text-white flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-gray-500 hover:text-red-400 p-2 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Блок із розрахунком */}
          <div className="p-6 rounded-2xl bg-obsidian-850 border border-obsidian-750 space-y-4 h-fit sticky top-24">
            <h3 className="text-lg font-bold text-white border-b border-obsidian-750 pb-3">Підсумок</h3>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Вартість товарів:</span>
              <span className="font-mono text-white">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Доставка:</span>
              <span className="font-mono text-white">{formatCurrency(deliveryFee)}</span>
            </div>
            <div className="pt-4 border-t border-obsidian-750 flex justify-between font-bold">
              <span>До сплати:</span>
              <span className="font-mono text-magma-amber text-2xl">{formatCurrency(total)}</span>
            </div>
            
            <Link to="/checkout" className="block pt-2">
              <Button size="lg" className="w-full flex items-center justify-center gap-2 font-bold">
                Перейти до оплати <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};