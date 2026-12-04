import { getImageUrl } from "../../../utils/assets";

import styles from "./VariantSelector.module.css";

export default function VariantSelector({
  variants = [],
  activeVariantId,
  onSelect,
  productName,
}) {
  if (variants.length === 0) {
    return null;
  }

  return (
    <div
      className={styles.selector}
      role="group"
      aria-label={`${productName} color options`}
    >
      {variants.map((variant) => {
        const isActive = variant.id === activeVariantId;

        const imageUrl = getImageUrl(
          variant.swatch ?? variant.thumbnail ?? variant.image,
        );

        return (
          <button
            key={variant.id}
            type="button"
            className={[styles.option, isActive ? styles.active : ""]
              .filter(Boolean)
              .join(" ")}
            onClick={() => onSelect(variant.id)}
            aria-pressed={isActive}
            aria-label={`${productName} — ${variant.name}`}
          >
            {imageUrl && (
              <img
                className={styles.thumbnail}
                src={imageUrl}
                alt=""
                width="18"
                height="18"
              />
            )}

            <span className={styles.label}>{variant.name}</span>
          </button>
        );
      })}
    </div>
  );
}
