# Tatkal Rush Simulator (simple version)

Plain HTML + CSS + JavaScript. No install, no server.
**Double-click `index.html` to run it.**

## Dot colours
- Blue = normal user
- Orange = slow user
- Purple = bot

## Files (read in this order)
| File | What it does |
|------|--------------|
| `helpers.js` | Colours, dots, and tiny drawing functions |
| `scenario1.js` | Site freeze: waiting room vs everyone at once |
| `scenario2.js` | Fairness: race vs lottery |
| `scenario3.js` | Bots: 4 gates stop them |
| `scenario4.js` | Forged pass: fake passes are sent back |
| `scenario5.js` | Double booking: seat lock |
| `scenario6.js` | Money taken: auto-refund |
| `main.js` | Animation loop and buttons |
| `index.html`, `style.css` | Page layout and look |

## Every scenario has the same 3 functions
- `start()`  : set up the dots
- `update(dt)` : move the dots a little (dt = seconds since last frame)
- `draw(before, after)` : paint the left (BEFORE) and right (AFTER) canvases
# tatkul-rush
# tatkul-rush
