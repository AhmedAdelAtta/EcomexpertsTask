import { describe, expect, it } from "vitest";

import products from "../../data/products.json";
import steps from "../../data/steps.json";
import settings from "../../data/bundleSettings.json";
import initialBundle from "../../data/initialBundle.json";

import { getImageUrl } from "../../utils/assets";

import { getProductById, getVariantById } from "../../utils/catalog";

describe("Product catalogue integrity", () => {
  it("contains unique product IDs", () => {
    const ids = products.map((product) => product.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("contains unique step IDs", () => {
    const ids = steps.map((step) => step.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("assigns every product to a valid step", () => {
    const stepIds = steps.map((step) => step.id);

    for (const product of products) {
      expect(stepIds).toContain(product.stepId);
    }
  });

  it("uses valid integer prices", () => {
    for (const product of products) {
      expect(Number.isSafeInteger(product.price)).toBe(true);

      expect(product.price).toBeGreaterThanOrEqual(0);
    }
  });

  it("uses valid compare-at prices", () => {
    for (const product of products) {
      if (product.compareAtPrice != null) {
        expect(Number.isSafeInteger(product.compareAtPrice)).toBe(true);

        expect(product.compareAtPrice).toBeGreaterThanOrEqual(product.price);
      }
    }
  });

  it("contains unique variant IDs within each product", () => {
    for (const product of products) {
      const ids = product.variants.map((variant) => variant.id);

      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("references available product image assets", () => {
    for (const product of products) {
      const assets = [
        product.image,
        product.thumbnail,
        ...product.variants.flatMap((variant) => [
          variant.image,
          variant.thumbnail,
          variant.swatch,
        ]),
      ].filter(Boolean);

      for (const filename of assets) {
        expect(
          getImageUrl(filename),
          `Missing image: ${filename}`,
        ).toBeTruthy();
      }
    }
  });

  it("references an available guarantee asset", () => {
    expect(getImageUrl(settings.guarantee.image)).toBeTruthy();
  });

  it("contains only valid initial product selections", () => {
    for (const [productId, quantities] of Object.entries(
      initialBundle.quantities,
    )) {
      const product = getProductById(productId);

      expect(product).toBeDefined();

      for (const variantId of Object.keys(quantities)) {
        expect(getVariantById(product, variantId)).toBeDefined();
      }
    }
  });
});
