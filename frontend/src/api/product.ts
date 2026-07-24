import { apiClient } from "./client";
import { Product } from "../types";

export async function getProducts(): Promise<Product[]> {
  const response = await apiClient.get<Product[]>("/products");
  return response.data;
}

export async function getProduct(slug: string): Promise<Product> {
  const response = await apiClient.get<Product>(`/products/${slug}`);
  return response.data;
}

export async function searchProducts(query: string): Promise<Product[]> {
  const response = await apiClient.get<Product[]>("/products", {
    params: {
      search: query,
    },
  });

  return response.data;
}