# Coil

Coil is a self-contained neon, grid-locked serpent game for the browser. Chase pellets, preserve a 3.5-second combo window, and thread an increasingly dangerous path through your own growing coil. It includes deterministic simulation tooling, original pixel-art sprites, synthesized sound effects, and an original looping music bed.

## Run locally

```bash
npm ci
npm run dev
```

Open the URL Vite prints. To create the static production site, run `npm run build`; the complete site is written to `dist/`. You can inspect it locally with `npm run preview`.

## Controls

- Arrow keys or WASD: steer
- Esc or P: pause
- Enter or Space: select menu entries
- M: toggle sound
- Backtick (`): toggle the debug overlay

The game runs offline after building and stores only the local BEST score. The `window.__coil` API provides deterministic reset, stepping, state snapshots, scenario setup, and keyboard injection for testing.
