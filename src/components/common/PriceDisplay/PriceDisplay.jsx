import { formatCurrency } from "../../../utils/pricing";

import styles from "./PriceDisplay.module.css";

export default function PriceDisplay({
  price,
  compareAtPrice,
  billingInterval = null,
  variant = "card",
  orientation = "vertical",
  showFree = true,
}) {
  const hasDiscount = compareAtPrice != null && compareAtPrice > price;

  const suffix = billingInterval === "month" ? "/mo" : "";

  const formattedPrice =
    price === 0 && showFree ? "FREE" : `${formatCurrency(price)}${suffix}`;

  return (
    <div
      className={[
        styles.priceDisplay,
        styles[variant],
        styles[orientation],
      ].join(" ")}
    >
      {hasDiscount && (
        <del
          className={styles.compareAtPrice}
          aria-label={`Original price: ${formatCurrency(compareAtPrice)}${suffix}`}
        >
          {formatCurrency(compareAtPrice)}
          {suffix}
        </del>
      )}

      <span
        className={styles.price}
        aria-label={`Current price: ${formattedPrice}`}
      >
        {formattedPrice}
      </span>
    </div>
  );
}
