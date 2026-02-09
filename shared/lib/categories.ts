export enum ProductCategory {
  BEAUTY = 'beauty',
  FRAGRANCES = 'fragrances',
  FURNITURE = 'furniture',
  GROCERIES = 'groceries',
}

export interface CategoryConfig {
  id: ProductCategory;
  nameRu: string;
  nameEn: string;
  color: string;
  bgColor: string;
  textColor: string;
  icon?: string;
}

export const categoriesConfig: Record<ProductCategory, CategoryConfig> = {
  [ProductCategory.BEAUTY]: {
    id: ProductCategory.BEAUTY,
    nameRu: 'Красота',
    nameEn: 'Beauty',
    color: '#FF6B8B',
    bgColor: 'rgba(255, 107, 139, 0.1)',
    textColor: '#D63384',
  },
  [ProductCategory.FRAGRANCES]: {
    id: ProductCategory.FRAGRANCES,
    nameRu: 'Ароматы',
    nameEn: 'Fragrances',
    color: '#4D96FF',
    bgColor: 'rgba(77, 150, 255, 0.1)',
    textColor: '#0D6EFD',
  },
  [ProductCategory.FURNITURE]: {
    id: ProductCategory.FURNITURE,
    nameRu: 'Мебель',
    nameEn: 'furniture',
    color: '#6BCF7F',
    bgColor: 'rgba(107, 207, 127, 0.1)',
    textColor: '#198754',
  },
  [ProductCategory.GROCERIES]: {
    id: ProductCategory.GROCERIES,
    nameRu: 'Продукты',
    nameEn: 'Groceries',
    color: '#FFC107',
    bgColor: 'rgba(255, 193, 7, 0.1)',
    textColor: '#FFC107',
  },
};
