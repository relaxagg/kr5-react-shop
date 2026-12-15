// Единый API-слой приложения.
// Сейчас данные лежат в public/products.json и загружаются через fetch
// с искусственной задержкой, чтобы были видны состояния загрузки (skeleton).
//
// Чтобы подключить настоящий backend, достаточно поменять PRODUCTS_URL
// (например, на 'https://api.techpoint.example/products') и при необходимости
// формат ответа в fetchProducts — остальные файлы приложения не меняются.

const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;
const NETWORK_DELAY_MS = 400;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchProducts() {
  await delay(NETWORK_DELAY_MS);

  let response;
  try {
    response = await fetch(PRODUCTS_URL);
  } catch {
    throw new Error('Не удалось связаться с сервером. Проверьте соединение и повторите загрузку.');
  }

  if (!response.ok) {
    throw new Error(`Сервер вернул ошибку ${response.status}. Повторите загрузку чуть позже.`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Сервер вернул некорректные данные. Повторите загрузку.');
  }

  if (!Array.isArray(data)) {
    throw new Error('Формат данных каталога не распознан. Повторите загрузку.');
  }

  return data;
}

// Возвращает массив всех товаров.
export async function getProducts() {
  return fetchProducts();
}

// Возвращает товар по id или null, если такого товара нет.
export async function getProductById(productId) {
  const products = await fetchProducts();
  const id = Number(productId);
  return products.find((product) => product.id === id) ?? null;
}