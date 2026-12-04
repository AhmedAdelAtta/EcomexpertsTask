import { settings } from "../../../data/bundleData";

import { formatCurrency } from "../../../utils/pricing";
import { getImageUrl } from "../../../utils/assets";

import PriceDisplay from "../../common/PriceDisplay/PriceDisplay";
import Button from "../../common/Button/Button";
import Icon from "../../common/Icon/Icon";

import styles from "./ReviewFooter.module.css";

export default function ReviewFooter({
  totals,
  onCheckout,
  onSave,
  saveStatus = "idle",
}) {
  const guaranteeImage = getImageUrl(settings.guarantee.image);

  return (
    <footer className={styles.footer}>
      <div className={styles.shipping}>
        <div className={styles.shippingInfo}>
          <div className={styles.shippingIcon}>
            <Icon name="shipping" size={28} />
          </div>

          <span className={styles.shippingName}>{settings.shipping.name}</span>
        </div>

        <PriceDisplay
          price={totals.shipping}
          compareAtPrice={totals.originalShipping}
          variant="review"
        />
      </div>

      <div className={styles.orderSummary}>
        <div className={styles.guarantee}>
          {guaranteeImage && (
            <img
              src={guaranteeImage}
              alt={settings.guarantee.title}
              title={settings.guarantee.description}
              className={styles.guaranteeImage}
              width="80"
              height="80"
            />
          )}
        </div>

        <div className={styles.totalSection}>
          {settings.financing?.label && (
            <span
              className={styles.financing}
              title="Illustrative financing estimate. Financing is not implemented in this prototype."
            >
              {settings.financing.label}
            </span>
          )}

          <div
            className={styles.total}
            aria-live="polite"
            aria-atomic="true"
            aria-label="Checkout total"
          >
            <PriceDisplay
              price={totals.total}
              compareAtPrice={totals.originalTotal}
              variant="total"
              orientation="horizontal"
              showFree={false}
            />
          </div>
        </div>
      </div>

      {totals.savings > 0 && (
        <p className={styles.savings}>
          Congrats! You're saving {formatCurrency(totals.savings)} on your
          security bundle!
        </p>
      )}

      <Button fullWidth className={styles.checkout} onClick={onCheckout}>
        Checkout
      </Button>

      <div className={styles.saveSection}>
        <button
          type="button"
          className={styles.save}
          onClick={onSave}
          disabled={!onSave}
        >
          Save my system for later
        </button>

        <div
          className={styles.saveFeedback}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {saveStatus === "success" && (
            <p className={styles.saveSuccess}>
              <Icon name="check" size={16} />

              <span>Your system has been saved successfully.</span>
            </p>
          )}

          {saveStatus === "error" && (
            <p className={styles.saveError}>
              Unable to save your system. Please check your browser settings and
              try again.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
