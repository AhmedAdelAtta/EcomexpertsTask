import { describe, expect, it } from "vitest";

import initialBundle from "../../data/initialBundle.json";

import { bundleReducer, BUNDLE_ACTIONS } from "../../context/bundleReducer";

import { getQuantity } from "../../utils/bundleSelectors";

function createState() {
  return structuredClone(initialBundle);
}

function increment(state, productId, variantId) {
  return bundleReducer(state, {
    type: BUNDLE_ACTIONS.INCREMENT_QUANTITY,
    productId,
    variantId,
  });
}

function decrement(state, productId, variantId) {
  return bundleReducer(state, {
    type: BUNDLE_ACTIONS.DECREMENT_QUANTITY,
    productId,
    variantId,
  });
}

describe("Bundle reducer", () => {
  it("increments the requested variant", () => {
    const state = increment(createState(), "cam-v4", "white");

    expect(getQuantity(state, "cam-v4", "white")).toBe(2);
  });

  it("decrements the requested variant", () => {
    const state = decrement(createState(), "cam-pan-v3", "white");

    expect(getQuantity(state, "cam-pan-v3", "white")).toBe(1);
  });

  it("maintains independent variant quantities", () => {
    let state = createState();

    state = increment(state, "cam-v4", "black");
    state = increment(state, "cam-v4", "black");
    state = increment(state, "cam-v4", "grey");

    expect(getQuantity(state, "cam-v4", "white")).toBe(1);

    expect(getQuantity(state, "cam-v4", "black")).toBe(2);

    expect(getQuantity(state, "cam-v4", "grey")).toBe(1);
  });

  it("does not allow negative quantities", () => {
    const state = createState();

    const result = decrement(state, "cam-v4", "black");

    expect(result).toBe(state);
  });

  it("removes zero-quantity entries", () => {
    const state = decrement(createState(), "cam-v4", "white");

    expect(state.quantities["cam-v4"]).toBeUndefined();
  });

  it("prevents removal of the required hub", () => {
    const state = createState();

    expect(decrement(state, "sense-hub", "default")).toBe(state);
  });

  it("prevents adding extra required hubs", () => {
    const state = createState();

    expect(increment(state, "sense-hub", "default")).toBe(state);
  });

  it("limits the subscription to one unit", () => {
    const state = createState();

    expect(increment(state, "cam-unlimited", "default")).toBe(state);
  });

  it("supports removing the subscription", () => {
    const state = decrement(createState(), "cam-unlimited", "default");

    expect(getQuantity(state, "cam-unlimited", "default")).toBe(0);
  });

  it("changes variants without changing quantities", () => {
    const state = createState();

    const result = bundleReducer(state, {
      type: BUNDLE_ACTIONS.SELECT_VARIANT,
      productId: "cam-v4",
      variantId: "black",
    });

    expect(result.activeVariants["cam-v4"]).toBe("black");

    expect(result.quantities).toBe(state.quantities);
  });

  it("rejects unknown products", () => {
    const state = createState();

    expect(increment(state, "unknown-product", "default")).toBe(state);
  });

  it("rejects unknown variants", () => {
    const state = createState();

    expect(increment(state, "cam-v4", "invalid-color")).toBe(state);
  });

  it("opens the requested accordion step", () => {
    const state = bundleReducer(createState(), {
      type: BUNDLE_ACTIONS.OPEN_STEP,
      stepId: "plan",
    });

    expect(state.activeStep).toBe("plan");
  });

  it("collapses an already open accordion", () => {
    const state = bundleReducer(createState(), {
      type: BUNDLE_ACTIONS.TOGGLE_STEP,
      stepId: "cameras",
    });

    expect(state.activeStep).toBeNull();
  });

  it("rejects invalid accordion steps", () => {
    const state = createState();

    const result = bundleReducer(state, {
      type: BUNDLE_ACTIONS.OPEN_STEP,
      stepId: "invalid-step",
    });

    expect(result).toBe(state);
  });

  it("does not mutate the original state", () => {
    const state = createState();

    const original = structuredClone(state);

    const result = increment(state, "cam-v4", "white");

    expect(state).toEqual(original);
    expect(result).not.toBe(state);
  });

  it("ignores unknown actions", () => {
    const state = createState();

    expect(
      bundleReducer(state, {
        type: "UNKNOWN_ACTION",
      }),
    ).toBe(state);
  });
});
