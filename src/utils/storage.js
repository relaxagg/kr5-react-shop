// Безопасная работа с localStorage: приватный режим и повреждённые данные
// не должны ронять приложение (подход перенесён из КР №4, js/cart.js).

export function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage может быть недоступен (приватный режим) — молча пропускаем.
  }
}

export function removeStorageItem(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Игнорируем недоступный localStorage.
  }
}