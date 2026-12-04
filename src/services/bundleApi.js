import { localBundleData } from "../data/bundleData";

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isPrice(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

export function isValidBundleData(data) {
  if (
    !isObject(data) ||
    data.version !== 1 ||
    !Array.isArray(data.products) ||
    !Array.isArray(data.steps) ||
    !isObject(data.initialBundle) ||
    !isObject(data.settings)
  ) {
    return false;
  }

  const validSteps = data.steps.every(
    (step) =>
      isObject(step) &&
      typeof step.id === "string" &&
      typeof step.title === "string" &&
      Number.isInteger(step.number),
  );

  if (!validSteps || data.steps.length !== 4) {
    return false;
  }

  const stepIds = new Set(data.steps.map((step) => step.id));

  const productIds = new Set(data.products.map((product) => product?.id));

  if (
    stepIds.size !== data.steps.length ||
    productIds.size !== data.products.length
  ) {
    return false;
  }

  const validProducts = data.products.every(
    (product) =>
      isObject(product) &&
      typeof product.id === "string" &&
      typeof product.name === "string" &&
      typeof product.description === "string" &&
      typeof product.category === "string" &&
      stepIds.has(product.stepId) &&
      isPrice(product.price) &&
      (product.compareAtPrice == null ||
        (isPrice(product.compareAtPrice) &&
          product.compareAtPrice >= product.price)) &&
      Array.isArray(product.variants) &&
      product.variants.every(
        (variant) =>
          isObject(variant) &&
          typeof variant.id === "string" &&
          typeof variant.name === "string",
      ) &&
      new Set(product.variants.map((variant) => variant.id)).size ===
        product.variants.length,
  );

  if (!validProducts) {
    return false;
  }

  const validInitialState =
    isObject(data.initialBundle.quantities) &&
    isObject(data.initialBundle.activeVariants) &&
    (data.initialBundle.activeStep === null ||
      stepIds.has(data.initialBundle.activeStep));

  const validSettings =
    typeof data.settings.currency === "string" &&
    typeof data.settings.locale === "string" &&
    isObject(data.settings.shipping) &&
    isPrice(data.settings.shipping.price) &&
    isObject(data.settings.guarantee) &&
    typeof data.settings.guarantee.image === "string" &&
    typeof data.settings.includeFirstMonthInTotal === "boolean";

  return validInitialState && validSettings;
}

export async function loadBundleData() {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 3000);

  try {
    const response = await fetch("/api/bundle", {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`API returned HTTP ${response.status}`);
    }

    const data = await response.json();

    if (!isValidBundleData(data)) {
      throw new Error("Invalid bundle data");
    }

    return {
      data,
      source: "api",
    };
  } catch (error) {
    return {
      data: localBundleData,
      source: "local",
      error,
    };
  } finally {
    clearTimeout(timeout);
  }
}
