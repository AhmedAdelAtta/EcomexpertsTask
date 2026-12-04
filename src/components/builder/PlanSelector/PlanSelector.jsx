import { useId } from "react";

import { useBundle } from "../../../hooks/useBundle";

import { DEFAULT_VARIANT, getProductsByStep } from "../../../utils/catalog";

import { getQuantity } from "../../../utils/bundleSelectors";

import { getUnitPricing, formatCurrency } from "../../../utils/pricing";

import Icon from "../../common/Icon/Icon";
import PriceDisplay from "../../common/PriceDisplay/PriceDisplay";

import styles from "./PlanSelector.module.css";

export default function PlanSelector() {
  const groupId = useId();

  const { state, incrementQuantity, decrementQuantity } = useBundle();

  const [plan] = getProductsByStep("plan");

  if (!plan) {
    return (
      <p className={styles.intro}>
        No subscription plans are currently available.
      </p>
    );
  }

  const quantity = getQuantity(state, plan.id, DEFAULT_VARIANT);

  const hasPlan = quantity > 0;

  const pricing = getUnitPricing(plan);

  function selectPlan() {
    if (!hasPlan) {
      incrementQuantity(plan.id, DEFAULT_VARIANT);
    }
  }

  function removePlan() {
    if (hasPlan) {
      decrementQuantity(plan.id, DEFAULT_VARIANT);
    }
  }

  return (
    <div className={styles.wrapper}>
      <p className={styles.intro}>
        Choose a monthly plan for your security system, or continue without a
        subscription.
      </p>

      <fieldset className={styles.options}>
        <legend className={styles.visuallyHidden}>
          Choose a subscription plan
        </legend>

        <label
          className={[styles.option, hasPlan ? styles.selected : ""]
            .filter(Boolean)
            .join(" ")}
        >
          <input
            className={styles.radio}
            type="radio"
            name={groupId}
            value={plan.id}
            checked={hasPlan}
            onChange={selectPlan}
            aria-label={plan.name}
          />

          <div className={styles.optionHeader}>
            <Icon name="shield" size={36} className={styles.planIcon} />

            <span className={styles.indicator} aria-hidden="true" />
          </div>

          <div>
            <h3 className={styles.title}>{plan.name}</h3>

            <p className={styles.caption}>Monthly subscription</p>
          </div>

          <p className={styles.description}>{plan.description}</p>

          <div className={styles.pricing}>
            <PriceDisplay
              price={pricing.price}
              compareAtPrice={pricing.compareAtPrice}
              billingInterval={plan.billingInterval}
              variant="review"
            />
          </div>

          <span className={styles.selectionLabel} aria-hidden="true">
            {hasPlan && <Icon name="check" size={16} />}

            {hasPlan ? "Selected" : "Select plan"}
          </span>
        </label>

        <label
          className={[styles.option, !hasPlan ? styles.selected : ""]
            .filter(Boolean)
            .join(" ")}
        >
          <input
            className={styles.radio}
            type="radio"
            name={groupId}
            value="none"
            checked={!hasPlan}
            onChange={removePlan}
            aria-label="No subscription"
          />

          <div className={styles.optionHeader}>
            <Icon name="shield" size={36} className={styles.noPlanIcon} />

            <span className={styles.indicator} aria-hidden="true" />
          </div>

          <div>
            <h3 className={styles.title}>No subscription</h3>

            <p className={styles.caption}>One-time purchases only</p>
          </div>

          <p className={styles.description}>
            Continue building your security system without a monthly
            subscription.
          </p>

          <div className={styles.pricing}>
            <PriceDisplay
              price={0}
              billingInterval="month"
              variant="review"
              showFree={false}
            />
          </div>

          <span className={styles.selectionLabel} aria-hidden="true">
            {!hasPlan && <Icon name="check" size={16} />}

            {!hasPlan ? "Selected" : "Continue without plan"}
          </span>
        </label>
      </fieldset>

      <div className={styles.monthlySummary}>
        <span>Monthly subscription</span>

        <strong>
          {formatCurrency(hasPlan ? pricing.price : 0)}
          /mo
        </strong>
      </div>
    </div>
  );
}
