import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1 className="not-found__title">Страница не найдена</h1>
      <p className="not-found__text">
        Похоже, такой страницы в магазине TechPoint нет. Возможно, ссылка устарела или в адресе
        опечатка.
      </p>
      <div className="not-found__actions">
        <Link className="button button--primary" to="/">
          На главную
        </Link>
        <Link className="button button--secondary" to="/catalog">
          В каталог
        </Link>
      </div>
    </section>
  );
}