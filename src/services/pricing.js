// Pricing rules for Contoso Orders. All money values are integers in paise.
const GST_RATE = 0.18;
const LOYALTY_DISCOUNT = 0.05;

function lineTotal(item) {
  const quantity = item.quantity || 1;
  return item.pricePaise * quantity;
}

function calculateTotal(items, options = {}) {
  let subtotal = 0;
  for (const item of items || []) {
    subtotal += lineTotal(item);
  }

  if (options.loyaltyMember) {
    subtotal = subtotal - subtotal * LOYALTY_DISCOUNT;
  }

  const total = subtotal + subtotal * GST_RATE;

  return Math.round(total);
}

module.exports = { calculateTotal, lineTotal, GST_RATE, LOYALTY_DISCOUNT };
