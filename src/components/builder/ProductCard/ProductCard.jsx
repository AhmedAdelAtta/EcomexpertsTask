import { useState } from "react";

import { useBundle } from "../../../hooks/useBundle";

import { getVariantById, getQuantityLimits } from "../../../utils/catalog";

import {
  getQuantity,
  getActiveVariantId,
  isProductSelected,
} from "../../../utils/bundleSelectors";

import { getUnitPricing } from "../../../utils/pricing";
import { getImageUrl } from "../../../utils/assets";

import DiscountBadge from "../../common/DiscountBadge/DiscountBadge";
import VariantSelector from "../../common/VariantSelector/VariantSelector";
import QuantityStepper from "../../common/QuantityStepper/QuantityStepper";
import PriceDisplay from "../../common/PriceDisplay/PriceDisplay";
import Icon from "../../common/Icon/Icon";

import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const { state, incrementQuantity, decrementQuantity, selectVariant } =
    useBundle();

  const [showDetails, setShowDetails] = useState(false);

  const activeVariantId = getActiveVariantId(state, product);

  const activeVariant = getVariantById(product, activeVariantId);

  const quantity = getQuantity(state, product.id, activeVariantId);

  const selected = isProductSelected(state, product.id);

  const { min, max } = getQuantityLimits(product);

  const pricing = getUnitPricing(product, activeVariant);

  const imageUrl = getImageUrl(activeVariant?.image ?? product.image);

  const productLabel = activeVariant?.name
    ? `${product.name} — ${activeVariant.name}`
    : product.name;

  return (
    <article
      className={[
        styles.card,
        selected ? styles.selected : "",
        product.stepId === "cameras" ? styles.cameraCard : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.media}>
        {product.badge && (
          <div className={styles.badge}>
            <DiscountBadge>{product.badge}</DiscountBadge>
          </div>
        )}

        {product.required && (
          <span className={styles.requiredBadge}>Required</span>
        )}

        {imageUrl ? (
          <img className={styles.image} src={imageUrl} alt={productLabel} />
        ) : (
          <Icon name="shield" size={64} className={styles.fallbackIcon} />
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{product.name}</h3>

        <p className={styles.description}>
          {product.description}{" "}
          <button
            type="button"
            className={styles.learnMore}
            aria-expanded={showDetails}
            onClick={() => setShowDetails((current) => !current)}
          >
            {showDetails ? "Show Less" : "Learn More"}
          </button>
        </p>

        {showDetails && (
          <div className={styles.details}>
            <p>{product.name}</p>

            {product.required && <p>Required for this system.</p>}

            {product.variants.length > 0 && (
              <p>
                Available colors:{" "}
                {product.variants.map((variant) => variant.name).join(", ")}
              </p>
            )}

            <p>
              {product.billingInterval === "month"
                ? "Monthly subscription."
                : "One-time purchase."}
            </p>
          </div>
        )}

        <VariantSelector
          variants={product.variants}
          activeVariantId={activeVariantId}
          productName={product.name}
          onSelect={(variantId) => selectVariant(product.id, variantId)}
        />

        <div className={styles.footer}>
          <QuantityStepper
            quantity={quantity}
            min={min}
            max={max}
            label={productLabel}
            onIncrement={() => incrementQuantity(product.id, activeVariantId)}
            onDecrement={() => decrementQuantity(product.id, activeVariantId)}
          />

          <PriceDisplay
            price={pricing.price}
            compareAtPrice={pricing.compareAtPrice}
            billingInterval={product.billingInterval}
            variant="card"
          />
        </div>
      </div>
    </article>
  );
}
