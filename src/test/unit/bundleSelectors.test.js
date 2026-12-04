import { describe, expect, it } from "vitest";

import initialBundle from "../../data/initialBundle.json";

import {
  getQuantity,
  getProductQuantity,
  isProductSelected,
  getStepSelectedCount,
  getReviewItems,
  getGroupedReviewItems,
  getBundleSummary,
} from "../../utils/bundleSelectors";

function createState() {
  return structuredClone(initialBundle);
}

describe("Bundle selectors", () => {
  it("returns zero for an unselected variant", () => {
    expect(getQuantity(initialBundle, "cam-v4", "black")).toBe(0);
  });

  it("calculates total product quantity across variants", () => {
    const state = createState();

    state.quantities["cam-v4"] = {
      white: 2,
      grey: 1,
      black: 3,
    };

    expect(getProductQuantity(state, "cam-v4")).toBe(6);
  });

  it("counts distinct products instead of units", () => {
    const state = createState();

    state.quantities["cam-v4"] = {
      white: 2,
      grey: 1,
      black: 3,
    };

    expect(getStepSelectedCount(state, "cameras")).toBe(2);
  });

  it("keeps a product selected when another variant has quantity", () => {
    const state = createState();

    state.activeVariants["cam-v4"] = "white";

    state.quantities["cam-v4"] = {
      black: 2,
    };

    expect(getQuantity(state, "cam-v4", "white")).toBe(0);

    expect(isProductSelected(state, "cam-v4")).toBe(true);
  });

  it("creates a separate review item for each variant", () => {
    const state = createState();

    state.quantities["cam-v4"] = {
      white: 1,
      black: 2,
    };

    const items = getReviewItems(state).filter(
      (item) => item.productId === "cam-v4",
    );

    expect(items).toHaveLength(2);

    expect(items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          variantId: "white",
          quantity: 1,
          total: 2798,
        }),
        expect.objectContaining({
          variantId: "black",
          quantity: 2,
          total: 5596,
        }),
      ]),
    );
  });

  it("excludes zero-quantity review items", () => {
    const state = createState();

    state.quantities["cam-v4"] = {
      white: 0,
      black: 2,
    };

    const items = getReviewItems(state);

    expect(items.some((item) => item.id === "cam-v4:white")).toBe(false);
  });

  it("groups items in the required category order", () => {
    const items = getReviewItems(initialBundle);

    const groups = getGroupedReviewItems(items);

    expect(groups.map((group) => group.category)).toEqual([
      "Cameras",
      "Sensors",
      "Accessories",
      "Plan",
    ]);
  });

  it("removes empty categories", () => {
    const state = createState();

    delete state.quantities["microsd-256gb"];

    const { groups } = getBundleSummary(state);

    expect(groups.some((group) => group.category === "Accessories")).toBe(
      false,
    );
  });

  it("recalculates pricing when quantities change", () => {
    const state = createState();

    state.quantities["cam-v4"].white = 2;

    expect(getBundleSummary(state).totals.total).toBe(23785);
  });

  it("removes recurring charges without a plan", () => {
    const state = createState();

    delete state.quantities["cam-unlimited"];

    const { totals } = getBundleSummary(state);

    expect(totals.monthlyTotal).toBe(0);
    expect(totals.total).toBe(19988);
  });
});
