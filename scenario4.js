/*
 * Scenario 4: Forged Pass
 * Problem: cheaters (purple) make fake queue passes and jump the line.
 * Fix:     every real pass is signed with a secret key. Fake ones are sent back (401).
 */

var scenario4 = {
  title: "4. Forged Pass",
  takeaway: "Sign every pass with a secret key. A fake pass fails the check and is sent back."
};

scenario4.start = function () {
  scenario4.beforeDots = scenario4.makeDots();
  scenario4.afterDots = scenario4.makeDots();
  scenario4.time = 0;
  scenario4.fakeIn = 0;
  scenario4.fakeBlocked = 0;
};

// 8 dots in a column. Purple (bot) dots carry a fake pass.
scenario4.makeDots = function () {
  var types = ["normal", "bot", "normal", "bot", "slow", "bot", "normal", "bot"];
  var dots = [];
  for (var i = 0; i < types.length; i++) {
    dots.push(makeDot(types[i], random(15, 60), 40 + i * 30));
  }
  return dots;
};

scenario4.update = function (dt) {
  scenario4.time = scenario4.time + dt;
  scenario4.updateBefore(dt);
  scenario4.updateAfter(dt);
  scenario4.beforeStat = "Fake passes that got in: " + scenario4.fakeIn;
  scenario4.afterStat = "Fake passes blocked: " + scenario4.fakeBlocked;
  if (scenario4.time > 10) scenario4.start();
};

// BEFORE: nobody checks the pass, so everyone gets in
scenario4.updateBefore = function (dt) {
  for (var i = 0; i < scenario4.beforeDots.length; i++) {
    var dot = scenario4.beforeDots[i];
    if (dot.done) continue;
    dot.x = dot.x + dot.speed * dt;
    if (dot.x >= 440) {
      dot.done = true;
      if (dot.type === "bot") scenario4.fakeIn = scenario4.fakeIn + 1;
    }
  }
};

// AFTER: at the lock (x = 230), a fake pass is sent back to the start
scenario4.updateAfter = function (dt) {
  for (var i = 0; i < scenario4.afterDots.length; i++) {
    var dot = scenario4.afterDots[i];
    if (dot.done) continue;

    if (dot.bounced) {
      dot.x = Math.max(30, dot.x - 150 * dt);
      continue;
    }
    dot.x = dot.x + dot.speed * dt;
    if (dot.type === "bot" && dot.x >= 230) {
      dot.bounced = true;
      scenario4.fakeBlocked = scenario4.fakeBlocked + 1;
    } else if (dot.x >= 480) {
      dot.done = true;
    }
  }
};

scenario4.draw = function (before, after) {
  drawBox(before, 400, 20, 100, 290, "Booking Gate", COLORS.red);
  drawDots(before, scenario4.beforeDots);

  drawBox(after, 200, 20, 60, 290, "Lock", COLORS.green);
  drawBox(after, 400, 20, 100, 290, "Booking Gate", COLORS.green);
  drawDots(after, scenario4.afterDots);
  for (var i = 0; i < scenario4.afterDots.length; i++) {
    var dot = scenario4.afterDots[i];
    if (dot.bounced) drawText(after, "401", dot.x, dot.y - 12, COLORS.red, 12);
  }
};
