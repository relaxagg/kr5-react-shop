import { useCallback, useEffect, useState } from 'react';
import { getProductById } from '../api/productsApi';

// Загрузка одного товара по id (для страницы товара).
// product === null после загрузки означает «товар не найден».
export function useProduct(productId) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setProduct(null);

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

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  return { product, loading, error, reload };
}