import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header.jsx';
import { Footer } from './Footer.jsx';

// Общая раскладка всех страниц: шапка, содержимое, подвал.
// При смене маршрута прокручиваем страницу наверх.
export function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <Header />
      <main id="main" className="page-main">
        {children}
      </main>
      <Footer />
    </>
  );
}