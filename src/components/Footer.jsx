import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__column">
          <p className="site-footer__logo">TechPoint</p>
          <p className="site-footer__text">
            Смартфоны и гаджеты с проверкой перед продажей и гарантией 30 дней.
          </p>
        </div>
        <nav className="site-footer__column" aria-label="Навигация в футере">
          <h2 className="site-footer__title">Разделы</h2>
          <ul className="site-footer__list">
            <li>
              <Link className="site-footer__link" to="/catalog">
                Каталог
              </Link>
            </li>
            <li>
              <Link className="site-footer__link" to="/favorites">
                Избранное
              </Link>
            </li>
            <li>
              <Link className="site-footer__link" to="/cart">
                Корзина
              </Link>
            </li>
            <li>
              <Link className="site-footer__link" to="/order">
                Оформить заявку
              </Link>
            </li>
          </ul>
        </nav>
        <div className="site-footer__column">
          <h2 className="site-footer__title">Связаться</h2>
          <p className="site-footer__text">+7 (900) 000-00-00</p>
          <p className="site-footer__text">info@techpoint.example</p>
          <p className="site-footer__text">Ежедневно 10:00–20:00</p>
        </div>
      </div>
      <p className="site-footer__bottom">
        © 2026 TechPoint. Учебный проект по дисциплине «Фронтенд и бэкенд разработка». Цены
        указаны для примера.
      </p>
    </footer>
  );
}