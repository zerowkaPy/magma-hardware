import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { formatCurrency } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Link } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    subtotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartDrawerOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-obsidian-900 border-l border-obsidian-750 shadow-magma-lg flex flex-col text-gray-100"
            >
              {/* Хедер корзины */}
              <div className="p-6 border-b border-obsidian-750 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-magma-orange" />
                  <h3 className="text-lg font-bold font-sans text-white">Корзина</h3>
                </div>
                <button
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-obsidian-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Список товаров */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="text-center py-12 text-gray-500 space-y-3">
                    <ShoppingBag className="w-12 h-12 mx-auto text-obsidian-700" />
                    <p className="text-sm font-medium">Ваша корзина пуста</p>
                  </div>
                ) : (
                  items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-obsidian-850 border border-obsidian-750"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-16 h-16 object-contain bg-obsidian-900 rounded-lg p-1 border border-obsidian-800"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white line-clamp-1">
                          {product.name}
                        </h4>
                        <div className="text-xs font-mono text-magma-amber font-semibold mt-1">
                          {formatCurrency(product.price)}
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="w-5 h-5 rounded bg-obsidian-750 text-white flex items-center justify-center text-xs"
                          >
                            -
                          </button>
                          <span className="text-xs font-mono font-bold w-4 text-center">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="w-5 h-5 rounded bg-obsidian-750 text-white flex items-center justify-center text-xs"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-gray-500 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Футер корзины */}
              {items.length > 0 && (
                <div className="p-6 border-t border-obsidian-750 bg-obsidian-950 space-y-4">
                  <div className="flex items-center justify-between text-sm font-mono">
                    <span className="text-gray-400">Итого:</span>
                    <span className="text-lg font-bold text-white">
                      {formatCurrency(subtotal)}
                    </span>
                  </div>
                  <Link
                    to="/cart"
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="block w-full"
                  >
                    <Button variant="magma" size="lg" className="w-full" icon={<ArrowRight className="w-4 h-4" />}>
                      Перейти к оформлению
                    </Button>
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};