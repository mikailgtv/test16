# Emberwatch — Handoff after Phase 10.5 (partial)

## Build
```
npm install
npm run build        # -> dist/index.html (single file, offline)
```
`emberwatch-standalone.html` is a copy of that build.

## Layout
- `src/game/emberwatch.js` — the full Phase 10.4 engine bundle with 9 patches applied (see CHANGELOG.md).
- `src/game/game.css` — the engine's compiled styles.
- `src/main.tsx` — imports the CSS and the engine.
- `test-results/smoke.cjs`, `test-results/smith.cjs` — Playwright scripts used for verification. Run with `node <file> <path-to-html>`.

## Important limit
The repo has no `src/` folder with readable source. Edits are patches to minified code, so each future change should be written as an anchored string replacement against the bundle, and each anchor should be checked for uniqueness.

## Verified in headless Chromium
- Build succeeds; no console or page errors on load.
- Test Mode grants 1,000,000 wood/stone/food/coins.
- Clock advances at the 12-minute rate.
- Workshop click opens the Blacksmith shop; the weapon-bar slot is gone. Screenshot: `screenshots/blacksmith-shop.png`.

## Not implemented (open work)
- Req 1: purchase/equip flow not re-tested in-game; workshop walk-up prompt not reworked.
- Req 2: hammer and weapon hand attachment not changed.
- Req 3–4: short/long attack system and Stormforged Hammer overhaul not implemented.
- Req 5: unified wall/gate system not implemented.
- Req 6: raid-leader retreat not changed.
- Req 8: dynamic shadows not changed.
- Req 9: character animation overhaul not implemented.
- Req 10: white-robe Gandalf not implemented (only regen and the two-day timer).
- Req 11: unlock-all, castle/population/security setters, and the other dev tools were not verified.
- Req 12: visual pass not done.
- Req 13: audio not verified.
- Req 14–15: full acceptance suite and screenshots not produced. Only the items above have evidence.
- Deliverables: ZIP and standalone HTML are produced; the ZIP is verified by a fresh extraction and rebuild (see test-results/phase-10.5-report.txt).
