import { categoriesConfig, CategoryConfig, ProductCategory } from './categories';

export const getCategoryConfig = (categoryId: string): CategoryConfig | null => {
  const validCategory = Object.values(ProductCategory).find(
    (cat) => cat === categoryId.toLowerCase()
  ) as ProductCategory;

  return validCategory ? categoriesConfig[validCategory] : null;
};

export const getCategoryNameRu = (categoryId: string): string => {
  const config = getCategoryConfig(categoryId);
  return config?.nameRu || categoryId;
};

export const getCategoryColor = (categoryId: string): string => {
  const config = getCategoryConfig(categoryId);
  return config?.color || '#6c757d';
};

export const getCategoryBgColor = (categoryId: string): string => {
  const config = getCategoryConfig(categoryId);
  return config?.bgColor || 'rgba(108, 117, 125, 0.1)';
};

export const getCategoryTextColor = (categoryId: string): string => {
  const config = getCategoryConfig(categoryId);
  return config?.textColor || '#6c757d';
};
