import { describe, expect, it, vi } from "vitest";

import initialBundle from "../../data/initialBundle.json";

import {
  STORAGE_KEY,
  saveBundle,
  loadBundle,
  validateBundleState,
} from "../../utils/storage";

function createState() {
  return structuredClone(initialBundle);
}

describe("Bundle persistence", () => {
  it("loads the default configuration for new visitors", () => {
    expect(loadBundle()).toEqual(initialBundle);
  });

  it("saves and restores the complete configuration", () => {
    const state = createState();

    state.quantities["cam-v4"] = {
      white: 2,
      black: 3,
    };

    delete state.quantities["cam-unlimited"];

    state.activeVariants["cam-v4"] = "black";
    state.activeStep = "accessories";

    expect(saveBundle(state)).toBe(true);
    expect(loadBundle()).toEqual(state);
  });

  it("stores a versioned configuration", () => {
    saveBundle(createState());

    const snapshot = JSON.parse(localStorage.getItem(STORAGE_KEY));

    expect(snapshot.version).toBe(1);
    expect(snapshot.savedAt).toBeDefined();
    expect(snapshot.state).toBeDefined();
  });

  it("does not persist unsaved modifications", () => {
    const state = createState();

    saveBundle(state);

    state.quantities["cam-v4"].white = 10;

    expect(loadBundle().quantities["cam-v4"].white).toBe(1);
  });

  it("recovers from malformed JSON", () => {
    localStorage.setItem(STORAGE_KEY, "invalid-json");

    expect(loadBundle()).toEqual(initialBundle);
  });

  it("rejects unsupported storage versions", () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 999,
        state: createState(),
      }),
    );

    expect(loadBundle()).toEqual(initialBundle);
  });

  it("rejects invalid state structures", () => {
    expect(validateBundleState(null)).toBeNull();
    expect(validateBundleState({})).toBeNull();
    expect(validateBundleState([])).toBeNull();
  });

  it("sanitizes invalid quantities and product IDs", () => {
    const state = createState();

    state.quantities["cam-v4"] = {
      white: -10,
      black: 2,
      grey: 1.5,
      unknown: 5,
    };

    state.quantities["unknown-product"] = {
      default: 10,
    };

    const result = validateBundleState(state);

    expect(result.quantities["cam-v4"]).toEqual({
      black: 2,
    });

    expect(result.quantities["unknown-product"]).toBeUndefined();
  });

  it("restores the required hub when missing", () => {
    const state = createState();

    delete state.quantities["sense-hub"];

    expect(validateBundleState(state).quantities["sense-hub"].default).toBe(1);
  });

  it("enforces the maximum plan quantity", () => {
    const state = createState();

    state.quantities["cam-unlimited"].default = 99;

    expect(validateBundleState(state).quantities["cam-unlimited"].default).toBe(
      1,
    );
  });

  it("corrects invalid active variants and steps", () => {
    const state = createState();

    state.activeStep = "unknown-step";
    state.activeVariants["cam-v4"] = "invalid-color";

    const result = validateBundleState(state);

    expect(result.activeStep).toBe("cameras");

    expect(result.activeVariants["cam-v4"]).toBe("white");
  });

  it("preserves an intentionally empty optional bundle", () => {
    const state = createState();

    state.quantities = {};

    saveBundle(state);

    expect(loadBundle().quantities).toEqual({
      "sense-hub": {
        default: 1,
      },
    });
  });

  it("preserves a collapsed accordion", () => {
    const state = createState();

    state.activeStep = null;

    saveBundle(state);

    expect(loadBundle().activeStep).toBeNull();
  });

  it("handles unavailable storage when saving", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    expect(saveBundle(createState())).toBe(false);
  });

  it("handles unavailable storage when loading", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    expect(loadBundle()).toEqual(initialBundle);
  });
});
