/*
 * Scenario 1: Site Freeze
 * Problem: everyone hits the database at once, so it crashes.
 * Fix:     hold people in a waiting room, let a few in at a time.
 */

var scenario1 = {
  title: "1. Site Freeze",
  //takeaway: "Don't let everyone hit the database at once. Hold them in a waiting room and let a few in at a time."
};

scenario1.start = function () {
  scenario1.startBefore();
  scenario1.startAfter();
};

scenario1.startBefore = function () {
  scenario1.beforeDots = makeCrowd(60);
  scenario1.beforeLoad = 0;
  scenario1.crashTimer = 0;
};

scenario1.startAfter = function () {
  scenario1.afterDots = makeCrowd(60);
  scenario1.afterLoad = 10;
  scenario1.admitTimer = 0;
  for (var i = 0; i < scenario1.afterDots.length; i++) {
    scenario1.afterDots[i].state = "walking";     // walking -> waiting -> admitted -> done
    scenario1.afterDots[i].waitX = random(150, 280);
  }
};

scenario1.update = function (dt) {
  scenario1.updateBefore(dt);
  scenario1.updateAfter(dt);
  scenario1.beforeStat = "Server load: " + Math.round(scenario1.beforeLoad) + "%";
  scenario1.afterStat = "Server load: " + Math.round(scenario1.afterLoad) + "%";
};

// BEFORE: everybody runs into the database. Too many = crash.
scenario1.updateBefore = function (dt) {
  if (scenario1.crashTimer > 0) {
    scenario1.crashTimer = scenario1.crashTimer - dt;
    if (scenario1.crashTimer <= 0) scenario1.startBefore();
    return;
  }
  var inside = 0;
  for (var i = 0; i < scenario1.beforeDots.length; i++) {
    var dot = scenario1.beforeDots[i];
    dot.x = Math.min(dot.x + dot.speed * dt, 470);
    if (dot.x > 360) inside = inside + 1;
  }
  scenario1.beforeLoad = Math.min(100, inside * 4);
  if (scenario1.beforeLoad >= 100) scenario1.crashTimer = 2;
};

// AFTER: dots wait in the waiting room. One new dot is let in every 0.2 seconds.
scenario1.updateAfter = function (dt) {
  var inBooking = 0;
  var allDone = true;

  for (var i = 0; i < scenario1.afterDots.length; i++) {
    var dot = scenario1.afterDots[i];
    if (dot.state === "walking") {
      dot.x = dot.x + dot.speed * dt;
      if (dot.x >= dot.waitX) dot.state = "waiting";
    } else if (dot.state === "admitted") {
      dot.x = dot.x + 500 * dt;
      inBooking = inBooking + 1;
      if (dot.x >= 480) dot.state = "done";
    }
    if (dot.state !== "done") allDone = false;
  }

  scenario1.admitTimer = scenario1.admitTimer + dt;
  if (scenario1.admitTimer > 0.2) {
    scenario1.admitTimer = 0;
    for (var j = 0; j < scenario1.afterDots.length; j++) {
      if (scenario1.afterDots[j].state === "waiting") {
        scenario1.afterDots[j].state = "admitted";
        break;
      }
    }
  }

  scenario1.afterLoad = 10 + inBooking * 4;
  if (allDone) scenario1.startAfter();
};

scenario1.draw = function (before, after) {
  var crashed = scenario1.crashTimer > 0;

  drawBox(before, 360, 40, 140, 250, "Database", crashed ? COLORS.red : COLORS.line);
  drawLoadBar(before, 372, 250, 116, scenario1.beforeLoad);
  drawDots(before, scenario1.beforeDots);
  if (crashed) drawText(before, "CRASHED!", 180, 165, COLORS.red, 28);

  drawBox(after, 130, 40, 170, 250, "Waiting Room", COLORS.green);
  drawBox(after, 360, 40, 140, 250, "Booking Room", COLORS.green);
  drawLoadBar(after, 372, 250, 116, scenario1.afterLoad);
  for (var i = 0; i < scenario1.afterDots.length; i++) {
    if (scenario1.afterDots[i].state !== "done") drawDot(after, scenario1.afterDots[i]);
  }
};
