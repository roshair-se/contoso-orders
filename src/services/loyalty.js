// Loyalty points: 1 point per Rs 100 spent, double points at weekends, capped at 500 per order.
function pointsFor(totalPaise, date = new Date()) {
  const rupees = Math.floor(totalPaise / 100);
  let points = Math.floor(rupees / 100);
  const day = date.getDay();
  if (day === 0 || day === 6) {
    points = points * 2;
  }
  return Math.min(points, 500);
}

// Tier is based on lifetime points
function tierFor(lifetimePoints) {
  if (lifetimePoints >= 5000) return 'gold';
  if (lifetimePoints >= 1000) return 'silver';
  return 'bronze';
}

module.exports = { pointsFor, tierFor };
