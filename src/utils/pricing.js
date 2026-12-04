import settings from '../data/bundleSettings.json';

const currencyFormatter = new Intl.NumberFormat(settings.locale, {
  style: 'currency',
  currency: settings.currency,
});

export function formatCurrency(amountInCents) {
  return currencyFormatter.format(amountInCents / 100);
}

export function getUnitPricing(product, variant) {
  const price = variant?.price ?? product.price;

  const compareAtPrice = variant?.compareAtPrice ?? product.compareAtPrice ?? price;

  return {
    price,
    compareAtPrice: Math.max(price, compareAtPrice),
  };
}

export function calculateLinePricing(product, variant, quantity) {
  const { price, compareAtPrice } = getUnitPricing(product, variant);

  const total = price * quantity;
  const originalTotal = compareAtPrice * quantity;

  return {
    unitPrice: price,
    unitCompareAtPrice: compareAtPrice,
    total,
    originalTotal,
    savings: originalTotal - total,
  };
}

export function calculateBundleTotals(items) {
  let subtotal = 0;
  let originalSubtotal = 0;
  let monthlyTotal = 0;
  let originalMonthlyTotal = 0;

  for (const item of items) {
    if (item.billingInterval === 'month') {
      monthlyTotal += item.total;
      originalMonthlyTotal += item.originalTotal;
    } else {
      subtotal += item.total;
      originalSubtotal += item.originalTotal;
    }
  }

  const shipping = settings.shipping.price;

  const originalShipping = Math.max(shipping, settings.shipping.compareAtPrice ?? shipping);

  const includePlan = settings.includeFirstMonthInTotal;

  const total = subtotal + shipping + (includePlan ? monthlyTotal : 0);

  const originalTotal =
    originalSubtotal + originalShipping + (includePlan ? originalMonthlyTotal : 0);

  return {
    subtotal,
    originalSubtotal,
    monthlyTotal,
    originalMonthlyTotal,
    shipping,
    originalShipping,
    total,
    originalTotal,
    savings: originalTotal - total,
  };
}
