// Обёртка поля формы заявки: label, сам контрол (children), подсказка и ошибка.
// Ошибка связана с контролом через id `${id}-error` (aria-describedby).
// Для чекбокса контрол вкладывается внутрь label — так требует вёрстка.
export function FormField({
  id,
  label,
  error = '',
  hint = '',
  required = false,
  checkbox = false,
  children,
}) {
  return (
    <div
      className={
        checkbox ? 'order-form__field order-form__field--checkbox' : 'order-form__field'
      }
    >
      {checkbox ? (
        <label className="order-form__label" htmlFor={id}>
          {children}
          <span>
            {label}
            {required && <span className="order-form__required"> *</span>}
          </span>
        </label>
      ) : (
        <>
          <label className="order-form__label" htmlFor={id}>
            {label}
            {required && <span className="order-form__required"> *</span>}
          </label>
          {children}
        </>
      )}
      {hint && (
        <small className="order-form__hint" id={`${id}-hint`}>
          {hint}
        </small>
      )}
      {error && (
        <p className="order-form__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}