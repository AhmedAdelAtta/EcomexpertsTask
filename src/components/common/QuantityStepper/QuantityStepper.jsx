import styles from "./QuantityStepper.module.css";

export default function QuantityStepper({
  quantity = 0,
  min = 0,
  max = Infinity,
  onIncrement,
  onDecrement,
  variant = "card",
  label = "Product",
}) {
  const canDecrement = quantity > min;
  const canIncrement = quantity < max;

  return (
    <div
      className={`${styles.stepper} ${styles[variant]}`}
      role="group"
      aria-label={`${label} quantity`}
    >
      <button
        type="button"
        className={styles.control}
        disabled={!canDecrement}
        onClick={onDecrement}
        aria-label={`Decrease ${label} quantity`}
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M4 8h8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <span className={styles.quantity} aria-live="polite" aria-atomic="true">
        {quantity}
      </span>

      <button
        type="button"
        className={styles.control}
        disabled={!canIncrement}
        onClick={onIncrement}
        aria-label={`Increase ${label} quantity`}
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M4 8h8M8 4v8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
