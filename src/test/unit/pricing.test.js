import { describe, expect, it } from "vitest";

import {
  formatCurrency,
  getUnitPricing,
  calculateLinePricing,
  calculateBundleTotals,
} from "../../utils/pricing";

import { getBundleSummary } from "../../utils/bundleSelectors";

import initialBundle from "../../data/initialBundle.json";

describe("Currency formatting", () => {
  it("formats integer cents as USD", () => {
    expect(formatCurrency(2798)).toBe("$27.98");
  });

  it("formats zero correctly", () => {
    expect(formatCurrency(0)).toBe("$0.00");
  });

  it("formats large amounts with separators", () => {
    expect(formatCurrency(123456)).toBe("$1,234.56");
  });
});

describe("Unit pricing", () => {
  it("uses product prices by default", () => {
    expect(
      getUnitPricing({
        price: 2798,
        compareAtPrice: 3598,
      }),
    ).toEqual({
      price: 2798,
      compareAtPrice: 3598,
    });
  });

  it("supports variant-specific pricing", () => {
    expect(
      getUnitPricing(
        {
          price: 2798,
          compareAtPrice: 3598,
        },
        {
          price: 2998,
          compareAtPrice: 3998,
        },
      ),
    ).toEqual({
      price: 2998,
      compareAtPrice: 3998,
    });
  });

  it("handles products without discounts", () => {
    expect(
      getUnitPricing({
        price: 6998,
        compareAtPrice: null,
      }),
    ).toEqual({
      price: 6998,
      compareAtPrice: 6998,
    });
  });

  it("prevents negative savings", () => {
    expect(
      getUnitPricing({
        price: 3000,
        compareAtPrice: 2000,
      }),
    ).toEqual({
      price: 3000,
      compareAtPrice: 3000,
    });
  });
});

describe("Line pricing", () => {
  it("multiplies unit prices by quantity", () => {
    const result = calculateLinePricing(
      {
        price: 3498,
        compareAtPrice: 3998,
      },
      null,
      2,
    );

    expect(result.total).toBe(6996);
    expect(result.originalTotal).toBe(7996);
    expect(result.savings).toBe(1000);
  });

  it("calculates savings for free products", () => {
    const result = calculateLinePricing(
      {
        price: 0,
        compareAtPrice: 2992,
      },
      null,
      1,
    );

    expect(result.total).toBe(0);
    expect(result.savings).toBe(2992);
  });

  it("returns zero totals for zero quantity", () => {
    const result = calculateLinePricing(
      {
        price: 2798,
        compareAtPrice: 3598,
      },
      null,
      0,
    );

    expect(result.total).toBe(0);
    expect(result.originalTotal).toBe(0);
    expect(result.savings).toBe(0);
  });
});

describe("Bundle totals", () => {
  it("calculates the initial bundle correctly", () => {
    const { totals } = getBundleSummary(initialBundle);

    expect(totals.total).toBe(20987);
    expect(totals.originalTotal).toBe(26678);
    expect(totals.savings).toBe(5691);
    expect(totals.monthlyTotal).toBe(999);
    expect(totals.shipping).toBe(0);
  });

  it("separates recurring and one-time charges", () => {
    const totals = calculateBundleTotals([
      {
        total: 5000,
        originalTotal: 6000,
        billingInterval: null,
      },
      {
        total: 999,
        originalTotal: 1299,
        billingInterval: "month",
      },
    ]);

    expect(totals.subtotal).toBe(5000);
    expect(totals.monthlyTotal).toBe(999);
    expect(totals.total).toBe(5999);
  });
});
