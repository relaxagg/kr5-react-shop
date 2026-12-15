import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { BADGE_LABELS, CATEGORIES, formatPrice, resolveAsset } from '../utils/productUtils';

// Карточка товара для каталога, главной страницы и избранного.
// Логика корзины и избранного берётся из контекста, а не дублируется здесь.
export function ProductCard({ product }) {
  const { addToCart, isFavorite, toggleFavorite } = useCart();
  const favorite = isFavorite(product.id);

  const classNames = ['product-card'];
  if (product.oldPrice) classNames.push('product-card--discount');
  if (!product.isAvailable) classNames.push('product-card--unavailable');

  return (
    <article className={classNames.join(' ')}>
      {product.badge && BADGE_LABELS[product.badge] && (
        <span className={`badge badge--${product.badge} product-card__badge`}>
          {BADGE_LABELS[product.badge]}
        </span>
      )}

      <button
        type="button"
        className={
          favorite
            ? 'product-card__favorite product-card__favorite--active'
            : 'product-card__favorite'
        }
        onClick={() => toggleFavorite(product.id)}
        aria-pressed={favorite}
        aria-label={
          favorite
            ? `Убрать «${product.title}» из избранного`
            : `Добавить «${product.title}» в избранное`
        }
        title={favorite ? 'Убрать из избранного' : 'В избранное'}
      >
        {favorite ? '♥' : '♡'}
      </button>

      <img
        className="product-card__image"
        src={resolveAsset(product.image)}
        alt={product.imageAlt}
        loading="lazy"
        width="480"
        height="480"
      />

      <p className="product-card__category">{CATEGORIES[product.category]}</p>
      <h3 className="product-card__title">
        <Link className="product-card__link" to={`/catalog/${product.id}`}>
          {product.title}
        </Link>
      </h3>
      <p className="product-card__rating">★ {product.rating.toFixed(1)}</p>
      <p
        className={
          product.isAvailable
            ? 'product-card__stock'
            : 'product-card__stock product-card__stock--out'
        }
      >
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__price">
        {formatPrice(product.price)}
        {product.oldPrice && (
          <del className="product-card__old-price">{formatPrice(product.oldPrice)}</del>
        )}
      </p>

      <div className="product-card__actions">
        <Link className="button button--secondary" to={`/catalog/${product.id}`}>
          Подробнее
        </Link>
        <button
          type="button"
          className="button button--primary"
          onClick={() => addToCart(product)}
          disabled={!product.isAvailable}
        >
          В корзину
        </button>
      </div>
    </article>
  );
}