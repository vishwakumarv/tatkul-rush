/*
 * helpers.js
 * Small tools used by every scenario: colours, dots, and simple drawing.
 */

var COLORS = {
  normal: "#2563eb",   // blue   = normal user
  slow: "#f59e0b",     // orange = slow user
  bot: "#9333ea",      // purple = bot
  red: "#ff2d55",
  green: "#00c853",
  text: "#111827",
  box: "#f1f5f9",
  line: "#cbd5e1"
};

// A random number between min and max
function random(min, max) {
  return min + Math.random() * (max - min);
}

// One dot. type is "normal", "slow" or "bot". Bots are fast, slow users are slow.
function makeDot(type, x, y) {
  var speed = random(80, 120);
  if (type === "slow") speed = random(35, 50);
  if (type === "bot") speed = random(180, 220);
  return { type: type, x: x, y: y, speed: speed };
}

// A crowd of dots: mostly normal, some slow, some bots
function makeCrowd(count) {
  var dots = [];
  for (var i = 0; i < count; i++) {
    var type = "normal";
    if (i % 5 === 0) type = "slow";
    if (i % 7 === 0) type = "bot";
    dots.push(makeDot(type, random(15, 90), random(60, 270)));
  }
  return dots;
}

// ---------- Drawing ----------

function clearCanvas(ctx) {
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 520, 330);
}

function drawDot(ctx, dot) {
  ctx.beginPath();
  ctx.arc(dot.x, dot.y, 6, 0, Math.PI * 2);
  ctx.fillStyle = COLORS[dot.type];
  ctx.fill();
}

// Draw every dot except the ones marked "done"
function drawDots(ctx, dots) {
  for (var i = 0; i < dots.length; i++) {
    if (!dots[i].done) drawDot(ctx, dots[i]);
  }
}

function drawText(ctx, text, x, y, color, size) {
  ctx.fillStyle = color;
  ctx.font = "bold " + size + "px Arial";
  ctx.textAlign = "center";
  ctx.fillText(text, x, y);
}

// A box with a title at the top
function drawBox(ctx, x, y, width, height, title, color) {
  ctx.fillStyle = COLORS.box;
  ctx.fillRect(x, y, width, height);
  ctx.lineWidth = 3;
  ctx.strokeStyle = color;
  ctx.strokeRect(x, y, width, height);
  drawText(ctx, title, x + width / 2, y + 22, COLORS.text, 13);
}

// A red X
function drawCross(ctx, x, y) {
  ctx.strokeStyle = COLORS.red;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 8);
  ctx.lineTo(x + 8, y + 8);
  ctx.moveTo(x + 8, y - 8);
  ctx.lineTo(x - 8, y + 8);
  ctx.stroke();
}

// A load bar: green normally, red when full
function drawLoadBar(ctx, x, y, width, percent) {
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(x, y, width, 22);
  ctx.fillStyle = percent >= 100 ? COLORS.red : COLORS.green;
  ctx.fillRect(x, y, width * percent / 100, 22);
  drawText(ctx, "Load " + Math.round(percent) + "%", x + width / 2, y + 16, COLORS.text, 12);
}
