import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProducts } from '../hooks/useProducts';
import { SkeletonRow } from '../components/Skeleton.jsx';
import { formatPrice, pluralize, resolveAsset } from '../utils/productUtils';

// Совпадает с ограничением количества в CartProvider.
const MAX_QUANTITY = 99;

export function CartPage() {
  const {
    cart,
    cartCount,
    promo,
    promoRate,
    setQuantity,
    removeFromCart,
    clearCart,
    applyPromo,
  } = useCart();
  const { products, loading, error, reload } = useProducts();

  const [promoInput, setPromoInput] = useState(promo);
  const [promoMessage, setPromoMessage] = useState(
    promo ? { ok: true, message: `Промокод ${promo} применён.` } : null,
  );

  if (cart.length === 0) {
    return (
      <div className="catalog-empty">
        <span className="catalog-empty__icon" aria-hidden="true">
          🛒
        </span>
        <h1 className="catalog-empty__title">Корзина пуста</h1>
        <p className="catalog-empty__text">
          Добавьте товары из каталога — они появятся здесь и сохранятся даже после перезагрузки
          страницы.
        </p>
        <div className="catalog-empty__actions">
          <Link className="button button--primary" to="/catalog">
            Перейти в каталог
          </Link>
        </div>
      </div>
    );
  }

  // Позиции корзины хранят только id и количество — данные товаров берём из API.
  const items = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.id),
    }))
    .filter((item) => item.product);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = Math.round(subtotal * promoRate);
  const total = subtotal - discount;

  function handlePromoSubmit(event) {
    event.preventDefault();
    const result = applyPromo(promoInput);
    setPromoMessage(result);
    if (result.ok) setPromoInput(promoInput.trim().toUpperCase());
  }

  return (
    <>
      <div className="cart-page__header">
        <h1 className="cart-page__title">Корзина</h1>
        <p className="cart-page__count">
          {cartCount} {pluralize(cartCount, ['товар', 'товара', 'товаров'])}
        </p>
      </div>

      <div className="cart-layout">
        <section aria-busy={loading} aria-label="Товары в корзине">
          {loading && (
            <div className="cart-items">
              {cart.map((item) => (
                <SkeletonRow key={item.id} />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="error-state" role="alert">
              <span className="error-state__icon" aria-hidden="true">
                ⚠️
              </span>
              <h2 className="error-state__title">Не удалось загрузить товары</h2>
              <p className="error-state__text">{error}</p>
              <button type="button" className="button button--primary" onClick={reload}>
                Повторить загрузку
              </button>
            </div>
          )}

          {!loading && !error && (
            <ul className="cart-items">
              {items.map((item) => (
                <li className="cart-item" key={item.id}>
                  <img
                    className="cart-item__image"
                    src={resolveAsset(item.product.image)}
                    alt={item.product.imageAlt}
                    loading="lazy"
                    width="96"
                    height="96"
                  />
                  <div className="cart-item__info">
                    <Link className="cart-item__title" to={`/catalog/${item.id}`}>
                      {item.product.title}
                    </Link>
                    <p className="cart-item__price">{formatPrice(item.product.price)} за шт.</p>
                  </div>
                  <div className="cart-item__controls">
                    <button
                      type="button"
                      className="button button--secondary qty-button"
                      onClick={() => setQuantity(item.id, item.quantity - 1)}
                      aria-label={`Уменьшить количество «${item.product.title}»`}
                    >
                      −
                    </button>
                    <span className="cart-item__quantity">{item.quantity}</span>
                    <button
                      type="button"
                      className="button button--secondary qty-button"
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= MAX_QUANTITY}
                      aria-label={`Увеличить количество «${item.product.title}»`}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item__sum">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                  <button
                    type="button"
                    className="cart-item__remove"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Удалить «${item.product.title}» из корзины`}
                    title="Удалить из корзины"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="cart-summary">
          <h2 className="cart-summary__title">Итого</h2>
          <p className="cart-summary__row">
            <span>Товары ({cartCount} шт.)</span>
            <span>{formatPrice(subtotal)}</span>
          </p>
          {promoRate > 0 && (
            <p className="cart-summary__row cart-summary__row--discount">
              <span>
                Скидка {promo} ({Math.round(promoRate * 100)}%)
              </span>
              <span>−{formatPrice(discount)}</span>
            </p>
          )}
          <p className="cart-summary__row cart-summary__row--total">
            <span>К оплате</span>
            <span>{formatPrice(total)}</span>
          </p>

          <form className="promo-form" onSubmit={handlePromoSubmit}>
            <label className="promo-form__label" htmlFor="promo-code">
              Промокод
            </label>
            <div className="promo-form__row">
              <input
                id="promo-code"
                className="promo-form__input"
                type="text"
                value={promoInput}
                onChange={(event) => setPromoInput(event.target.value)}
                placeholder="TECH10"
                autoComplete="off"
              />
              <button type="submit" className="button button--secondary">
                Применить
              </button>
            </div>
            <p
              className={
                promoMessage
                  ? `promo-message promo-message--${promoMessage.ok ? 'ok' : 'error'}`
                  : 'promo-message'
              }
              role="status"
            >
              {promoMessage ? promoMessage.message : ''}
            </p>
          </form>

          <div className="cart-summary__actions">
            <Link className="button button--primary" to="/order">
              Оформить заявку
            </Link>
            <button type="button" className="button button--secondary" onClick={clearCart}>
              Очистить корзину
            </button>
          </div>
          <p className="cart-summary__hint">
            Учебные промокоды: TECH10 — скидка 10%, STUDENT15 — скидка 15%. Пустой код сбрасывает
            скидку.
          </p>
        </aside>
      </div>
    </>
  );
}