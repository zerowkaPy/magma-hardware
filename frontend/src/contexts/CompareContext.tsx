import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../types';
import { useToast } from './ToastContext';

interface CompareContextType {
  compareList: Product[];
  toggleCompare: (product: Product) => void;
  isInCompare: (productId: string) => boolean;
  clearCompare: () => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export const CompareProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { addToast } = useToast();
  const [compareList, setCompareList] = useState<Product[]>(() => {
    const saved = localStorage.getItem('magma_compare');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('magma_compare', JSON.stringify(compareList));
  }, [compareList]);

  const isInCompare = (productId: string) => {
    return compareList.some((p) => p.id === productId);
  };

  const toggleCompare = (product: Product) => {
    if (isInCompare(product.id)) {
      setCompareList((prev) => prev.filter((p) => p.id !== product.id));
      addToast('info', 'Удалено из сравнения', `${product.name} убран из сравнения.`);
    } else {
      if (compareList.length >= 4) {
        addToast('warning', 'Превышен лимит', 'Максимум 4 товара для одновременного сравнения.');
        return;
      }
      setCompareList((prev) => [...prev, product]);
      addToast('success', 'Добавлено к сравнению', `${product.name} добавлен в сравнение.`);
    }
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  return (
    <CompareContext.Provider value={{ compareList, toggleCompare, isInCompare, clearCompare }}>
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) throw new Error('useCompare must be used within CompareProvider');
  return context;
};