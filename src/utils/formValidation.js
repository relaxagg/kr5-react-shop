// Правила валидации формы заявки (перенесены и адаптированы из КР №4, js/validation.js).
// Каждый валидатор возвращает строку ошибки или пустую строку, если поле корректно.

export const validators = {
  name(value) {
    const trimmed = value.trim();
    if (trimmed === '') return 'Введите имя.';
    if (trimmed.length < 2) return 'Имя должно быть не короче двух символов.';
    if (!/^[a-zA-Zа-яА-ЯёЁ\s-]+$/.test(trimmed)) {
      return 'Имя может содержать только буквы, пробелы и дефис.';
    }
    return '';
  },

  email(value) {
    const trimmed = value.trim();
    if (trimmed === '') return 'Введите e-mail.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      return 'E-mail указан с ошибкой. Пример: example@mail.ru';
    }
    return '';
  },

  phone(value) {
    const trimmed = value.trim();
    if (trimmed === '') return 'Введите телефон.';
    if (!/^[+\d\s()-]+$/.test(trimmed)) {
      return 'Телефон может содержать только цифры, пробелы, скобки, дефисы и «+».';
    }
    const digits = trimmed.replace(/\D/g, '');
    // РФ: 11 цифр, начиная с 7 или 8 (+7 … / 8 …), либо 10 цифр без кода страны.
    const valid =
      (digits.length === 11 && /^[78]/.test(digits)) ||
      (digits.length === 10 && /^9/.test(digits));
    if (!valid) return 'Телефон указан с ошибкой. Формат: +7 (900) 000-00-00';
    return '';
  },

  product(value) {
    return value === '' ? 'Выберите товар из списка.' : '';
  },

  comment(value) {
    if (value.length > 1000) return 'Комментарий не должен превышать 1000 символов.';
    return '';
  },

  agreement(checked) {
    return checked ? '' : 'Подтвердите согласие на обработку учебных данных.';
  },
};

// Проверяет всю форму целиком. Возвращает объект { поле: текст ошибки },
// содержащий только некорректные поля.
export function validateOrderForm(values) {
  const errors = {};
  for (const [field, validate] of Object.entries(validators)) {
    const message = validate(values[field]);
    if (message) errors[field] = message;
  }
  return errors;
}