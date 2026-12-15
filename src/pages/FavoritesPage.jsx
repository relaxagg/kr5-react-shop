import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProducts } from '../hooks/useProducts';
import { ProductList } from '../components/ProductList.jsx';
import { SkeletonGrid } from '../components/Skeleton.jsx';
import { pluralize } from '../utils/productUtils';

export function FavoritesPage() {
  const { favorites } = useCart();
  const { products, loading, error, reload } = useProducts();

  const favoriteProducts = products.filter((product) => favorites.includes(product.id));

  return (
    <section className="section" aria-busy={loading}>
      <div className="catalog-products__header">
        <h1 className="catalog-products__title">Избранное</h1>
        {!loading && !error && (
          <p className="catalog-products__count">
            {favoriteProducts.length}{' '}
            {pluralize(favoriteProducts.length, ['товар', 'товара', 'товаров'])}
          </p>
        )}
      </div>

      {loading && <SkeletonGrid count={3} />}

      {!loading && error && (
        <div className="error-state" role="alert">
          <span className="error-state__icon" aria-hidden="true">
            ⚠️
          </span>
          <h2 className="error-state__title">Не удалось загрузить избранное</h2>
          <p className="error-state__text">{error}</p>
          <button type="button" className="button button--primary" onClick={reload}>
            Повторить загрузку
          </button>
        </div>
      )}

      {!loading && !error && favoriteProducts.length === 0 && (
        <div className="catalog-empty">
          <span className="catalog-empty__icon" aria-hidden="true">
            ♡
          </span>
          <h2 className="catalog-empty__title">В избранном пока пусто</h2>
          <p className="catalog-empty__text">
            Нажимайте на сердечко на карточке товара, чтобы сохранять понравившиеся модели.
            Список хранится в браузере и не пропадёт после перезагрузки.
          </p>
          <div className="catalog-empty__actions">
            <Link className="button button--primary" to="/catalog">
              Перейти в каталог
            </Link>
          </div>
        </div>
      )}

      {!loading && !error && favoriteProducts.length > 0 && (
        <ProductList products={favoriteProducts} />
      )}
    </section>
  );
}