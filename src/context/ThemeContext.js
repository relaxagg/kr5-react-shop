import { createContext, useContext } from 'react';

// Контекст темы оформления. Провайдер — в ThemeProvider.jsx.
export const ThemeContext = createContext(null);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme должен вызываться внутри ThemeProvider');
  }
  return context;
}