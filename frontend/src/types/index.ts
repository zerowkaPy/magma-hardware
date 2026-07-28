export type ProductCategory = 'gpu' | 'cpu' | 'motherboard' | 'ram' | 'storage' | 'cooling' | 'prebuilt' | 'peripherals';

export interface ProductSpec {
  name: string;
  value: string;
}

export type SpecItem = ProductSpec;

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;              // Целое число
  originalPrice?: number;     // Целое число
  inStock: boolean;
  stockQuantity: number;      // Целое число
  rating: number;             // Диапазон от 0 до 5
  reviewCount: number;        // Целое число (просмотры / отзывы)
  images: string[];
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  isFeatured?: boolean;
  isPopular?: boolean;
  isNew?: boolean;
  discountPercentage?: number; // Целое число (%)
  createdAt: string;
}

export interface FilterState {
  category: string;
  brands: string[];
  priceRange: [number, number];
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  searchQuery: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role_type: 'customer' | 'admin';
  createdAt: string;
}

export interface Address {
  id: string;
  title: string;
  recipientName: string;
  phone: string;
  city: string;
  street: string;
  building: string;
  apartment?: string;
  postalCode: string;
  isDefault: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  product_id: number;
  quantity: number;
  name: string;
  price: number;
  is_resolved: boolean;
}

export interface Order {
  order_id: number;
  user_id: number;
  items: OrderItem[];
}

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message: string;
}

export interface BackendOrderItem {
  product_id: number;
  quantity: number;
  name: string;
  slug: string;
  price: number;
  is_resolved: boolean;
}

export interface BackendOrder {
  order_id: number;
  user_id: number;
  items: BackendOrderItem[];
}