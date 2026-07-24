import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/formatters';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';

export const CheckoutPage: React.FC = () => {
  const { total, clearCart } = useCart();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    street: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'Заказ оформлен!', 'Менеджер свяжется с вами в течение 10 минут.');
    clearCart();
    navigate('/profile');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-gray-100">
      <h1 className="text-3xl font-extrabold text-white mb-8">Оформление заказа</h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-obsidian-850 p-8 rounded-2xl border border-obsidian-750">
        <div className="grid md:grid-cols-2 gap-4">
          <Input
            label="Имя"
            required
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
          />
          <Input
            label="Фамилия"
            required
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Input
            label="Email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <Input
            label="Телефон"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <Input
          label="Город"
          required
          value={formData.city}
          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
        />
        <Input
          label="Адрес доставки"
          required
          value={formData.street}
          onChange={(e) => setFormData({ ...formData, street: e.target.value })}
        />

        <div className="pt-6 border-t border-obsidian-750 flex items-center justify-between">
          <div className="text-lg font-bold">
            К оплате: <span className="font-mono text-magma-amber">{formatCurrency(total)}</span>
          </div>
          <Button size="lg" type="submit">
            Подтвердить заказ
          </Button>
        </div>
      </form>
    </div>
  );
};