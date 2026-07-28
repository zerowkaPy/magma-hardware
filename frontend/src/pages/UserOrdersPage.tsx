import React, { useEffect, useState } from 'react';
import { orderApi } from '../api/order_api';
import { Order } from '../types';
import { Package, Clock, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const UserOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderApi.getUserOrders();
        setOrders(data.orders || []);
      } catch (err) {
        console.error('Помилка завантаження замовлень:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-white">Завантаження замовлень...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-gray-100 space-y-6">
      <h1 className="text-2xl font-bold text-white flex items-center gap-3">
        <Package className="w-7 h-7 text-magma-amber" /> Мої замовлення
      </h1>

      {orders.length === 0 ? (
        <div className="bg-obsidian-850 p-8 rounded-2xl border border-obsidian-750 text-center text-gray-400">
          У вас ще немає створених замовлень.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const orderTotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

            return (
              <div key={order.order_id} className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-4">
                <div className="flex justify-between items-center border-b border-obsidian-750 pb-3 text-sm">
                  <div>
                    <span className="font-mono font-bold text-white">Замовлення #{order.order_id}</span>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Прийнято
                  </span>
                </div>

                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <div>
                        <div className="font-semibold text-white">{item.name}</div>
                        <div className="text-xs text-gray-400 font-mono">
                          {item.quantity} шт. × {formatCurrency(item.price)}
                        </div>
                      </div>
                      <div className="font-mono text-white font-bold">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-obsidian-750 flex justify-between items-center text-sm font-bold">
                  <span>Сума замовлення:</span>
                  <span className="text-magma-amber font-mono text-base">{formatCurrency(orderTotal)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};