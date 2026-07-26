import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowLeft, Clock, CheckCircle2, XCircle, Truck } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { apiClient } from '../api/client';

interface OrderItem {
  id: string;
  productName: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  createdAt: string;
  status: 'PENDING' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  totalAmount: number;
  items: OrderItem[];
}

export const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await apiClient.get('/orders/my-orders');
        setOrders(response.data);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'PAID':
        return <span className="inline-flex items-center gap-1 text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full"><CheckCircle2 className="w-3.5 h-3.5" /> Оплачено</span>;
      case 'PENDING':
        return <span className="inline-flex items-center gap-1 text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full"><Clock className="w-3.5 h-3.5" /> Очікує оплати</span>;
      case 'SHIPPED':
        return <span className="inline-flex items-center gap-1 text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full"><Truck className="w-3.5 h-3.5" /> Відправлено</span>;
      default:
        return <span className="inline-flex items-center gap-1 text-xs font-mono bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-full"><XCircle className="w-3.5 h-3.5" /> Скасовано</span>;
    }
  };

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
          {orders.map((order) => (
            <div key={order.id} className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-2 pb-3 border-b border-obsidian-750 text-xs font-mono">
                <div>
                  <span className="text-gray-400">Замовлення № </span>
                  <span className="text-white font-bold">{order.id}</span>
                  <span className="text-gray-500 ml-3">{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                {getStatusBadge(order.status)}
              </div>

              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">{item.productName} × {item.quantity}</span>
                    <span className="font-mono text-gray-400">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-obsidian-750 flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400 uppercase">Сума:</span>
                <span className="text-lg font-mono font-extrabold text-magma-amber">{formatCurrency(order.totalAmount)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};