// Pricing rules for Contoso Orders. All money values are integers in paise.
const GST_RATE = 0.12; // packaged food now taxed at 12%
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

  let total = subtotal + subtotal * GST_RATE;

  if (options.loyaltyMember) {
    total = total - total * LOYALTY_DISCOUNT;
  }

  return Math.round(total);
}

module.exports = { calculateTotal, lineTotal, GST_RATE, LOYALTY_DISCOUNT };
