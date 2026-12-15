import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { FormField } from '../components/FormField.jsx';
import { validators, validateOrderForm } from '../utils/formValidation';
import { readJsonStorage, writeJsonStorage, removeStorageItem } from '../utils/storage';

const DRAFT_STORAGE_KEY = 'techpoint-order-draft';
const SUBMIT_DELAY_MS = 1000;

const EMPTY_VALUES = {
  name: '',
  email: '',
  phone: '',
  product: '',
  comment: '',
  agreement: false,
};

// Черновик из localStorage мог быть повреждён — приводим к безопасному виду.
function sanitizeDraft(stored) {
  if (!stored || typeof stored !== 'object') return EMPTY_VALUES;
  return {
    name: typeof stored.name === 'string' ? stored.name : '',
    email: typeof stored.email === 'string' ? stored.email : '',
    phone: typeof stored.phone === 'string' ? stored.phone : '',
    product: typeof stored.product === 'string' ? stored.product : '',
    comment: typeof stored.comment === 'string' ? stored.comment : '',
    agreement: stored.agreement === true,
  };
}

function controlClass(base, hasError) {
  return hasError ? `${base} order-form__input--invalid` : base;
}

export function OrderPage() {
  const { products, loading, error, reload } = useProducts();
  const [searchParams] = useSearchParams();

  // Восстановление черновика при монтировании; предвыбор товара
  // из query-параметра /order?product=ID имеет приоритет над черновиком.
  const [values, setValues] = useState(() => {
    const draft = sanitizeDraft(readJsonStorage(DRAFT_STORAGE_KEY, null));
    const queryProduct = searchParams.get('product') ?? '';
    return /^\d+$/.test(queryProduct) ? { ...draft, product: queryProduct } : draft;
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const timerRef = useRef(null);

  // Если после загрузки списка выбранный id оказался несуществующим
  // (например, /order?product=999), сбрасываем выбор товара.
  useEffect(() => {
    if (loading) return;
    setValues((current) => {
      if (current.product === '') return current;
      const exists = products.some((product) => String(product.id) === current.product);
      return exists ? current : { ...current, product: '' };
    });
  }, [loading, products]);

  // Черновик сохраняется при каждом изменении формы (кроме экрана успеха).
  useEffect(() => {
    if (success) return;
    writeJsonStorage(DRAFT_STORAGE_KEY, values);
  }, [values, success]);

  // Таймер имитации отправки не должен пережить размонтирование страницы.
  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleChange(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setSuccess('');
    // Ошибка исчезает сразу, как только поле исправлено.
    setErrors((current) => {
      if (!current[field]) return current;
      const message = validators[field](value);
      const next = { ...current };
      if (message) {
        next[field] = message;
      } else {
        delete next[field];
      }
      return next;
    });
  }

  function handleReset() {
    setValues(EMPTY_VALUES);
    setErrors({});
    setSuccess('');
    removeStorageItem(DRAFT_STORAGE_KEY);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validateOrderForm(values);
    setErrors(nextErrors);
    const errorFields = Object.keys(nextErrors);
    if (errorFields.length > 0) {
      document.getElementById(`order-${errorFields[0]}`)?.focus();
      return;
    }

    const productTitle =
      products.find((product) => String(product.id) === values.product)?.title ?? '';

    setSubmitting(true);
    timerRef.current = setTimeout(() => {
      setSubmitting(false);
      setValues(EMPTY_VALUES);
      setErrors({});
      removeStorageItem(DRAFT_STORAGE_KEY);
      setSuccess(
        `Заявка на «${productTitle}» успешно подготовлена! Это учебная форма: данные не отправляются на сервер. В реальном магазине менеджер связался бы с вами для подтверждения.`,
      );
    }, SUBMIT_DELAY_MS);
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <>
      <section className="section">
        <h1 className="section__title">Оформление заявки</h1>
        <p className="section__text">
          Заполните форму — мы подготовим товар к выдаче и свяжемся с вами. Черновик формы
          сохраняется автоматически и восстановится после перезагрузки страницы.
        </p>
      </section>

      <div className="order-layout">
        <form className="order-form order-form--page" onSubmit={handleSubmit} noValidate>
          {hasErrors && (
            <p className="order-form__summary order-form__summary--error" role="alert">
              Проверьте правильность заполнения полей.
            </p>
          )}

          <FormField id="order-name" label="Ваше имя" required error={errors.name}>
            <input
              id="order-name"
              className={controlClass('order-form__input', errors.name)}
              type="text"
              value={values.name}
              onChange={(event) => handleChange('name', event.target.value)}
              placeholder="Иван Иванов"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'order-name-error' : undefined}
            />
          </FormField>

          <FormField id="order-email" label="E-mail" required error={errors.email}>
            <input
              id="order-email"
              className={controlClass('order-form__input', errors.email)}
              type="email"
              value={values.email}
              onChange={(event) => handleChange('email', event.target.value)}
              placeholder="example@mail.ru"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'order-email-error' : undefined}
            />
          </FormField>

          <FormField
            id="order-phone"
            label="Телефон"
            required
            error={errors.phone}
            hint="Формат: +7 (900) 000-00-00"
          >
            <input
              id="order-phone"
              className={controlClass('order-form__input', errors.phone)}
              type="tel"
              value={values.phone}
              onChange={(event) => handleChange('phone', event.target.value)}
              placeholder="+7 (900) 000-00-00"
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'order-phone-error' : 'order-phone-hint'}
            />
          </FormField>

          <FormField
            id="order-product"
            label="Товар"
            required
            error={errors.product}
            hint={error ? 'Список товаров не загрузился. Повторите загрузку.' : ''}
          >
            <select
              id="order-product"
              className={controlClass('order-form__select', errors.product)}
              value={values.product}
              onChange={(event) => handleChange('product', event.target.value)}
              aria-invalid={Boolean(errors.product)}
              aria-describedby={errors.product ? 'order-product-error' : undefined}
            >
              <option value="">{loading ? 'Загрузка товаров…' : 'Выберите товар'}</option>
              {products.map((product) => (
                <option key={product.id} value={String(product.id)}>
                  {product.title}
                  {product.isAvailable ? '' : ' — нет в наличии'}
                </option>
              ))}
            </select>
          </FormField>

          {error && (
            <p className="order-form__field">
              <button type="button" className="button button--secondary" onClick={reload}>
                Повторить загрузку товаров
              </button>
            </p>
          )}

          <FormField
            id="order-comment"
            label="Комментарий"
            error={errors.comment}
            hint="Необязательно, до 1000 символов"
          >
            <textarea
              id="order-comment"
              className={controlClass('order-form__textarea', errors.comment)}
              value={values.comment}
              onChange={(event) => handleChange('comment', event.target.value)}
              rows={4}
              placeholder="Например: позвонить после 18:00"
              aria-invalid={Boolean(errors.comment)}
              aria-describedby={errors.comment ? 'order-comment-error' : 'order-comment-hint'}
            />
          </FormField>

          <FormField
            id="order-agreement"
            label="Согласен на обработку учебных данных"
            required
            checkbox
            error={errors.agreement}
          >
            <input
              id="order-agreement"
              className="order-form__checkbox"
              type="checkbox"
              checked={values.agreement}
              onChange={(event) => handleChange('agreement', event.target.checked)}
              aria-invalid={Boolean(errors.agreement)}
              aria-describedby={errors.agreement ? 'order-agreement-error' : undefined}
            />
          </FormField>

          <div className="order-form__actions">
            <button type="submit" className="button button--primary" disabled={submitting}>
              {submitting ? 'Отправка…' : 'Отправить заявку'}
            </button>
            <button
              type="button"
              className="button button--secondary"
              onClick={handleReset}
              disabled={submitting}
            >
              Очистить форму
            </button>
          </div>

          {success && (
            <p className="order-success" role="status">
              {success}
            </p>
          )}
        </form>

        <aside className="order-steps">
          <h2 className="order-steps__title">Как это работает</h2>
          <ol className="order-steps__list">
            <li className="order-steps__item">Выберите товар из каталога или списка в форме.</li>
            <li className="order-steps__item">Укажите контакты — мы подтвердим наличие.</li>
            <li className="order-steps__item">Заберите заказ в магазине или закажите доставку.</li>
            <li className="order-steps__item">Проверьте товар при получении: гарантия 30 дней.</li>
          </ol>
        </aside>
      </div>
    </>
  );
}