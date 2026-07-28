import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowLeft, CheckCircle2, Clock, ChevronRight } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { orderApi } from '../api/order_api';
import { BackendOrder } from '../types';

export const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<BackendOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await orderApi.getUserOrders();
        setOrders(data.orders || []);
      } catch (err) {
        console.error('Не вдалося завантажити замовлення:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 text-gray-100">
      <div className="mb-6">
        <Link to="/profile" className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Назад до профілю
        </Link>
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">Історія замовлень</h1>

      {loading ? (
        <div className="text-center py-12 text-gray-400 font-mono text-sm">Завантаження замовлень...</div>
      ) : orders.length === 0 ? (
        <div className="p-8 text-center bg-obsidian-850 rounded-2xl border border-obsidian-750">
          <Package className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">У вас ще немає оформлених замовлень.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            // is_resolved у замовлення = true, якщо ВСІ товари мають is_resolved === true
            const isOrderResolved = order.items.length > 0 && order.items.every(item => item.is_resolved);
            const totalAmount = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

            return (
              <div key={order.order_id} className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-4 hover:border-obsidian-650 transition-colors">
                <div className="flex flex-wrap justify-between items-center gap-2 pb-3 border-b border-obsidian-750 text-xs font-mono">
                  <div>
                    <span className="text-gray-400">Замовлення № </span>
                    <span className="text-white font-bold">#{order.order_id}</span>
                  </div>

                  {/* Статус всього замовлення */}
                  {isOrderResolved ? (
                    <span className="inline-flex items-center gap-1 text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Виконано
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5" /> В обробці
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <Link to={`/product/${item.slug}`} className="text-gray-300 hover:text-magma-amber transition-colors font-medium">
                          {item.name}
                        </Link>
                        <span className="text-xs text-gray-500">× {item.quantity}</span>
                      </div>
                      <span className="font-mono text-gray-400">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-obsidian-750 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-mono text-gray-400 uppercase mr-2">Загальна сума:</span>
                    <span className="text-lg font-mono font-extrabold text-magma-amber">{formatCurrency(totalAmount)}</span>
                  </div>

                  <Link
                    to={`/profile/orders/${order.order_id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-obsidian-800 hover:bg-obsidian-750 text-xs font-mono font-semibold text-white border border-obsidian-700 transition-colors"
                  >
                    Деталі <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};