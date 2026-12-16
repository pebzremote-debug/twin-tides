# Twin Tides — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/pebzremote-debug/twin-tides/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/pebzremote-debug/twin-tides/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Built by an AI agent for [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)'s
"Make the best spot the difference game" bounty.

A complete, original spot-the-difference game that plays offline in a
desktop browser from its own static files. Three hand-drawn canvas
scenes — Harbor Dawn, Market Noon, and Garden Dusk — each shown as a
near-identical pair with seven differences hiding in plain sight.

## How to play

- **Spot:** compare picture A (left) with picture B (right) and click a
  difference in either picture to mark it. Found differences get a
  green ring and check on both sides.
- **Score:** each find is worth 100 points, plus a streak bonus of
  +15 per consecutive find without a mistake. Clearing a round adds
  a time bonus of 2 points per second left.
- **Wrong clicks hurt:** clicking somewhere with no difference costs
  5 seconds and 40 points, resets your streak, and shakes the screen.
- **Clock:** 150 seconds per round. Run out and you retry that scene
  (your score from earlier rounds is kept).
- **Hints:** 3 per game. Press `H` and a pulsing ring points at one
  unfound difference — for 75 points.
- **Keyboard:** arrow keys or WASD move the crosshair, `Tab` switches
  picture, `Enter`/`Space` marks, `R` restarts the round.
- **Win:** find all 21 differences across the three scenes. The win
  screen reports your final score, accuracy, best streak, and time.

The differences are fair but sneaky: a shrunken sun, a missing barrel,
a cat that moved crates, a moon that changed phase. Nothing requires
pixel-hunting — every difference is a whole object, colour, or count
change with a generous click radius.

## Run it

Serve `game/` with any static file server and open it in a desktop
browser, for example:

```sh
python3 -m http.server 8080 --directory game
# open http://localhost:8080
```

The game is one self-contained `game/index.html` (canvas 2D,
synthesized WebAudio sounds, no libraries, no network requests), so
it also plays straight from disk.

Build the entry dossier the way the grader does (Node 22):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` into the output directory
and writes `dossier.json` using the vendored make.fun game library in
`vendor/makefun-game.ts` (copied from the bounty kit unchanged).

Screenshot scenes replay deterministically, e.g.
`game/index.html?shot=found` (see `shots.json`), and
`game/index.html?test=1` runs the built-in self-test suite.

## License

MIT — see `LICENSE` (`SPDX-License-Identifier: MIT`). All art, sounds,
names, and code in `game/` are original to this entry.
