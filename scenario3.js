/*
 * Scenario 3: Bots
 * Problem: bots fill the form in 1 second and take the seats.
 * Fix:     4 simple gates. Each bot gets stopped at one of them.
 */

var scenario3 = {
  title: "3. Bots",
  takeaway: "Four simple gates (OTP, max 4 tickets, rate limit, bot check) stop the bots, so real people get the seats.",
  gateNames: ["OTP", "Max 4", "Rate limit", "Bot check"],
  gateX: [100, 190, 280, 370]
};

scenario3.start = function () {
  scenario3.beforeDots = scenario3.makeTraffic();
  scenario3.afterDots = scenario3.makeTraffic();
  scenario3.time = 0;
  scenario3.seatsLeft = 10;
  scenario3.botSeats = 0;
  scenario3.botsBlocked = 0;
};

// 20 dots: half are bots. Each bot is given a gate to be stopped at.
scenario3.makeTraffic = function () {
  var types = ["bot", "normal", "bot", "slow"];
  var dots = [];
  var botCount = 0;
  for (var i = 0; i < 20; i++) {
    var dot = makeDot(types[i % 4], random(15, 60), 40 + (i % 10) * 24);
    if (dot.type === "bot") {
      dot.stopX = scenario3.gateX[botCount % 4];
      botCount = botCount + 1;
    }
    dots.push(dot);
  }
  return dots;
};

scenario3.update = function (dt) {
  scenario3.time = scenario3.time + dt;
  scenario3.updateBefore(dt);
  scenario3.updateAfter(dt);
  scenario3.beforeStat = "Seats taken by bots: " + scenario3.botSeats + " / 10";
  scenario3.afterStat = "Bots blocked: " + scenario3.botsBlocked;
  if (scenario3.time > 10) scenario3.start();
};

// BEFORE: whoever reaches the form first takes a seat
scenario3.updateBefore = function (dt) {
  for (var i = 0; i < scenario3.beforeDots.length; i++) {
    var dot = scenario3.beforeDots[i];
    if (dot.done) continue;
    dot.x = dot.x + dot.speed * dt;
    if (dot.x >= 430) {
      dot.done = true;
      if (scenario3.seatsLeft > 0) {
        scenario3.seatsLeft = scenario3.seatsLeft - 1;
        if (dot.type === "bot") scenario3.botSeats = scenario3.botSeats + 1;
      }
    }
  }
};

// AFTER: bots stop at their gate, real people walk through
scenario3.updateAfter = function (dt) {
  for (var i = 0; i < scenario3.afterDots.length; i++) {
    var dot = scenario3.afterDots[i];
    if (dot.done || dot.blocked) continue;
    dot.x = dot.x + dot.speed * dt;
    if (dot.type === "bot" && dot.x >= dot.stopX) {
      dot.blocked = true;
      scenario3.botsBlocked = scenario3.botsBlocked + 1;
    } else if (dot.x >= 490) {
      dot.done = true;
    }
  }
};

scenario3.draw = function (before, after) {
  drawBox(before, 430, 20, 80, 290, "Booking Form", COLORS.red);
  drawDots(before, scenario3.beforeDots);

  for (var g = 0; g < 4; g++) {
    drawBox(after, scenario3.gateX[g] - 38, 20, 76, 290, scenario3.gateNames[g], COLORS.green);
  }
  drawBox(after, 430, 20, 80, 290, "Seats", COLORS.green);
  drawDots(after, scenario3.afterDots);
  for (var i = 0; i < scenario3.afterDots.length; i++) {
    if (scenario3.afterDots[i].blocked) drawCross(after, scenario3.afterDots[i].x, scenario3.afterDots[i].y);
  }
};
