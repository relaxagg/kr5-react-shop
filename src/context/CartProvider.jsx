import { useEffect, useState } from 'react';
import { CartContext } from './CartContext';
import { readJsonStorage, writeJsonStorage } from '../utils/storage';

// Ключи localStorage и промокоды перенесены из КР №4 (js/cart.js).
const CART_STORAGE_KEY = 'techpoint-cart';
const FAVORITES_STORAGE_KEY = 'techpoint-favorites';
const PROMO_STORAGE_KEY = 'techpoint-promo';

export const PROMO_CODES = {
  TECH10: 0.10,
  STUDENT15: 0.15,
};

const MAX_QUANTITY = 99;

// Данные из localStorage могли быть повреждены — приводим их к безопасному виду.
function sanitizeCart(stored) {
  if (!Array.isArray(stored)) return [];
  return stored
    .filter(
      (item) =>
        item &&
        Number.isInteger(item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    )
    .map((item) => ({ id: item.id, quantity: Math.min(item.quantity, MAX_QUANTITY) }));
}

function sanitizeFavorites(stored) {
  if (!Array.isArray(stored)) return [];
  return stored.filter((id) => Number.isInteger(id));
}

function sanitizePromo(stored) {
  return typeof stored === 'string' && PROMO_CODES[stored] ? stored : '';
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => sanitizeCart(readJsonStorage(CART_STORAGE_KEY, [])));
  const [favorites, setFavorites] = useState(() =>
    sanitizeFavorites(readJsonStorage(FAVORITES_STORAGE_KEY, [])),
  );
  const [promo, setPromo] = useState(() => sanitizePromo(readJsonStorage(PROMO_STORAGE_KEY, '')));

  // Синхронизация состояния с localStorage: корзина, избранное и промокод
  // переживают перезагрузку страницы.
  useEffect(() => {
    writeJsonStorage(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    writeJsonStorage(FAVORITES_STORAGE_KEY, favorites);
  }, [favorites]);

  useEffect(() => {
    writeJsonStorage(PROMO_STORAGE_KEY, promo);
  }, [promo]);

  function addToCart(product, quantity = 1) {
    if (!product || !product.isAvailable) return;
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, MAX_QUANTITY) }
            : item,
        );
      }
      return [...current, { id: product.id, quantity: Math.min(quantity, MAX_QUANTITY) }];
    });
  }

  function setQuantity(productId, quantity) {
    setCart((current) => {
      if (quantity <= 0) return current.filter((item) => item.id !== productId);
      return current.map((item) =>
        item.id === productId ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) } : item,
      );
    });
  }

  function removeFromCart(productId) {
    setCart((current) => current.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCart([]);
  }

  function isFavorite(productId) {
    return favorites.includes(productId);
  }

  function toggleFavorite(productId) {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }

  // Возвращает { ok, message } для вывода на странице корзины (без alert).
  function applyPromo(code) {
    const normalized = code.trim().toUpperCase();
    if (normalized === '') {
      setPromo('');
      return { ok: true, message: 'Промокод сброшен.' };
    }
    if (PROMO_CODES[normalized]) {
      setPromo(normalized);
      return {
        ok: true,
        message: `Промокод ${normalized} применён: скидка ${Math.round(PROMO_CODES[normalized] * 100)}%.`,
      };
    }
    return { ok: false, message: 'Такого промокода нет. Попробуйте TECH10.' };
  }

  const value = {
    cart,
    favorites,
    promo,
    promoRate: promo ? PROMO_CODES[promo] : 0,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    addToCart,
    setQuantity,
    removeFromCart,
    clearCart,
    isFavorite,
    toggleFavorite,
    applyPromo,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}