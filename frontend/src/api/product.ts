import { apiClient } from "./client";
import { Product } from "../types";

export async function getProducts(params?: { prebuilt?: boolean }): Promise<Product[]> {
  const response = await apiClient.get<Product[]>("/products", { params });
  return response.data;
}

export async function getProduct(slug: string): Promise<Product> {
  const response = await apiClient.get<Product>(`/products/${slug}`);
  return response.data;
}

export async function searchProducts(query: string): Promise<Product[]> {
  const response = await apiClient.get<Product[]>("/products", {
    params: { search: query },
  });
  return response.data;
}

export async function createProduct(productData: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
  const response = await apiClient.post<Product>("/products", productData);
  return response.data;
}

export async function updateProduct(slug: string, productData: Partial<Omit<Product, 'id' | 'createdAt'>>): Promise<Product> {
  const response = await apiClient.put<Product>(`/products/${slug}`, productData);
  return response.data;
}

export async function deleteProduct(slug: string): Promise<void> {
  await apiClient.delete(`/products/${slug}`);
}