export type ProductCategory = 'gpu' | 'cpu' | 'motherboard' | 'ram' | 'storage' | 'cooling' | 'prebuilt' | 'peripherals';

export interface ProductSpec {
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
  specs: ProductSpec[];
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