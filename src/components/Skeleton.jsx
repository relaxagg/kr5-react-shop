// Skeleton-заглушки на время загрузки данных API.
// Декоративные элементы скрыты от скринридеров (aria-hidden),
// страницы помечают загрузку через aria-busy.

export function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-card__image" />
      <div className="skeleton skeleton-card__line skeleton-card__line--short" />
      <div className="skeleton skeleton-card__line" />
      <div className="skeleton skeleton-card__line" />
      <div className="skeleton skeleton-card__line--price" />
      <div className="skeleton skeleton-card__button" />
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="products-grid">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}

export function SkeletonProduct() {
  return (
    <div className="skeleton-product" aria-hidden="true">
      <div className="skeleton skeleton-product__gallery" />
      <div className="skeleton-product__info">
        <div className="skeleton skeleton-product__title" />
        <div className="skeleton skeleton-product__line skeleton-product__line--short" />
        <div className="skeleton skeleton-product__line" />
        <div className="skeleton skeleton-product__line" />
        <div className="skeleton skeleton-product__price" />
        <div className="skeleton skeleton-product__actions" />
      </div>
    </div>
  );
}

export function SkeletonRow() {
  return <div className="skeleton skeleton-row" aria-hidden="true" />;
}