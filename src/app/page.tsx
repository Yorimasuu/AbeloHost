'use client';

import { useProducts } from '@/features/products/model/useProducts';
import Footer from '@/widgets/footer/Footer';
import ProductList from '@/widgets/product-list/ui/ProductList';

import LoadingSpinner from '@/shared/ui/LoadingSpinner/LoadingSpinner';

import classes from '@/styles/global.module.scss';

export default function Home() {
  const { products, loading } = useProducts({ limit: 20, skip: 0 });

  return (
    <main className={classes.main_section_gap_100}>
      <div className={classes.main_section_gap_100_padding}>
        {loading && (
          <div className={classes.loadingWrapper}>
            <LoadingSpinner fullScreen size="large" />
          </div>
        )}
        {!loading && <ProductList products={products} />}
      </div>
      <Footer />
    </main>
  );
}
