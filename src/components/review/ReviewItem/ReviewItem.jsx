import { useBundle } from "../../../hooks/useBundle";
import { getImageUrl } from "../../../utils/assets";

import QuantityStepper from "../../common/QuantityStepper/QuantityStepper";
import PriceDisplay from "../../common/PriceDisplay/PriceDisplay";
import Icon from "../../common/Icon/Icon";

import styles from "./ReviewItem.module.css";

export default function ReviewItem({ item, showVariant = false }) {
  const { incrementQuantity, decrementQuantity } = useBundle();

  const imageUrl = getImageUrl(item.image);

  const label = item.variantName
    ? `${item.name} — ${item.variantName}`
    : item.name;

  const isPlan = item.billingInterval === "month";

  if (isPlan) {
    return (
      <li className={styles.planRow}>
        <div className={styles.planBrand}>
          <Icon name="shield" size={24} className={styles.planIcon} />

          <span className={styles.planName}>
            Cam <strong>Unlimited</strong>
          </span>
        </div>

        <PriceDisplay
          price={item.total}
          compareAtPrice={item.originalTotal}
          billingInterval={item.billingInterval}
          variant="review"
        />
      </li>
    );
  }

  return (
    <li className={styles.row}>
      <div className={styles.product}>
        <div className={styles.thumbnail}>
          {imageUrl && <img src={imageUrl} alt="" width="40" height="40" />}
        </div>

        <div className={styles.productInfo}>
          <span className={styles.name}>
            {item.name}
            {item.required ? " (Required)" : ""}
          </span>

          {showVariant && item.variantName && (
            <span className={styles.variantName}>{item.variantName}</span>
          )}
        </div>
      </div>

      <div className={styles.quantity}>
        <QuantityStepper
          quantity={item.quantity}
          min={item.minQuantity}
          max={item.maxQuantity}
          variant="review"
          label={label}
          onIncrement={() => incrementQuantity(item.productId, item.variantId)}
          onDecrement={() => decrementQuantity(item.productId, item.variantId)}
        />
      </div>

      <PriceDisplay
        price={item.total}
        compareAtPrice={item.originalTotal}
        variant="review"
      />
    </li>
  );
}
