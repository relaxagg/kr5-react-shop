// Вспомогательные функции для работы с товарами (перенесены из КР №4, js/data.js).

export const CATEGORIES = {
  phones: 'Смартфоны',
  headphones: 'Наушники',
  accessories: 'Аксессуары',
};

export const BADGE_LABELS = {
  sale: 'Скидка',
  hit: 'Хит',
  new: 'Новинка',
};

export const SORT_OPTIONS = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'price-desc', label: 'Сначала дороже' },
  { value: 'title', label: 'По названию (А–Я)' },
  { value: 'rating', label: 'По рейтингу' },
];

export function formatPrice(value) {
  return value.toLocaleString('ru-RU') + ' ₽';
}

// pluralize(3, ['товар', 'товара', 'товаров']) -> 'товара'
export function pluralize(count, forms) {
  const tens = count % 100;
  const units = count % 10;
  if (tens > 10 && tens < 20) return forms[2];
  if (units === 1) return forms[0];
  if (units >= 2 && units <= 4) return forms[1];
  return forms[2];
}

// Пути к картинкам в products.json относительные ('images/xxx.webp').
// Функция добавляет base Vite, чтобы пути работали и на dev-сервере,
// и после сборки с любым значением base (например, для GitHub Pages).
export function resolveAsset(path) {
  return `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`;
}

// Фильтрация каталога: поиск по названию без учёта регистра, категория,
// наличие и избранное. Исходный массив не изменяется.
export function filterProducts(products, filters) {
  const query = filters.search.trim().toLowerCase();
  return products.filter((product) => {
    if (query && !product.title.toLowerCase().includes(query)) return false;
    if (filters.category !== 'all' && product.category !== filters.category) return false;
    if (filters.inStockOnly && !product.isAvailable) return false;
    if (filters.favoritesOnly && !filters.favoriteIds.includes(product.id)) return false;
    return true;
  });
}

// Сортировка применяется к копии массива.
export function sortProducts(products, sortKey) {
  const sorted = [...products];
  switch (sortKey) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'title':
      return sorted.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}