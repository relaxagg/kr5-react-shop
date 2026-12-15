import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { CatalogControls } from '../components/CatalogControls.jsx';
import { ProductList } from '../components/ProductList.jsx';
import { SkeletonGrid } from '../components/Skeleton.jsx';
import { filterProducts, sortProducts } from '../utils/productUtils';

const DEFAULT_FILTERS = {
  search: '',
  category: 'all',
  sort: 'default',
  inStockOnly: false,
  favoritesOnly: false,
};

export function CatalogPage() {
  const { products, loading, error, reload } = useProducts();
  const { favorites } = useCart();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // Поиск (без учёта регистра), фильтрация и сортировка — чистые функции
  // из productUtils; useMemo пересчитывает список только при изменениях.
  const visibleProducts = useMemo(() => {
    const filtered = filterProducts(products, { ...filters, favoriteIds: favorites });
    return sortProducts(filtered, filters.sort);
  }, [products, filters, favorites]);

  function handleFilterChange(field, value) {
    setFilters((current) => ({ ...current, [field]: value }));
  }

  function handleReset() {
    setFilters(DEFAULT_FILTERS);
  }

  return (
    <div className="catalog-layout">
      <CatalogControls
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleReset}
        count={loading || error ? null : visibleProducts.length}
      />

      <section className="catalog-products" aria-busy={loading}>
        <div className="catalog-products__header">
          <h1 className="catalog-products__title">Каталог</h1>
        </div>

        {loading && <SkeletonGrid count={6} />}

        {!loading && error && (
          <div className="error-state" role="alert">
            <span className="error-state__icon" aria-hidden="true">
              ⚠️
            </span>
            <h2 className="error-state__title">Не удалось загрузить каталог</h2>
            <p className="error-state__text">{error}</p>
            <button type="button" className="button button--primary" onClick={reload}>
              Повторить загрузку
            </button>
          </div>
        )}

        {!loading && !error && visibleProducts.length === 0 && (
          <div className="catalog-empty">
            <span className="catalog-empty__icon" aria-hidden="true">
              🔍
            </span>
            <h2 className="catalog-empty__title">Ничего не найдено</h2>
            <p className="catalog-empty__text">
              {filters.search.trim()
                ? `По запросу «${filters.search.trim()}» с выбранными фильтрами товаров нет. Попробуйте изменить запрос или сбросить фильтры.`
                : 'С выбранными фильтрами товаров нет. Попробуйте сбросить фильтры.'}
            </p>
            <div className="catalog-empty__actions">
              <button type="button" className="button button--primary" onClick={handleReset}>
                Сбросить фильтры
              </button>
              <Link className="button button--secondary" to="/order">
                Оставить заявку
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && visibleProducts.length > 0 && (
          <ProductList products={visibleProducts} />
        )}
      </section>
    </div>
  );
}