# Night Ferry: design as implemented

This describes the game in `src/game` as built (stage 1 of 3), so later stages can extend it without breaking its look. The last section records what was checked and what was not.

## Overview

Night Ferry is a calm 3D evening for one player, about five minutes long. The picture carries the mood: a wooden ferry, a harbour village, paper lanterns, and long reflections on the water. Text is short and stays at the edges. Warm light means "someone is here, or something can be done"; everything else is sea, sky and hill.

The title, pause, settings, controls and end screens belong to the platform kit (`src/platform/shell.css`, protected). The game gives the kit its words and three theme colours (`gameDefinition` in `src/game/index.ts`) and draws one thing over the view itself, the labels in `src/game/overlay.ts`.

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Accent: kit bar, edge of a label that matters now, its second line, arrows, key cap | `#ffb45c` | `theme.accent`, `LAMP` in `overlay.ts` |
| Text over the view | `#fff3dc` | `theme.ink`, `PAPER` in `overlay.ts` |
| Kit surface | `#1a1626` | `theme.surface` |
| Label background | `rgba(20, 18, 30, 0.82)` | `INK` in `overlay.ts` |
| Text on a key cap | `#1c1420` | `overlay.ts` |

Computed contrast on a label, for the lightest and darkest view that can lie behind it: text 9.8:1 over white and 17.3:1 over black; accent text 6.1:1 and 10.8:1; key cap 10.2:1.

The evening's palette is one table, `HOURS` in `src/game/sky.ts`: six times of day, each with zenith, horizon, sun glow, haze, water, light colour, light strength and ambient. Sky, fog, water, sun, moon and reflections all read it. Change the time of day there and nowhere else.

Materials are made once in `src/game/surfaces.ts` (`wood`, `plaster`, `roof`, `stone`, `leaf`, `cloth`, `ground`, `brass`, `pane`, `paper`). Their pictures are pale and are tinted by each part's own colour. `bumpScale` is a depth in world units: keep it at a few hundredths.

## Typography

- Kit screens: Rubik, carried in the protected `shell.css`.
- Labels over the view: `ui-sans-serif, system-ui, ...` (`FONT` in `overlay.ts`), matching the kit's play display. Name 600 at 15px (14px on a phone), second line 500 at 13px (12px on a phone).
- Sentence case everywhere the game writes. The kit sets its objective line and touch buttons in capitals.
- Game strings are plain ASCII, as the publisher requires, so apostrophes and quotes are straight.

## Layout

`overlay.ts` places every label from `kit.hud.layout().free`, read each frame, less 18px (10px on a phone). Order of claim: the prompt (low, centred), then labels that matter now, then the rest by distance. A label that would touch another moves down; if there is no room it is not drawn. A label that matters now but is out of sight waits at the side to turn toward, with an arrow. Below 90 by 40 of free room nothing is drawn.

The camera (`src/game/view.ts`) widens its lens on narrow views (52, 60 or 68 degrees) and stands further back on an upright phone. On a wide view the title frames the jetty to the right of the menu; on an upright one it is centred.

## Elevation and depth

Labels are flat: no shadow, and a 1.5px accent edge only when they matter now. Depth in the world comes from one shadow-casting light (sun, then moon), haze, reflections and bloom above brightness 1. Bloom and reflections are off at Low quality.

## Shapes

Labels are pills with a radius of up to 14px; the key cap has 6px. In the world: round-bellied paper on strings, square lanterns on rafts, hipped roofs, planks.

## Components

| Part | Source | Use |
| --- | --- | --- |
| Label and prompt | `overlay.ts`, `Mark` | Names a place, with one short second line. `now: true` for what matters |
| `Joiner` | `joiner.ts` | Joins many coloured parts into one mesh. Use it for anything built |
| `heightAt`, `JETTIES`, `swell`, `pushClear` | `places.ts` | The one source for land, places, waves and collisions |
| `Lanterns.light` | `lanterns.ts` | The only way a lantern is lit |
| `Sparks.add` | `sparks.ts` | Every flame and firework |
| Lines of speech | `words.ts`, `say` in `index.ts` | One or two short sentences, queued |

## Do and do not

- Do light things to say something. A warm colour with no meaning weakens the rest.
- Do add a new place in `places.ts` first; land, water and ferry follow.
- Do not add a timer, a loss or a warning tone. Every event also resolves by itself.
- Do not draw at a fixed screen position, or write a second palette beside `HOURS`.

## Install, preview, rebuild

`npm ci`, then `npm run dev` to preview while editing. `npm run build` runs the publisher's source check and writes `dist/`; `npx vite preview` serves that export. `dist/` uses relative addresses, so it works from any folder of a static host.

## Checks on the final source

Run on Linux with Chromium's headless shell and a software renderer (no graphics card).

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Passed, no errors |
| `npm run build` | Passed: source check clean over 19 files, then the production build |
| A scripted player, full evening on `dist/` | Ended at 306 s with `won`; 9 carried, 19 lanterns lit, oranges delivered, keeper woken, 37 s of fireworks, score 2720. Progress never fell |
| A player who does nothing | Ended at 352 s with `won`, score 0, all 33 lanterns lit. Progress never fell |
| Play again, quit to title, new run | State is fresh each time |
| Keyboard, mouse, controller, touch | Sailing, turning, looking, bell, pause and resume passed on keyboard and mouse; sailing, looking and bell on a simulated controller; stick, second-finger look and both buttons on emulated touch |
| Low quality and reduced motion | Set through the settings screen; ran without errors |
| Script and network errors | None. One three.js notice about the kit's shadow type |
| Design probe, 320, 390 and 1440 wide | 14 of 16 |

The scripted runs replaced the page's frame clock to go faster than real time. The probe ran with frames slowed so the software renderer could keep up; its measurements of text, boxes and styles are unaffected.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: focus starts on Play, keyboard path, names of controls, touch targets, reduced motion. The objective and spoken lines are real text in the kit; canvas labels repeat what the objective says. Not performed: screen reader, 200% zoom, forced colours |
| Layout | Checked in screenshots at 1280x720, 960x540, 800x450, 640x360, 390x844, 320x568 and 844x390 |
| Writing | Checked in source |
| Typography | Checked in source and screenshots |
| Colors | Label contrast computed as above |
| UI | Checked on the title, play, closing and end states |

Findings fixed: label background raised from 0.72 to 0.82 for contrast on bright water; phone second line raised from 11px to 12px; turning on the spot now brings the camera round; the ferry waits for people about to step aboard; closing counters stay current; daylight toward the sun no longer washes out the ferry.

Findings left, all in protected files the brief forbids editing:

- `index.html:6`: the page has no favicon, description, `og:title` or `og:image`, and its static title is "Game" (the kit sets "Night Ferry" when it starts). The probe's `share` check fails for this.
- `index.html:5`: the viewport setting stops the reader zooming.
- `src/platform/shell.css`: the menu panel has both a border and a shadow. The probe's `chrome` check fails for this.

Not performed: frame rate on a real graphics card (a frame is about 130 draw calls and 510,000 triangles), a physical phone, a physical controller, and listening to the sound (only its level was measured).
