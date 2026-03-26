export interface Product {
  id?: string;
  name: string;
  sku: string;
  category: { id: string; name: string };
  price: number;
  original_price: number;
  discount: number;
  rating: number;
  total_reviews: number;
  description: string;
  images: string[];
  specifications: { key: string; value: string }[];
  attributes: { name: string; values: string[] }[];
  variants: ProductVariant[];
  is_active: boolean;
  is_featured: boolean;
  created_at: any;
}

export interface ProductVariant {
  id: string;
  attributes: Record<string, string>;
  price: number;
  stock: number;
  image: string;
}
