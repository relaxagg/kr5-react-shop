import { useEffect, useState } from 'react';
import { ThemeContext } from './ThemeContext';
import { readJsonStorage, writeJsonStorage } from '../utils/storage';

const THEME_STORAGE_KEY = 'techpoint-theme';

// При первом визите уважаем системную настройку prefers-color-scheme,
// при последующих — сохранённый выбор пользователя.
function getInitialTheme() {
  const stored = readJsonStorage(THEME_STORAGE_KEY, null);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.body.classList.toggle('theme--dark', theme === 'dark');
    writeJsonStorage(THEME_STORAGE_KEY, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
  );
}