import { products } from "../data/bundleData";

import { getProductVariants, getProductsByStep } from "./catalog";

import { calculateLinePricing, calculateBundleTotals } from "./pricing";

export function getQuantity(state, productId, variantId) {
  return state.quantities[productId]?.[variantId] ?? 0;
}

export function getProductQuantity(state, productId) {
  const variants = state.quantities[productId] ?? {};

  return Object.values(variants).reduce(
    (total, quantity) => total + quantity,
    0,
  );
}

export function isProductSelected(state, productId) {
  return getProductQuantity(state, productId) > 0;
}

export function getActiveVariantId(state, product) {
  const variants = getProductVariants(product);

  const activeVariantId = state.activeVariants[product.id];

  return variants.some((variant) => variant.id === activeVariantId)
    ? activeVariantId
    : variants[0].id;
}

export function getStepSelectedCount(state, stepId) {
  return getProductsByStep(stepId).filter((product) =>
    isProductSelected(state, product.id),
  ).length;
}

export function getReviewItems(state) {
  return products.flatMap((product) => {
    return getProductVariants(product).flatMap((variant) => {
      const quantity = getQuantity(state, product.id, variant.id);

      if (quantity <= 0) {
        return [];
      }

      const pricing = calculateLinePricing(product, variant, quantity);

      return [
        {
          id: `${product.id}:${variant.id}`,
          productId: product.id,
          variantId: variant.id,
          variantName: variant.name,
          name: product.name,
          category: product.category,
          stepId: product.stepId,
          quantity,
          required: product.required ?? false,
          minQuantity: product.minQuantity ?? 0,
          maxQuantity: product.maxQuantity ?? Infinity,
          billingInterval: product.billingInterval ?? null,
          image:
            variant.thumbnail ??
            variant.image ??
            product.thumbnail ??
            product.image,
          ...pricing,
        },
      ];
    });
  });
}

export function getGroupedReviewItems(items) {
  const categoryOrder = ["Cameras", "Sensors", "Accessories", "Plan"];

  return categoryOrder
    .map((category) => ({
      category,
      items: items.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length > 0);
}

export function getBundleSummary(state) {
  const items = getReviewItems(state);

  return {
    items,
    groups: getGroupedReviewItems(items),
    totals: calculateBundleTotals(items),
  };
}
