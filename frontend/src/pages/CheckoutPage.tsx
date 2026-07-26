import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/formatters';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { apiClient } from '../api/client';
import { CreditCard, Truck, ShieldCheck } from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { items, total } = useCart();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
  });

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Запит до бекенду FastAPI для отримання посилання на оплату (LiqPay / MonoPay)
      const response = await apiClient.post('/payments/checkout', {
        items: items.map(i => ({ productId: i.product.id, quantity: i.quantity })),
        shippingAddress: formData,
      });

      // Перенаправлення на платіжний шлюз
      if (response.data?.checkoutUrl) {
        window.location.href = response.data.checkoutUrl;
      }
    } catch (err) {
      console.error('Payment checkout error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 text-gray-100">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-8">Оформлення замовлення</h1>

      <form onSubmit={handlePayment} className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4 bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Truck className="w-5 h-5 text-magma-amber" /> Данні для доставки
          </h2>
          <Input
            label="ПІБ отримувача"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          />
          <Input
            label="Телефон"
            type="tel"
            placeholder="+380"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          <Input
            label="Місто"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          />
          <Input
            label="Відділення Нової Пошти / Адреса"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>

        <div className="space-y-6">
          <div className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-4">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-magma-amber" /> Спосіб оплати
            </h2>
            <p className="text-xs text-gray-400">
              Оплата здійснюється безпечно через банківський еквайринг (LiqPay / Monobank).
            </p>
            <div className="pt-4 border-t border-obsidian-750 flex justify-between items-center font-bold">
              <span>Разом до сплати:</span>
              <span className="text-2xl font-mono text-magma-amber">{formatCurrency(total)}</span>
            </div>
            <Button size="lg" className="w-full font-bold" disabled={loading}>
              {loading ? 'Обробка...' : 'Сплатити карткою'}
            </Button>
          </div>

          <div className="flex items-center gap-3 p-4 bg-obsidian-900/50 rounded-xl border border-obsidian-800 text-xs text-gray-400">
            <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
            <span>Ваші платіжні дані захищені 256-бітним шифруванням.</span>
          </div>
        </div>
      </form>
    </div>
  );
};