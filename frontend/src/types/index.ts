export type ProductCategory =
  | 'gpu'
  | 'cpu'
  | 'motherboard'
  | 'ram'
  | 'storage'
  | 'cooling'
  | 'power'
  | 'case'
  | 'prebuilt'
  | 'peripherals';

export interface SpecItem {
  name: string;
  value: string;
}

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
  price: number;
  originalPrice?: number;
  inStock: boolean;
  stockQuantity: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  highlights: string[];
  specs: SpecItem[];
  isFeatured?: boolean;
  isPopular?: boolean;
  isNew?: boolean;
  discountPercentage?: number;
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
  avatarUrl?: string;
  role: 'CUSTOMER' | 'ADMIN';
  addresses: Address[];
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
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shippingFee: number;
  discount: number;
  totalAmount: number;
  shippingAddress: Address;
  paymentMethod: 'CARD' | 'CRYPTO' | 'CASH';
  createdAt: string;
}

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message: string;
}