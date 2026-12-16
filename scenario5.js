/*
 * Scenario 5: Double Booking
 * Problem: two people click the same seat at the same time. Both get it.
 * Fix:     lock the seat. The first person gets it, the second is told "taken".
 *
 * seats[i] = how many people booked seat i:  0 = free, 1 = fine, 2 = double-booked
 */

var scenario5 = {
  title: "5. Double Booking",
  takeaway: "Lock each seat. The first person gets it, the second one is told it is taken."
};

scenario5.start = function () {
  scenario5.before = scenario5.makeSide();
  scenario5.after = scenario5.makeSide();
};

scenario5.makeSide = function () {
  var side = { seats: [0, 0, 0, 0], round: 0 };
  scenario5.startRound(side);
  return side;
};

// A round = two people walk to the same seat
scenario5.startRound = function (side) {
  side.seat = side.round % 4;
  if (side.seat === 0) side.seats = [0, 0, 0, 0];

  var seatX = 30 + side.seat * 120 + 50;     // middle of the seat
  side.dots = [
    { type: "normal", x: 60, y: 290, targetX: seatX - 12, targetY: 170 },
    { type: "normal", x: 460, y: 290, targetX: seatX + 12, targetY: 170 }
  ];
  side.resolved = false;
  side.waited = 0;
  side.message = "";
};

scenario5.update = function (dt) {
  scenario5.updateSide(scenario5.before, false, dt);
  scenario5.updateSide(scenario5.after, true, dt);
  scenario5.beforeStat = "Double-bookings: " + scenario5.countDouble(scenario5.before);
  scenario5.afterStat = "Double-bookings: " + scenario5.countDouble(scenario5.after);
};

scenario5.updateSide = function (side, useLock, dt) {
  // Walk both people to the seat
  var bothArrived = true;
  for (var i = 0; i < side.dots.length; i++) {
    var dot = side.dots[i];
    dot.x = dot.x + (dot.targetX - dot.x) * Math.min(1, 3 * dt);
    dot.y = dot.y + (dot.targetY - dot.y) * Math.min(1, 3 * dt);
    if (Math.abs(dot.x - dot.targetX) > 6 || Math.abs(dot.y - dot.targetY) > 6) bothArrived = false;
  }

  // Both click at the same moment
  if (bothArrived && !side.resolved) {
    side.resolved = true;
    if (useLock) {
      side.seats[side.seat] = 1;
      side.message = "2nd person: seat taken, not charged";
    } else {
      side.seats[side.seat] = 2;
    }
  }

  // Wait a bit, then start the next round
  if (side.resolved) {
    side.waited = side.waited + dt;
    if (side.waited > 1.8) {
      side.round = side.round + 1;
      scenario5.startRound(side);
    }
  }
};

scenario5.countDouble = function (side) {
  var count = 0;
  for (var i = 0; i < 4; i++) {
    if (side.seats[i] === 2) count = count + 1;
  }
  return count;
};

scenario5.drawSide = function (ctx, side) {
  for (var i = 0; i < 4; i++) {
    var x = 30 + i * 120;
    var booked = side.seats[i];

    ctx.fillStyle = "#e2e8f0";
    if (booked === 1) ctx.fillStyle = COLORS.green;
    if (booked === 2) ctx.fillStyle = COLORS.red;
    ctx.fillRect(x, 50, 100, 80);

    var textColor = booked === 0 ? COLORS.text : "white";
    drawText(ctx, "Seat " + (i + 1), x + 50, 82, textColor, 15);
    if (booked === 2) drawText(ctx, "Sold twice!", x + 50, 108, "white", 14);
  }
  drawDots(ctx, side.dots);
  drawText(ctx, side.message, 260, 230, COLORS.green, 15);
};

scenario5.draw = function (before, after) {
  scenario5.drawSide(before, scenario5.before);
  scenario5.drawSide(after, scenario5.after);
};
