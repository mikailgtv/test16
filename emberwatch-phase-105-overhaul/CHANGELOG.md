# Changelog — Emberwatch Phase 10.5 (partial)

## Source recovery
- The GitHub repo `mikailgtv/test15` contains only the built Phase 10.4 bundle (`emberwatch-standalone.html`), not the original `src/` tree. This project wraps that bundle in `src/game/emberwatch.js` (+ `src/game/game.css`) and patches it with deterministic string replacements (see the patch list in the session, each anchor asserted to match exactly once).
- `src/main.tsx` imports the game bundle; the engine mounts itself on `#root`. `App.tsx` is still the template placeholder and is not used.

## Changed in this phase
- **Day/night cycle (req. 7):** `cycleSeconds` 900 → 720, i.e. exactly 12 real minutes per in-game day at 1× speed. Measured in headless Chromium: 0.1672 h over 5 s versus 0.1667 expected. Event schedules are day-based and were not touched.
- **Test Mode resources (req. 11, partial):** a new Test Mode save starts with 1,000,000 wood, stone, food and coins. The dev-tool refill button is relabelled "Refill to 1,000,000". Normal saves and balance are unchanged.
- **Gandalf regeneration (req. 10, partial):** during daylight (sunrise to sunset) he regenerates to full health over a quarter of a day (3 in-game minutes). Regeneration stops at night and while he is down.
- **Gandalf resurrection timer (req. 10, partial):** the down timer is now two in-game days (`2 × cycleSeconds`), scaled by game speed and paused with the clock. Notice text updated.
- **Blacksmith integration (req. 1, partial):** the standalone "Blacksmith (N)" slot in the weapon bar is removed. Clicking a completed Workshop building (or using the nearest-site interaction) opens the Blacksmith Workshop shop. The N key still works.

## Not done in this phase
See `PROJECT_HANDOFF.md` for the full list. In short: white Gandalf robes, weapon hand attachment, short/long attacks, Stormforged Hammer rework, unified walls and gates, raid leader retreat, dynamic shadows, character animation overhaul, the visual pass (req. 12), and audio verification (req. 13). These were not implemented.
