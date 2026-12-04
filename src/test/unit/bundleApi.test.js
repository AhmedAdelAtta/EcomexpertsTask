import { describe, expect, it, vi, afterEach } from "vitest";

import { localBundleData } from "../../data/bundleData";

import { isValidBundleData, loadBundleData } from "../../services/bundleApi";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Bundle API validation", () => {
  it("accepts the valid catalogue", () => {
    expect(isValidBundleData(localBundleData)).toBe(true);
  });

  it("rejects invalid responses", () => {
    expect(isValidBundleData(null)).toBe(false);
    expect(isValidBundleData({})).toBe(false);
    expect(isValidBundleData([])).toBe(false);
  });

  it("rejects an unsupported catalogue version", () => {
    expect(
      isValidBundleData({
        ...localBundleData,
        version: 999,
      }),
    ).toBe(false);
  });

  it("rejects negative prices", () => {
    const data = structuredClone(localBundleData);

    data.products[0].price = -100;

    expect(isValidBundleData(data)).toBe(false);
  });

  it("rejects products assigned to unknown steps", () => {
    const data = structuredClone(localBundleData);

    data.products[0].stepId = "unknown";

    expect(isValidBundleData(data)).toBe(false);
  });

  it("rejects duplicate product IDs", () => {
    const data = structuredClone(localBundleData);

    data.products.push(data.products[0]);

    expect(isValidBundleData(data)).toBe(false);
  });
});

describe("Bundle API loading", () => {
  it("loads valid remote catalogue data", async () => {
    const remoteData = structuredClone(localBundleData);

    remoteData.products[0].price = 2998;

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => remoteData,
      }),
    );

    const result = await loadBundleData();

    expect(result.source).toBe("api");

    expect(result.data.products[0].price).toBe(2998);
  });

  it("falls back when the API is unavailable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network unavailable")),
    );

    const result = await loadBundleData();

    expect(result.source).toBe("local");
    expect(result.data).toEqual(localBundleData);
  });

  it("falls back on an unsuccessful HTTP response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    const result = await loadBundleData();

    expect(result.source).toBe("local");
  });

  it("falls back when the remote data is invalid", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          invalid: true,
        }),
      }),
    );

    const result = await loadBundleData();

    expect(result.source).toBe("local");
    expect(result.data).toEqual(localBundleData);
  });

  it("falls back when JSON parsing fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => {
          throw new SyntaxError("Invalid JSON");
        },
      }),
    );

    const result = await loadBundleData();

    expect(result.source).toBe("local");
  });
});
