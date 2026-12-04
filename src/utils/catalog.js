import products from '../data/products.json';

export const DEFAULT_VARIANT = 'default';

const productMap = new Map(products.map((product) => [product.id, product]));

export function getProductById(productId) {
  return productMap.get(productId);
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
  return getProductVariants(product).find((variant) => variant.id === variantId);
}

export function getQuantityLimits(product) {
  return {
    min: product.minQuantity ?? 0,
    max: product.maxQuantity ?? Infinity,
  };
}
