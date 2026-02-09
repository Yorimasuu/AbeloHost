import { ProductType } from '../products/types';
import { Product as DummyJsonProduct } from '../products/types';

export const adaptProductFromDummyJson = (product: DummyJsonProduct): ProductType => {
  return {
    product_id: product.id,
    title: product.title,
    description: product.description,
    price: product.price,
    category: product.category,
    image: product.thumbnail || product.images[0] || '',
  };
};

export const adaptProductsFromDummyJson = (products: DummyJsonProduct[]): ProductType[] => {
  return products.map(adaptProductFromDummyJson);
};
