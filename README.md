[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) [![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/BigQ2024/pepper-peak-kart-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) [![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/BigQ2024/pepper-peak-kart-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

# Pepper Peak Kart GP

A complete, original kart-racing game that runs entirely offline in a desktop
browser. No build step, no dependencies, no network requests — just open
`game/index.html` in Chrome and race.

![Race in progress](screenshots/02-race.png)

## The race

- **Sunnyvale Circuit**: a hand-drawn top-down track with grass pepper fields,
  red-and-white curbs, tire walls on the corners, trees, a grandstand and a
  checkered start/finish line with a six-kart starting grid.
- **6 racers, 3 laps**: you start 6th in the red kart against five AI rivals
  (Mika, Pesto, Yuna, Bruno and Suki), each with their own racing line,
  skill level and item habits.
- **Items** from glowing `?` crates:
  - 🌶 **Turbo Pepper** — a fiery speed boost with flame trails.
  - 🍌 **Banana Peel** — dropped behind you; anyone who touches it spins out.
  - ⭐ **Starfruit** — temporary top speed plus invincibility; ram rivals to
    send them spinning.
- **Driving feel**: acceleration/braking/reverse, grass slowdown, tire-wall
  collisions, kart-to-kart bumps, and **drifting** (hold SHIFT in corners)
  with smoke particles.
- **Race presentation**: 3-2-1-GO countdown, live lap counter, position,
  race clock, speedometer, item slot, a live minimap, lap/final-lap banners,
  and a full results table when you cross the line. Finish first to take the
  trophy.

## Controls

| Input | Action |
| --- | --- |
| `W A S D` or Arrow keys | Accelerate / steer / brake-reverse |
| `SPACE` | Use item |
| `SHIFT` (while steering) | Drift |
| Mouse | Hold button to accelerate, move left/right to steer; click buttons |

## Files

- `game/index.html` — the whole game (HTML/CSS/JS in one file, zero external
  references).
- `main.ts` — a tiny Node 22 entry point that verifies and lists the game
  files (`node main.ts`).
- `screenshots/` — race screenshots (starting grid, mid-race with items,
  finish/results).

Tip: append `?scene=start`, `?scene=race` or `?scene=finish` to the page URL
to preview those moments instantly.
