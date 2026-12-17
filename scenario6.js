/*
 * Scenario 6: Money Taken, No Ticket
 * Problem: you pay, but the seat is already gone. Your money is stuck.
 * Fix:     refund the payment automatically.
 *
 * A ring fills up like a loader. When it is full, we show the result.
 */

var scenario6 = {
  title: "6. Money Taken, No Ticket",
  takeaway: "If you pay after the seat is gone, refund the money automatically."
};

scenario6.start = function () {
  scenario6.time = 0;
  scenario6.stuck = 0;
  scenario6.refunded = 0;
  scenario6.counted = false;
};

scenario6.update = function (dt) {
  scenario6.time = scenario6.time + dt;

  // After 2.2 seconds the ring is full: count the result once
  if (scenario6.time >= 2.2 && !scenario6.counted) {
    scenario6.counted = true;
    scenario6.stuck = scenario6.stuck + 1;
    scenario6.refunded = scenario6.refunded + 1;
  }
  // Start the next payment
  if (scenario6.time >= 3.2) {
    scenario6.time = 0;
    scenario6.counted = false;
  }

  scenario6.beforeStat = "Money stuck: " + scenario6.stuck;
  scenario6.afterStat = "Refunded: " + scenario6.refunded;
};

scenario6.drawRing = function (ctx, isRefund) {
  var done = scenario6.time >= 2.2;
  var fraction = Math.min(1, scenario6.time / 2.2);
  var color = isRefund ? COLORS.green : COLORS.red;
  var x = 260;
  var y = 150;

  ctx.lineWidth = 12;
  ctx.lineCap = "round";

  // grey ring
  ctx.strokeStyle = "#e2e8f0";
  ctx.beginPath();
  ctx.arc(x, y, 70, 0, Math.PI * 2);
  ctx.stroke();

  // coloured ring that fills up
  ctx.strokeStyle = done ? color : COLORS.normal;
  ctx.beginPath();
  ctx.arc(x, y, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fraction);
  ctx.stroke();

  if (!done) {
    drawText(ctx, "Paying...", x, y + 6, COLORS.text, 18);
    return;
  }

  // result: green tick or red X
  ctx.strokeStyle = color;
  ctx.lineWidth = 10;
  ctx.beginPath();
  if (isRefund) {
    ctx.moveTo(x - 25, y + 2);
    ctx.lineTo(x - 7, y + 20);
    ctx.lineTo(x + 28, y - 18);
  } else {
    ctx.moveTo(x - 22, y - 22);
    ctx.lineTo(x + 22, y + 22);
    ctx.moveTo(x + 22, y - 22);
    ctx.lineTo(x - 22, y + 22);
  }
  ctx.stroke();
};

scenario6.draw = function (before, after) {
  scenario6.drawRing(before, false);
  scenario6.drawRing(after, true);
};
