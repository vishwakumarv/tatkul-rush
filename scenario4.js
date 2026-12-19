/*
 * Scenario 4: Signed Timing Token
 * Problem: fast bots book before slower real users.
 * Fix:     a signed admission time is checked before booking.
 */

var scenario4 = {
  title: "4. Signed Timing Token",
  takeaway: "The token carries a signed time. A booking that is too fast is rejected, and the time can't be faked."
};

scenario4.start = function () {
  scenario4.beforeDots = scenario4.makeDots();
  scenario4.afterDots = scenario4.makeDots();
  scenario4.time = 0;
  scenario4.botSeats = 0;
  scenario4.botsRejected = 0;
  scenario4.seatsLeft = 10;
};

scenario4.makeDots = function () {
  var types = ["bot", "normal", "bot", "slow", "normal", "bot", "slow", "normal", "bot", "normal"];
  var dots = [];
  for (var i = 0; i < types.length; i++) {
    var dot = makeDot(types[i], 15, 40 + i * 26);
    if (dot.type === "bot") dot.speed = 200;
    if (dot.type === "normal") dot.speed = 100;
    if (dot.type === "slow") dot.speed = 40;
    dot.elapsed = 0;
    dot.checked = false;
    dot.accepted = false;
    dot.rejected = false;
    dot.rejectionCounted = false;
    dots.push(dot);
  }
  return dots;
};

scenario4.update = function (dt) {
  scenario4.time = scenario4.time + dt;
  scenario4.updateBefore(dt);
  scenario4.updateAfter(dt);
  scenario4.beforeStat = "Seats taken by bots: " + scenario4.botSeats + " / 10";
  scenario4.afterStat = "Bots rejected: " + scenario4.botsRejected;
  if (scenario4.time > 12) scenario4.start();
};

scenario4.updateBefore = function (dt) {
  for (var i = 0; i < scenario4.beforeDots.length; i++) {
    var dot = scenario4.beforeDots[i];
    if (dot.done) continue;
    dot.x = dot.x + dot.speed * dt;
    if (dot.x >= 410) {
      dot.done = true;
      if (scenario4.seatsLeft > 0) {
        scenario4.seatsLeft = scenario4.seatsLeft - 1;
        if (dot.type === "bot") scenario4.botSeats = scenario4.botSeats + 1;
      }
    }
  }
};

scenario4.updateAfter = function (dt) {
  for (var i = 0; i < scenario4.afterDots.length; i++) {
    var dot = scenario4.afterDots[i];
    if (dot.done) continue;

    if (dot.rejected) {
      dot.x = dot.x - 150 * dt;
      if (dot.x <= 15) {
        dot.x = 15;
        dot.rejected = false;
        dot.checked = false;
        dot.accepted = false;
        dot.elapsed = 0;
      }
      continue;
    }

    dot.elapsed = dot.elapsed + dt;
    dot.x = dot.x + dot.speed * dt;

    if (!dot.checked && dot.x >= 350) {
      dot.checked = true;
      if (dot.elapsed < 3) {
        dot.rejected = true;
        if (!dot.rejectionCounted) {
          dot.rejectionCounted = true;
          scenario4.botsRejected = scenario4.botsRejected + 1;
        }
      } else {
        dot.accepted = true;
      }
    } else if (dot.accepted && dot.x >= 510) {
      dot.done = true;
    }
  }
};

scenario4.draw = function (before, after) {
  drawBox(before, 410, 20, 100, 290, "Payment Page", COLORS.red);
  drawDots(before, scenario4.beforeDots);

  drawBox(after, 310, 20, 80, 290, "Server", COLORS.green);
  drawBox(after, 410, 20, 100, 290, "Payment Page", COLORS.green);

  for (var i = 0; i < scenario4.afterDots.length; i++) {
    var dot = scenario4.afterDots[i];
    if (dot.done) continue;

    if (dot.rejected) {
      after.beginPath();
      after.arc(dot.x, dot.y, 6, 0, Math.PI * 2);
      after.fillStyle = COLORS.red;
      after.fill();
      drawCross(after, dot.x, dot.y);
      drawText(after, "401 too fast", dot.x, dot.y - 14, COLORS.red, 11);
    } else {
      if (dot.accepted) {
        after.beginPath();
        after.arc(dot.x, dot.y, 6, 0, Math.PI * 2);
        after.fillStyle = COLORS.green;
        after.fill();
      } else {
        after.beginPath();
        after.arc(dot.x, dot.y, 6, 0, Math.PI * 2);
        after.fillStyle = COLORS[dot.type];
        after.fill();
      }
      drawText(after, dot.elapsed.toFixed(1) + "s", dot.x, dot.y - 12, COLORS.text, 11);
    }
  }
};
