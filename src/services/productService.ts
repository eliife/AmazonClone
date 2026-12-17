import { apiGet } from './api';
import { Product } from '../types/product';

type DummyProduct = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  thumbnail: string;
  images?: string[];
  brand?: string;
  reviews?: unknown[];
  discountPercentage?: number;
  stock?: number;
};

type DummyProductsResponse = {
  products: DummyProduct[];
};

export async function getProducts(): Promise<Product[]> {
  const data = await apiGet<DummyProductsResponse>('/products?limit=0');

  return data.products.map(p => ({
    id: p.id,
    title: p.title,
    price: p.price,
    description: p.description,
    category: p.category,
    image: p.thumbnail,
    rating: { rate: p.rating, count: p.reviews?.length ?? 0 },
    discountPercentage: p.discountPercentage,
    stock: p.stock,
    brand: p.brand,
    images: p.images,
  }));
}

export function getCategories(): Promise<string[]> {
  return apiGet<string[]>('/products/category-list');
}