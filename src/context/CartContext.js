import { createContext, useContext } from 'react';

// Контекст корзины и избранного. Провайдер — в CartProvider.jsx.
export const CartContext = createContext(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен вызываться внутри CartProvider');
  }
  return context;
}