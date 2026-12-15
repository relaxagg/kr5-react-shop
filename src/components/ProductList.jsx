import { ProductCard } from './ProductCard.jsx';

// Сетка карточек товаров. Ключ — стабильный id товара.
export function ProductList({ products }) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}