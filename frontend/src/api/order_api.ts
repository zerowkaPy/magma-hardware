import { apiClient } from './client';
import { BackendOrder } from '../types';

export interface CreateOrderItem {
  product_id: number;
  quantity: number;
}

export const orderApi = {
  // Створення замовлення
  createOrder: async (items: CreateOrderItem[]): Promise<{ detail: string }> => {
    const response = await apiClient.post<{ detail: string }>('/order', items);
    return response.data;
  },

  // Отримання списку замовлень користувача
  getUserOrders: async (): Promise<{ orders: BackendOrder[] }> => {
    const response = await apiClient.get<{ orders: BackendOrder[] }>('/order');
    return response.data;
  },
};