import { apiClient } from "./client";
import { Product } from "../types";

export interface ProductFilters {
  search?: string;
  category?: string;
  price_min?: number;
  price_max?: number;
}

// Отримання одного товару за slug
export async function getProduct(slug: string): Promise<Product> {
  const response = await apiClient.get<Product>(`/products/${slug}`);
  return response.data;
}

// Отримання списку товарів з фільтрацією
export async function getProducts(filters?: ProductFilters): Promise<Product[]> {
  const params = new URLSearchParams();

  if (filters?.search) params.append('search', filters.search);
  if (filters?.category) params.append('category', filters.category);
  if (filters?.price_min) params.append('price_min', filters.price_min.toString());
  if (filters?.price_max) params.append('price_max', filters.price_max.toString());

  const response = await apiClient.get<Product[]>('/products', { params });
  return response.data;
}

// Пошук товарів
export async function searchProducts(query: string): Promise<Product[]> {
  return getProducts({ search: query });
}

// Створення товару (Admin)
export async function createProduct(productData: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
  const response = await apiClient.post<Product>("/products", productData);
  return response.data;
}

// Оновлення товару (Admin)
export async function updateProduct(slug: string, productData: Partial<Omit<Product, 'id' | 'createdAt'>>): Promise<Product> {
  const response = await apiClient.put<Product>(`/products/${slug}`, productData);
  return response.data;
}

// Видалення товару (Admin)
export async function deleteProduct(slug: string): Promise<void> {
  await apiClient.delete(`/products/${slug}`);
}