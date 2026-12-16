/*
 * Scenario 2: Fairness
 * Problem: in a race, bots and fast internet always win.
 * Fix:     pick the winners by lottery, so everyone has the same chance.
 */

var scenario2 = {
  title: "2. Fairness",
  takeaway: "In a race, bots always win. In a lottery, a slow user has the same chance as anyone else."
};

scenario2.start = function () {
  scenario2.startRace();
  scenario2.startLottery();
};

// 10 dots, one per lane. 3 seats to win.
scenario2.makeDots = function () {
  var types = ["slow", "bot", "normal", "slow", "bot", "normal", "normal", "bot", "slow", "normal"];
  var dots = [];
  for (var i = 0; i < types.length; i++) {
    dots.push(makeDot(types[i], 20, 30 + i * 26));
  }
  return dots;
};

scenario2.startRace = function () {
  scenario2.raceDots = scenario2.makeDots();
  scenario2.raceTime = 0;
  scenario2.raceWinners = [];
};

scenario2.startLottery = function () {
  scenario2.lotteryDots = scenario2.makeDots();
  scenario2.lotteryTime = 0;
  scenario2.lotteryWinners = [];
  scenario2.shuffleTimer = 0;
  scenario2.picked = false;
  scenario2.moveDotsRandomly();
};

// Put every lottery dot at a random spot inside the pool
scenario2.moveDotsRandomly = function () {
  for (var i = 0; i < scenario2.lotteryDots.length; i++) {
    scenario2.lotteryDots[i].x = random(40, 230);
    scenario2.lotteryDots[i].y = random(60, 280);
  }
};

scenario2.update = function (dt) {
  scenario2.updateRace(dt);
  scenario2.updateLottery(dt);
  scenario2.beforeStat = "Winners: " + (scenario2.raceWinners.join(", ") || "-");
  scenario2.afterStat = "Winners: " + (scenario2.lotteryWinners.join(", ") || "-");
};

// BEFORE: the first 3 dots to reach the seats win
scenario2.updateRace = function (dt) {
  scenario2.raceTime = scenario2.raceTime + dt;
  for (var i = 0; i < scenario2.raceDots.length; i++) {
    var dot = scenario2.raceDots[i];
    if (dot.x < 440) {
      dot.x = dot.x + dot.speed * dt;
      if (dot.x >= 440 && scenario2.raceWinners.length < 3) {
        scenario2.raceWinners.push(dot.type);
      }
    }
  }
  if (scenario2.raceTime > 8) scenario2.startRace();
};

// AFTER: shuffle for 1.5 seconds, then pick 3 random winners
scenario2.updateLottery = function (dt) {
  scenario2.lotteryTime = scenario2.lotteryTime + dt;

  if (scenario2.lotteryTime < 1.5) {
    scenario2.shuffleTimer = scenario2.shuffleTimer + dt;
    if (scenario2.shuffleTimer > 0.1) {
      scenario2.shuffleTimer = 0;
      scenario2.moveDotsRandomly();
    }
    return;
  }

  if (!scenario2.picked) {
    scenario2.picked = true;
    var shuffled = scenario2.lotteryDots.slice().sort(function () { return Math.random() - 0.5; });
    for (var i = 0; i < 3; i++) {
      shuffled[i].won = true;
      shuffled[i].targetY = 90 + i * 60;
      scenario2.lotteryWinners.push(shuffled[i].type);
    }
  }

  // Winners slide into the seats box
  for (var j = 0; j < scenario2.lotteryDots.length; j++) {
    var dot = scenario2.lotteryDots[j];
    if (dot.won) {
      dot.x = dot.x + (470 - dot.x) * 3 * dt;
      dot.y = dot.y + (dot.targetY - dot.y) * 3 * dt;
    }
  }
  if (scenario2.lotteryTime > 7) scenario2.startLottery();
};

scenario2.draw = function (before, after) {
  drawBox(before, 430, 20, 80, 290, "Seats", COLORS.red);
  drawDots(before, scenario2.raceDots);

  var title = scenario2.lotteryTime < 1.5 ? "Shuffling..." : "Shuffled";
  drawBox(after, 20, 20, 250, 290, title, COLORS.green);
  drawBox(after, 430, 20, 80, 290, "Seats", COLORS.green);
  drawDots(after, scenario2.lotteryDots);
};
