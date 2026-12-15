import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { ProductList } from '../components/ProductList.jsx';
import { SkeletonGrid } from '../components/Skeleton.jsx';
import { resolveAsset, sortProducts } from '../utils/productUtils';

const ADVANTAGES = [
  {
    icon: '🔍',
    title: 'Проверка перед продажей',
    text: 'Каждый смартфон проходит диагностику по 25 пунктам до попадания в каталог.',
  },
  {
    icon: '🛡️',
    title: 'Гарантия 30 дней',
    text: 'Если что-то пойдёт не так, обменяем товар или вернём деньги без споров.',
  },
  {
    icon: '🚚',
    title: 'Быстрая доставка',
    text: 'Доставим по городу за день, в остальные регионы — транспортной компанией.',
  },
  {
    icon: '💳',
    title: 'Удобная оплата',
    text: 'Картой, наличными или в рассрочку — выбирайте способ при оформлении заявки.',
  },
];

const POPULAR_COUNT = 3;

export function HomePage() {
  const { products, loading, error, reload } = useProducts();

  // Популярные товары — топ по рейтингу из того же источника данных,
  // что и каталог (без дублирования массива товаров).
  const popularProducts = useMemo(
    () => sortProducts(products, 'rating').slice(0, POPULAR_COUNT),
    [products],
  );

  return (
    <>
      <section className="hero">
        <div>
          <p className="hero__label">Магазин техники TechPoint</p>
          <h1 className="hero__title">
            Смартфоны и гаджеты <span className="hero__accent">с проверкой и гарантией</span>
          </h1>
          <p className="hero__text">
            Подбираем лучшие модели Samsung, Xiaomi, POCO и Honor: честные цены, диагностика
            перед продажей и гарантия 30 дней на каждый товар.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/catalog">
              Перейти в каталог
            </Link>
            <Link className="button button--ghost" to="/order">
              Оставить заявку
            </Link>
          </div>
        </div>
        <img
          className="hero__image"
          src={resolveAsset('images/s23-ultra-480.webp')}
          alt="Смартфон Samsung Galaxy S23 Ultra, цвет графит"
          width="480"
          height="480"
        />
      </section>

      <section className="section">
        <h2 className="section__title">Почему выбирают TechPoint</h2>
        <ul className="advantages-list">
          {ADVANTAGES.map((advantage) => (
            <li className="advantages-list__item" key={advantage.title}>
              <span className="advantages-list__icon" aria-hidden="true">
                {advantage.icon}
              </span>
              <strong className="advantages-list__title">{advantage.title}</strong>
              <p className="advantages-list__text">{advantage.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-busy={loading}>
        <div className="catalog-products__header">
          <h2 className="catalog-products__title">Популярные товары</h2>
          <Link to="/catalog">Смотреть весь каталог →</Link>
        </div>

        {loading && <SkeletonGrid count={POPULAR_COUNT} />}

        {!loading && error && (
          <div className="error-state" role="alert">
            <span className="error-state__icon" aria-hidden="true">
              ⚠️
            </span>
            <h3 className="error-state__title">Не удалось загрузить товары</h3>
            <p className="error-state__text">{error}</p>
            <button type="button" className="button button--primary" onClick={reload}>
              Повторить загрузку
            </button>
          </div>
        )}

        {!loading && !error && <ProductList products={popularProducts} />}
      </section>

      <aside className="aside-info">
        <h2 className="aside-info__title">Не нашли нужную модель?</h2>
        <p className="aside-info__text">
          Оставьте заявку — подскажем, когда товар появится, или подберём аналог.{' '}
          <Link to="/order">Оформить заявку</Link>.
        </p>
      </aside>
    </>
  );
}