import { StaticImageData } from 'next/image';

export type ProductId = string | number;

export type ProductType = {
  product_id: ProductId;
  title: string;
  description: string;
  price: number;
  category?: string;
  image: StaticImageData | string;
};

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductsParams {
  limit?: number;
  skip?: number;
  select?: string;
}
