# Kopi Senja — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/nusasaputrarama-max/mf-spot-the-difference-2/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/nusasaputrarama-max/mf-spot-the-difference-2/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

A cozy spot-the-difference game for the [make.fun](https://make.fun) bounty
"Make the best spot the difference game". Three hand-drawn SVG scenes — a café
window with a cat, a night market under lanterns, and a harbor at dusk — each
shown as two near-identical pictures side by side. Click either picture where
they differ: found differences get a ring and tick on both panels, and the big
counter shows how many still hide.

## Play

Serve `game/` with any static file server and open `index.html` in a desktop
browser. No build step, no network requests, no dependencies.

- **Mouse:** click a difference on either picture.
- **Keyboard:** arrow keys / WASD move the crosshair (mirrored on both
  panels), Enter marks, H hint, R restart, M mute, N next scene.
- Timer, score with combo bonuses, mistakes, three hints per scene, star
  rating, and synthesized WebAudio chimes that rise with each find.
- Demo mode: `index.html?scene=1&found=4` pre-marks differences.

## Layout

- `game/index.html` + `game/style.css` — page and café-at-dusk theme
- `game/src/scenes.js` — the three SVG scenes and their difference lists
- `game/src/game.js` — marking, counter, timer, hints, score, keyboard
- `game/src/audio.js` — WebAudio chimes, no sound files
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — real renders of the game (first by name is the cover)

MIT licensed. Original art, names and code.
