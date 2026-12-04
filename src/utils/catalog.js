import { products } from "../data/bundleData";

export const DEFAULT_VARIANT = "default";

export function getProductById(productId) {
  return products.find((product) => product.id === productId);
}

export function getProductsByStep(stepId) {
  return products.filter((product) => product.stepId === stepId);
}

export function getProductVariants(product) {
  if (product.variants?.length) {
    return product.variants;
  }

  return [
    {
      id: DEFAULT_VARIANT,
      name: null,
      image: product.image,
      thumbnail: product.thumbnail,
    },
  ];
}

export function getVariantById(product, variantId) {
  return getProductVariants(product).find(
    (variant) => variant.id === variantId,
  );
}

export function getQuantityLimits(product) {
  return {
    min: product.minQuantity ?? 0,
    max: product.maxQuantity ?? Infinity,
  };
}
