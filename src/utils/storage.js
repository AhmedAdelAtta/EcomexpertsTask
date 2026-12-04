import { initialBundle, products, steps } from "../data/bundleData";

import { getProductVariants, getQuantityLimits } from "./catalog";

export const STORAGE_KEY = "ecomexperts-security-bundle";

const STORAGE_VERSION = 1;

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function getDefaultBundle() {
  return validateBundleState(initialBundle) ?? structuredClone(initialBundle);
}

export function validateBundleState(state) {
  if (
    !isObject(state) ||
    !isObject(state.quantities) ||
    !isObject(state.activeVariants)
  ) {
    return null;
  }

  const quantities = {};
  const activeVariants = {};

  for (const product of products) {
    const variants = getProductVariants(product);
    const { min, max } = getQuantityLimits(product);

    const savedQuantities = state.quantities[product.id];

    const productQuantities = {};

    for (const variant of variants) {
      const savedQuantity = savedQuantities?.[variant.id];

      const validQuantity =
        Number.isSafeInteger(savedQuantity) && savedQuantity >= 0
          ? savedQuantity
          : 0;

      const quantity = Math.min(max, Math.max(min, validQuantity));

      if (quantity > 0) {
        productQuantities[variant.id] = quantity;
      }
    }

    if (Object.keys(productQuantities).length > 0) {
      quantities[product.id] = productQuantities;
    }

    if (product.variants?.length) {
      const savedVariantId = state.activeVariants[product.id];

      const isValidVariant = variants.some(
        (variant) => variant.id === savedVariantId,
      );

      activeVariants[product.id] = isValidVariant
        ? savedVariantId
        : variants[0].id;
    }
  }

  const isValidStep =
    state.activeStep === null ||
    steps.some((step) => step.id === state.activeStep);

  return {
    quantities,
    activeVariants,
    activeStep: isValidStep ? state.activeStep : initialBundle.activeStep,
  };
}

export function saveBundle(state) {
  try {
    const validatedState = validateBundleState(state);

    if (!validatedState) {
      return false;
    }

    const snapshot = {
      version: STORAGE_VERSION,
      savedAt: new Date().toISOString(),
      state: validatedState,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));

    return true;
  } catch {
    return false;
  }
}

export function loadBundle() {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return getDefaultBundle();
    }

    const snapshot = JSON.parse(storedValue);

    if (!isObject(snapshot) || snapshot.version !== STORAGE_VERSION) {
      return getDefaultBundle();
    }

    return validateBundleState(snapshot.state) ?? getDefaultBundle();
  } catch {
    return getDefaultBundle();
  }
}
