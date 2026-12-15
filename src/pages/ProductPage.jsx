import { Link, useParams } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useCart } from '../context/CartContext';
import { SkeletonProduct } from '../components/Skeleton.jsx';
import { BADGE_LABELS, CATEGORIES, formatPrice, resolveAsset } from '../utils/productUtils';

export function ProductPage() {
  const { productId } = useParams();
  const { product, loading, error, reload } = useProduct(productId);
  const { addToCart, isFavorite, toggleFavorite } = useCart();

  if (loading) {
    return (
      <div aria-busy="true">
        <SkeletonProduct />
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-state" role="alert">
        <span className="error-state__icon" aria-hidden="true">
          ⚠️
        </span>
        <h1 className="error-state__title">Не удалось загрузить товар</h1>
        <p className="error-state__text">{error}</p>
        <button type="button" className="button button--primary" onClick={reload}>
          Повторить загрузку
        </button>
      </div>
    );
  }

  // API вернул null: товара с таким id нет (например, /catalog/999).
  if (!product) {
    return (
      <div className="catalog-empty">
        <span className="catalog-empty__icon" aria-hidden="true">
          📦
        </span>
        <h1 className="catalog-empty__title">Товар не найден</h1>
        <p className="catalog-empty__text">
          Товара с номером {productId} в каталоге TechPoint нет. Возможно, он закончился или
          ссылка устарела.
        </p>
        <div className="catalog-empty__actions">
          <Link className="button button--primary" to="/catalog">
            Вернуться в каталог
          </Link>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(product.id);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        {' / '}
        <Link className="breadcrumbs__link" to="/catalog">
          Каталог
        </Link>
        <span className="breadcrumbs__current">{product.title}</span>
      </nav>

      <Link className="product-page__back" to="/catalog">
        ← Назад в каталог
      </Link>

      <section
        className={product.oldPrice ? 'product-page product-page--discount' : 'product-page'}
      >
        <div className="product-page__gallery">
          {product.badge && BADGE_LABELS[product.badge] && (
            <span className={`badge badge--${product.badge} product-page__badge`}>
              {BADGE_LABELS[product.badge]}
            </span>
          )}
          <img
            className="product-page__image"
            src={resolveAsset(product.image)}
            alt={product.imageAlt}
            width="480"
            height="480"
          />
        </div>

        <div className="product-page__info">
          <p className="product-page__category">{CATEGORIES[product.category]}</p>
          <h1 className="product-page__title">{product.title}</h1>
          <p className="product-page__rating">★ Рейтинг: {product.rating.toFixed(1)} из 5</p>
          <p
            className={
              product.isAvailable
                ? 'product-page__stock'
                : 'product-page__stock product-page__stock--out'
            }
          >
            {product.isAvailable ? 'В наличии' : 'Нет в наличии — ожидаем поставку'}
          </p>
          <p className="product-page__price">
            {formatPrice(product.price)}
            {product.oldPrice && (
              <del className="product-page__old-price">{formatPrice(product.oldPrice)}</del>
            )}
          </p>
          <p className="product-page__description">{product.description}</p>

          <ul className="product-page__features">
            {product.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          <div className="product-page__actions">
            <button
              type="button"
              className="button button--primary"
              onClick={() => addToCart(product)}
              disabled={!product.isAvailable}
            >
              В корзину
            </button>
            <button
              type="button"
              className="button button--secondary product-page__favorite"
              onClick={() => toggleFavorite(product.id)}
              aria-pressed={favorite}
            >
              {favorite ? '♥ В избранном' : '♡ В избранное'}
            </button>
            <Link className="button button--secondary" to={`/order?product=${product.id}`}>
              Оставить заявку
            </Link>
          </div>
        </div>
      </section>

      <section className="product-specs">
        <table className="product-table">
          <caption className="product-table__caption">Характеристики</caption>
          <thead>
            <tr>
              <th className="product-table__head-cell" scope="col">
                Параметр
              </th>
              <th className="product-table__head-cell" scope="col">
                Значение
              </th>
            </tr>
          </thead>
          <tbody>
            {product.specs.map((spec) => (
              <tr className="product-table__row" key={spec.label}>
                <th className="product-table__cell" scope="row">
                  {spec.label}
                </th>
                <td className="product-table__cell">{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}