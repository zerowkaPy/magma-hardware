import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { orderApi } from '../api/order_api';
import { BackendOrder } from '../types';
import { formatCurrency } from '../utils/formatters';

export const OrderDetailPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<BackendOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrderDetails() {
      try {
        const data = await orderApi.getUserOrders();
        const foundOrder = data.orders.find((o) => o.order_id === Number(orderId));
        setOrder(foundOrder || null);
      } catch (err) {
        console.error('Помилка завантаження детальних даних замовлення:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrderDetails();
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh] text-white font-mono text-sm">
        Завантаження деталей замовлення...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-md mx-auto my-16 px-4 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-red-400 mx-auto" />
        <h2 className="text-xl font-bold text-white">Замовлення не знайдено</h2>
        <Link to="/profile/orders" className="text-xs font-mono text-magma-amber hover:underline block">
          ← Повернутися до списку замовлень
        </Link>
      </div>
    );
  }

  // Розрахунок is_resolved для замовлення
  const isOrderResolved = order.items.length > 0 && order.items.every((item) => item.is_resolved);
  const totalAmount = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 text-gray-100 space-y-6">
      <div>
        <Link to="/profile/orders" className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Назад до списку замовлень
        </Link>
      </div>

      {/* Шапка замовлення */}
      <div className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <Package className="w-6 h-6 text-magma-amber" />
            <h1 className="text-xl sm:text-2xl font-bold text-white">Замовлення #{order.order_id}</h1>
          </div>
          <p className="text-xs font-mono text-gray-400">ID користувача: {order.user_id}</p>
        </div>

        <div>
          {isOrderResolved ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Замовлення виконане (Resolved)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-full font-semibold">
              <Clock className="w-4 h-4" /> Замовлення в обробці
            </span>
          )}
        </div>
      </div>

      {/* Список товарів у замовленні */}
      <div className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-4">
        <h2 className="text-lg font-bold text-white border-b border-obsidian-750 pb-3">Товари у замовленні</h2>

        <div className="divide-y divide-obsidian-750">
          {order.items.map((item, index) => (
            <div key={index} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <Link to={`/product/${item.slug}`} className="font-semibold text-white hover:text-magma-amber transition-colors text-base block">
                  {item.name}
                </Link>
                <div className="text-xs font-mono text-gray-400 flex items-center gap-3">
                  <span>ID товару: {item.product_id}</span>
                  <span>Кількість: {item.quantity} шт.</span>
                  <span>Ціна: {formatCurrency(item.price)}</span>
                </div>
              </div>

              {/* Статус окремого товару */}
              <div className="flex items-center gap-4">
                <div className="text-right font-mono font-bold text-white">
                  {formatCurrency(item.price * item.quantity)}
                </div>
                <div>
                  {item.is_resolved ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                      <CheckCircle2 className="w-3 h-3" /> Оброблено
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-md">
                      <Clock className="w-3 h-3" /> В очікуванні
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Підсумок */}
        <div className="pt-4 border-t border-obsidian-750 flex justify-between items-center font-bold">
          <span className="text-sm text-gray-300">Загальна вартість:</span>
          <span className="text-2xl font-mono text-magma-amber">{formatCurrency(totalAmount)}</span>
        </div>
      </div>
    </div>
  );
};