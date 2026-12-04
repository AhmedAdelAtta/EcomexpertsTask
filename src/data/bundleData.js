import localProducts from "./products.json";
import localSteps from "./steps.json";
import localInitialBundle from "./initialBundle.json";
import localSettings from "./bundleSettings.json";

export const localBundleData = {
  version: 1,
  products: localProducts,
  steps: localSteps,
  initialBundle: localInitialBundle,
  settings: localSettings,
};

export let products = localProducts;
export let steps = localSteps;
export let initialBundle = localInitialBundle;
export let settings = localSettings;

export function initializeBundleData(data) {
  products = data.products;
  steps = data.steps;
  initialBundle = data.initialBundle;
  settings = data.settings;
}

export function resetBundleData() {
  initializeBundleData(localBundleData);
}
