import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/formatters';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { userApi } from '../api/user_api';
import { orderApi } from '../api/order_api';
import { Truck, Lock, CheckCircle2, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const CheckoutPage: React.FC = () => {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
  });

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        setIsCheckingAuth(true);
        await userApi.getMe();
        setIsAuthenticated(true);
      } catch (err) {
        setIsAuthenticated(false);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuthStatus();
  }, []);

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated || items.length === 0) return;

    setLoading(true);

    try {
      // Приводимо product_id до Number
      const orderPayload = items.map((item) => ({
        product_id: Number(item.product.id),
        quantity: item.quantity,
      }));

      await orderApi.createOrder(orderPayload);
      clearCart();
      setOrderSuccess(true);
    } catch (err) {
      console.error('Помилка створення замовлення:', err);
      alert('Не вдалося оформити замовлення. Спробуйте ще раз.');
    } finally {
      setLoading(false);
    }
  };
  if (isCheckingAuth) {
    return (
      <div className="flex justify-center items-center min-h-[50vh] text-white">
        Перевірка авторизації...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-16 px-4">
        <div className="bg-obsidian-850 p-8 rounded-2xl border border-obsidian-750 text-center space-y-5 shadow-xl">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-white">Потрібна авторизація</h2>
            <p className="text-xs text-gray-400">
              Щоб завершити замовлення, вам необхідно увійти до свого акаунту.
            </p>
          </div>
          <div className="pt-2 flex flex-col gap-3">
            <Link to="/login" className="w-full py-2.5 px-4 rounded-xl bg-magma-amber text-black font-bold text-sm block text-center">
              Увійти до акаунту
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="max-w-md mx-auto my-16 px-4 text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-white">Замовлення успішно створено!</h2>
        <p className="text-sm text-gray-400">
          Це тестова демо-версія магазину, тому оплата була пропущена. Ви можете переглянути деталі замовлення в особистому кабінеті.
        </p>
        <div className="flex gap-4 justify-center">
          <Button onClick={() => navigate('/profile/orders')}>Мої замовлення</Button>
          <Button variant="secondary" onClick={() => navigate('/')}>На головну</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 text-gray-100">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-8">Оформлення замовлення (Демо)</h1>

      <form onSubmit={handleCreateOrder} className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4 bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Truck className="w-5 h-5 text-magma-amber" /> Дані для доставки
          </h2>
          <Input label="ПІБ отримувача" required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} />
          <Input label="Телефон" type="tel" placeholder="+380" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          <Input label="Місто" required value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
          <Input label="Відділення Нової Пошти / Адреса" required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
        </div>

        <div className="space-y-6">
          <div className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-4">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-magma-amber" /> Безкоштовне демо-замовлення
            </h2>
            <p className="text-xs text-gray-400">
              Платіжні системи вимкнені. Натисніть кнопку нижче, щоб сформувати замовлення в базі даних.
            </p>
            <div className="pt-4 border-t border-obsidian-750 flex justify-between items-center font-bold">
              <span>Разом до сплати:</span>
              <span className="text-2xl font-mono text-emerald-400">0 ₴ <span className="text-xs line-through text-gray-500">{formatCurrency(total)}</span></span>
            </div>

            <Button size="lg" className="w-full font-bold" disabled={loading || items.length === 0}>
              {loading ? 'Оформлення...' : 'Підтвердити замовлення'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};