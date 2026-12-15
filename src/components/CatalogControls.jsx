import { CATEGORIES, SORT_OPTIONS, pluralize } from '../utils/productUtils';

// Панель управления каталогом: поиск, категория, сортировка,
// дополнительные фильтры, счётчик найденного и сброс.
// Компонент полностью управляемый: значения и обработчики приходят из страницы.
// count === null означает, что данные ещё загружаются, и счётчик скрыт.
export function CatalogControls({ filters, onChange, onReset, count }) {
  return (
    <aside className="catalog-filters">
      <h2 className="catalog-filters__title">Фильтры</h2>
      <form className="filters-form" onSubmit={(event) => event.preventDefault()}>
        <div>
          <label className="filters-form__label" htmlFor="catalog-search">
            Поиск по названию
          </label>
          <input
            id="catalog-search"
            className="filters-form__input"
            type="search"
            value={filters.search}
            onChange={(event) => onChange('search', event.target.value)}
            placeholder="Например, Galaxy"
            autoComplete="off"
          />
        </div>

        <div>
          <label className="filters-form__label" htmlFor="catalog-category">
            Категория
          </label>
          <select
            id="catalog-category"
            className="filters-form__input"
            value={filters.category}
            onChange={(event) => onChange('category', event.target.value)}
          >
            <option value="all">Все категории</option>
            {Object.entries(CATEGORIES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="filters-form__label" htmlFor="catalog-sort">
            Сортировка
          </label>
          <select
            id="catalog-sort"
            className="filters-form__input"
            value={filters.sort}
            onChange={(event) => onChange('sort', event.target.value)}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="filters-form__fieldset">
          <legend className="filters-form__legend">Дополнительно</legend>
          <label className="filter-checkbox">
            <input
              className="filters-form__checkbox"
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(event) => onChange('inStockOnly', event.target.checked)}
            />
            Только в наличии
          </label>
          <label className="filter-checkbox">
            <input
              className="filters-form__checkbox"
              type="checkbox"
              checked={filters.favoritesOnly}
              onChange={(event) => onChange('favoritesOnly', event.target.checked)}
            />
            Только избранное
          </label>
        </fieldset>

        {count !== null && (
          <p className="catalog-products__count" role="status">
            Найдено: {count} {pluralize(count, ['товар', 'товара', 'товаров'])}
          </p>
        )}

        <button type="button" className="button button--secondary" onClick={onReset}>
          Сбросить фильтры
        </button>
      </form>
    </aside>
  );
}