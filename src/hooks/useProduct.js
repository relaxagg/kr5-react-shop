import { useCallback, useEffect, useState } from 'react';
import { getProductById } from '../api/productsApi';

// Загрузка одного товара по id (для страницы товара).
// product === null после загрузки означает «товар не найден».
export function useProduct(productId) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  // Если id изменился без размонтирования страницы, сбрасываем состояние
  // прямо при рендере (рекомендованный паттерн React вместо useEffect).
  const [prevProductId, setPrevProductId] = useState(productId);
  if (prevProductId !== productId) {
    setPrevProductId(productId);
    setProduct(null);
    setLoading(true);
    setError('');
  }

  useEffect(() => {
    let cancelled = false;

    getProductById(productId)
      .then((data) => {
        if (cancelled) return;
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [productId, attempt]);

  const reload = useCallback(() => {
    setLoading(true);
    setError('');
    setAttempt((value) => value + 1);
  }, []);

  return { product, loading, error, reload };
}