import { steps } from "../data/bundleData";

import {
  getProductById,
  getVariantById,
  getQuantityLimits,
} from "../utils/catalog";

import { getQuantity } from "../utils/bundleSelectors";

export const BUNDLE_ACTIONS = {
  INCREMENT_QUANTITY: "INCREMENT_QUANTITY",
  DECREMENT_QUANTITY: "DECREMENT_QUANTITY",
  SELECT_VARIANT: "SELECT_VARIANT",
  TOGGLE_STEP: "TOGGLE_STEP",
  OPEN_STEP: "OPEN_STEP",
};

function isValidStep(stepId) {
  return steps.some((step) => step.id === stepId);
}

function updateQuantity(state, productId, variantId, change) {
  const product = getProductById(productId);

  if (!product) {
    return state;
  }

  const variant = getVariantById(product, variantId);

  if (!variant) {
    return state;
  }

  const currentQuantity = getQuantity(state, productId, variantId);

  const { min, max } = getQuantityLimits(product);

  const nextQuantity = Math.min(max, Math.max(min, currentQuantity + change));

  if (nextQuantity === currentQuantity) {
    return state;
  }

  const productQuantities = {
    ...state.quantities[productId],
  };

  if (nextQuantity === 0) {
    delete productQuantities[variantId];
  } else {
    productQuantities[variantId] = nextQuantity;
  }

  const quantities = {
    ...state.quantities,
  };

  if (Object.keys(productQuantities).length === 0) {
    delete quantities[productId];
  } else {
    quantities[productId] = productQuantities;
  }

  return {
    ...state,
    quantities,
  };
}

export function bundleReducer(state, action) {
  switch (action.type) {
    case BUNDLE_ACTIONS.INCREMENT_QUANTITY:
      return updateQuantity(state, action.productId, action.variantId, 1);

    case BUNDLE_ACTIONS.DECREMENT_QUANTITY:
      return updateQuantity(state, action.productId, action.variantId, -1);

    case BUNDLE_ACTIONS.SELECT_VARIANT: {
      const { productId, variantId } = action;

      const product = getProductById(productId);

      if (
        !product ||
        !product.variants?.length ||
        !getVariantById(product, variantId)
      ) {
        return state;
      }

      if (state.activeVariants[productId] === variantId) {
        return state;
      }

      return {
        ...state,
        activeVariants: {
          ...state.activeVariants,
          [productId]: variantId,
        },
      };
    }

    case BUNDLE_ACTIONS.TOGGLE_STEP: {
      if (!isValidStep(action.stepId)) {
        return state;
      }

      return {
        ...state,
        activeStep: state.activeStep === action.stepId ? null : action.stepId,
      };
    }

    case BUNDLE_ACTIONS.OPEN_STEP: {
      if (!isValidStep(action.stepId)) {
        return state;
      }

      if (state.activeStep === action.stepId) {
        return state;
      }

      return {
        ...state,
        activeStep: action.stepId,
      };
    }

    default:
      return state;
  }
}
