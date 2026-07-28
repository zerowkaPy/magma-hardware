import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { ParticleCanvas } from './components/visual/ParticleCanvas';
import { CursorLight } from './components/visual/CursorLight';

import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ProfilePage } from './pages/ProfilePage';
import { WishlistPage } from './pages/WishlistPage';
import { ComparePage } from './pages/ComparePage';
import { AdminPage } from './pages/AdminPage';
import { AdminRoute } from './components/auth/AdminRoute';

// Залишаємо ТІЛЬКИ нові сторінки замовлень
import { OrdersPage } from './pages/OrdersPage';
import { OrderDetailPage } from './pages/OrderDetailPage';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-obsidian-950 flex flex-col selection:bg-magma-600 selection:text-white">
      <ParticleCanvas />
      <CursorLight />

      <Header />
      <CartDrawer />

      <main className="flex-1 relative z-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/compare" element={<ComparePage />} />
          
          {/* Правильні сторінки для замовлень */}
          <Route path="/profile/orders" element={<OrdersPage />} />
          <Route path="/profile/orders/:orderId" element={<OrderDetailPage />} />

          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>

          <Route path="*" element={<div>Сторінка не знайдена</div>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};