import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, ShieldCheck, Zap, ChevronRight, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import { ProductCard } from '../components/product/ProductCard';
import { Modal } from '../components/common/Modal';
import { Product } from '../types';
import { getProducts } from '../api/product';
import { formatCurrency } from '../utils/formatters';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/common/Button';

export const HomePage: React.FC = () => {

  return (
    <div className="relative min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-12 pb-20 px-4 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-magma-600/15 rounded-full blur-[160px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-obsidian-850 border border-magma-600/30 text-magma-amber text-xs font-mono mb-6">
              <Flame className="w-4 h-4 animate-pulse text-magma-orange" /> NEXT-GEN COMPUTER ARCHITECTURE
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              ГАРЯЧИЙ КОМП'ЮТЕР ЦЕ ПОГАНО, <br />
              <span className="bg-magma-gradient bg-clip-text text-transparent">
                АЛЕ НЕ СЬОГОДНІ
              </span>
            </h1>
            <p className="text-base sm:text-lg text-gray-400 mb-8 max-w-xl leading-relaxed">
              Екстремальне обладнання для ентузіастів та кіберспортсменів
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/catalog">
                <Button size="lg" icon={<Zap className="w-5 h-5" />}>
                  Перейти в каталог
                </Button>
              </Link>
              <Link to="/catalog?category=prebuilt">
                <Button variant="secondary" size="lg" icon={<Cpu className="w-5 h-5" />}>
                  Станція MAGMA
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl bg-obsidian-850/80 border border-magma-600/30 p-6 backdrop-blur-xl shadow-magma-glow">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-obsidian-900 relative flex items-center justify-center border border-obsidian-800">
                <img
                  src="https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=1000"
                  alt="Флагманский ПК"
                  className="object-cover w-full h-full filter drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] font-mono text-magma-amber tracking-widest uppercase">
                    Obsidian Flagship Edition
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">MAGMA TITAN RTX 4090</h3>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      
    </div>
  );
};