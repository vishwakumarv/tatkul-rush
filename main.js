/*
 * main.js
 * Picks the scenario, runs the animation loop, and handles the buttons.
 */

var scenarios = [scenario1, scenario2, scenario3, scenario4, scenario5, scenario6];
var current = scenario1;
var currentIndex = 0;
var playing = true;
var lastTime = 0;

var beforeCtx = document.getElementById("beforeCanvas").getContext("2d");
var afterCtx = document.getElementById("afterCanvas").getContext("2d");

// Show scenario number "index" (0 to 5)
function loadScenario(index) {
  currentIndex = index;
  current = scenarios[index];
  current.start();
  current.update(0);   // fills in the numbers under the canvases

  document.getElementById("heading").textContent = current.title;
  document.getElementById("takeaway").textContent = current.takeaway;

  var tabs = document.querySelectorAll(".tab");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle("active", i === index);
  }
}

function togglePlay() {
  playing = !playing;
  document.getElementById("playButton").textContent = playing ? "Pause" : "Play";
}

function restart() {
  loadScenario(currentIndex);
}

// Runs about 60 times per second
function loop(time) {
  var seconds = (time - lastTime) / 1000;
  lastTime = time;
  if (seconds > 0.05) seconds = 0.05;

  if (playing) current.update(seconds);

  clearCanvas(beforeCtx);
  clearCanvas(afterCtx);
  current.draw(beforeCtx, afterCtx);

  document.getElementById("beforeStat").textContent = current.beforeStat;
  document.getElementById("afterStat").textContent = current.afterStat;

  requestAnimationFrame(loop);
}

loadScenario(0);
requestAnimationFrame(loop);
