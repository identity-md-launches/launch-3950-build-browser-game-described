# Night Ferry: design as implemented

This describes the game in `src/game` as built (stage 2 of 3), so later stages can extend it without breaking its look. The last section records what was checked and what was not.

## Overview

Night Ferry is a calm 3D evening for one player, six to seven minutes long. The picture carries the mood: a wooden ferry, a harbour village, paper lanterns, and long reflections on the water. Text is short and stays at the edges. Warm light means "someone is here, or something can be done"; everything else is sea, sky and hill.

The title, pause, settings, controls and end screens belong to the platform kit (`src/platform/shell.css`, protected). The game gives the kit its words and three theme colours (`gameDefinition` in `src/game/index.ts`) and draws one thing over the view itself, the labels in `src/game/overlay.ts`.

## The evening

`DAY` in `src/game/index.ts` is 390 seconds. The run ends between 359 and 414 seconds whatever the player does: the last lantern can be lit from 351 seconds, the harbour master lights it at 406, and a closing shot of 8 seconds follows. The clock on screen runs from 4:30 pm to about 10 pm.

The brief asks for a morning that teaches and the description for an evening that starts in late afternoon. Both hold: the day opens at half past four, which is a night pilot's morning, and the harbour master says so.

| Clock | Part of `DAY` | What changes |
| --- | --- | --- |
| 4:30 pm | 0 to 0.2 | Haze lifts. Prompts teach casting off, steering, the bell, tying up and wishes, each only when it would work |
| 5:35 pm | 0.2 to 0.36 | A sun shower: rain, rings on the water, umbrellas ashore, more cloud, softer sun |
| 6:00 pm | 0.26 to 0.47 | A rainbow opposite the sun, over the market |
| 6:40 pm | 0.4 to 0.55 | Sunset. The keeper can be woken from 0.42. Gulls go in, the night boats row out, the lanternfish rise |
| 8:35 pm | 0.74 to 0.87 | Fireworks |
| 9:25 pm | 0.9 to 1 | A thin mist, the last lantern, sky lanterns, the summary |

### What feeds what

| The player | gets or causes |
| --- | --- |
| Carries someone | They leave a folded wish, and hang a lantern on the string where they land |
| Brings the oranges to Market Quay | Three wishes, and up to two lanterns lit on its string |
| Floats a wish | Lilies open round it for the rest of the evening. Within 46 units of a landing, someone comes down to ride the ferry (if anyone is free, until the fireworks) |
| Drifts among the lanternfish | They leap, and one lights the nearest dark lantern. They gather under lit floating lanterns and wishes |
| Lights the last lantern on a string | That landing folds one more wish |
| Rings the bell | People wave, fish glimmer, a night boat answers, and at dusk the keeper wakes |

### Aims

Five each evening, in `src/game/aims.ts`: carry 5 people, oranges to the quay, wake the keeper, watch the fireworks for 20 seconds, and one that takes turns (float 4 wishes, or drift among the fish). Missing one costs nothing. `kit.store` keeps one number, `evenings`, which decides the turn and drops the lessons after two evenings.

### Answers to the hand

Every action answers on the frame it is pressed. The bell swings, rings a circle on the water and brightens the ferry's lantern. A wish slides off with sparks and a ripple; with none aboard, a hand trails in the water. Light sends a flame to a lantern in reach, or flares the ferry's own. A bump gives a knock, a roll, a ripple and spray, and floating lanterns and wishes slide aside and come back.

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Accent: kit bar, edge of a label that matters now, its second line, arrows, key cap | `#ffb45c` | `theme.accent`, `LAMP` in `overlay.ts` |
| Text over the view | `#fff3dc` | `theme.ink`, `PAPER` in `overlay.ts` |
| Kit surface | `#1a1626` | `theme.surface` |
| Label background | `rgba(20, 18, 30, 0.82)` | `INK` in `overlay.ts` |
| Text on a key cap | `#1c1420` | `overlay.ts` |

Computed contrast on a label, for the lightest and darkest view that can lie behind it: text 9.8:1 over white and 17.3:1 over black; accent text 6.1:1 and 10.8:1; key cap 10.2:1.

Cool light has one meaning, the lanternfish: `0x3fe8d0` on the fish and `0x35d8c4` on the water, in `shoals.ts`. A wish's candle and its pool of light keep to the lantern colours (`0xffb050`, `0xff9a44`, in `wishes.ts`). Lilies are the only pink.

The evening's palette is one table, `HOURS` in `src/game/sky.ts`: six times of day, each with zenith, horizon, sun glow, haze, water, light colour, light strength and ambient. Sky, fog, water, sun, moon and reflections all read it. Change the time of day there and nowhere else. `src/game/weather.ts` lays rain, rainbow and haze over it, each a function of the same time.

Materials are made once in `src/game/surfaces.ts` (`wood`, `plaster`, `roof`, `stone`, `leaf`, `cloth`, `ground`, `brass`, `pane`, `paper`). Their pictures are pale and are tinted by each part's own colour. `bumpScale` is a depth in world units: keep it at a few hundredths.

## Typography

- Kit screens: Rubik, carried in the protected `shell.css`.
- Labels over the view: `ui-sans-serif, system-ui, ...` (`FONT` in `overlay.ts`), matching the kit's play display. Name 600 at 15px (14px on a phone), second line 500 at 13px (12px on a phone). The aims list uses the same two small sizes, its heading at 600.
- Sentence case everywhere the game writes. The kit sets its objective line and touch buttons in capitals.
- Game strings are plain ASCII, as the publisher requires, so apostrophes and quotes are straight.

## Layout

`overlay.ts` places every label from `kit.hud.layout().free`, read each frame, less 18px (10px on a phone). Order of claim: the aims (top left, under the objective), the prompt (low, centred), then labels that matter now, then the rest by distance. A label that would touch another moves down; if there is no room it is not drawn. A label that matters now but is out of sight waits at the side to turn toward, with an arrow. Below 90 by 40 of free room nothing is drawn.

The aims list shows all five rows. When the free room is too low for five rows and 108px to spare, it folds to one line: the count met and the first aim still open. The names of the actions are kept short (`Ring bell`, `Wish`, `Light`) so that the kit's touch buttons stay clear of its line of speech on an upright phone.

The camera (`src/game/view.ts`) widens its lens on narrow views (52, 60 or 68 degrees) and stands further back on an upright phone. On a wide view the title frames the jetty to the right of the menu; on an upright one it is centred.

## Elevation and depth

Labels are flat: no shadow, and a 1.5px accent edge only when they matter now. Depth in the world comes from one shadow-casting light (sun, then moon), haze, reflections and bloom above brightness 1. Bloom and reflections are off at Low quality.

## Shapes

Labels are pills with a radius of up to 14px; the key cap has 6px. In the world: round-bellied paper on strings, square lanterns on rafts, hipped roofs, planks.

## Components

| Part | Source | Use |
| --- | --- | --- |
| Label and prompt | `overlay.ts`, `Mark` | Names a place, with one short second line. `now: true` for what matters |
| Aims list | `drawAims` in `overlay.ts` | A ring that fills with progress, then a tick. Shape as well as colour says it is met |
| Key cap | `KEYS` in `overlay.ts` | W, F, G, E, or the controller's name for it. None on touch, where the button is on screen |
| `Joiner` | `joiner.ts` | Joins many coloured parts into one mesh. Use it for anything built |
| `heightAt`, `JETTIES`, `swell`, `pushClear` | `places.ts` | The one source for land, places, waves and collisions |
| `Lanterns.light` | `lanterns.ts` | The only way a lantern is lit |
| `kindle` | `index.ts` | How the player's own lanterns are lit, so that the count and a full string are noticed |
| `Ferry.clearOf` | `ferry.ts` | Moves anything afloat out of the hull's way |
| `Sparks.add` | `sparks.ts` | Every flame and firework |
| Lines of speech | `words.ts`, `say` in `index.ts` | One or two short sentences, queued |

## Do and do not

- Do light things to say something. A warm colour with no meaning weakens the rest.
- Do add a new place in `places.ts` first; land, water and ferry follow.
- Do not add a timer on the player, a loss or a warning tone. Every event also resolves by itself.
- Do not draw at a fixed screen position, or write a second palette beside `HOURS`.

## Install, preview, rebuild

`npm ci`, then `npm run dev` to preview while editing. `npm run build` runs the publisher's source check and writes `dist/`; `npx vite preview` serves that export. `dist/` uses relative addresses, so it works from any folder of a static host.

## Checks on the final source

Run on Linux with Chromium's headless shell and a software renderer (no graphics card). The scripted runs replaced the page's frame clock to go faster than real time and drew only the frames that were looked at.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Passed, no errors |
| `npm run build` | Passed: source check clean over 25 files, then the production build |
| A scripted player, full evening on `dist/` | Ended at 379 s with `won` and 5 of 5 aims: 12 carried, 19 wishes floated, 57 lilies, 21 lanterns lit, oranges delivered, keeper woken, 35 s of fireworks. Progress never fell |
| A player who does nothing | Ended at 414 s with `won`, 0 of 5 aims, score 0. Progress never fell |
| Drifting among the lanternfish | They leapt, and one lit the nearest dark lantern |
| Wishes near each landing | Someone came down at all four |
| A second evening from Play again | Fresh state; the aim became "Drift among the fish" |
| Keyboard | Bell, wish, light, sailing, looking, pause, quit to title and a new run |
| Emulated touch, 390x844 and 844x390 | All three buttons and the stick |
| Sound, 35 s in real time | Level (RMS) peaked at 0.12. Run on an earlier build of this stage |
| Script and network errors | None. One three.js notice about the kit's shadow type |
| Design probe, 390 and 1440 wide screenshots | 14 of 16. The two failures are in protected files, listed below. Run on the build before the last small wording and label changes |

A fault left from stage 1 was found and fixed. Relief shading could give a value that is not a number on a triangle seen edge on, and the glow pass spread it until the whole view was black. In a scan of single frames through an evening the old build gave one black frame in 36; the fixed build gave none in four scans (35, 32, 24 and 23 frames). The guard is at the top of `src/game/surfaces.ts`, with a second one where `src/game/water.ts` reads the reflection.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: focus starts on Play, keyboard path, names of controls, aims told by shape as well as colour. Not performed: screen reader, 200% zoom, forced colours. The aims list is drawn on a canvas, so a screen reader cannot read it; the objective and spoken lines are real text |
| Layout | Checked in screenshots at 960x540, 667x375, 844x390, 390x844 and 320x568 |
| Writing | Checked in source and in the log of every line shown in a full evening |
| Typography | Checked in source and screenshots |
| Colors | The aims list uses the label colours, whose contrast was computed at stage 1 (section Colors). Nothing new was measured |
| UI | Checked on the title, play, pause and end states |

Findings fixed:

- `src/game/index.ts` (`actions`): the long button names pushed the touch buttons over the line of speech on an upright phone. Shortened.
- `src/game/overlay.ts` (`drawAims`): a count could run into its label, and the short view hid four of the five aims. The width now allows for the longest count, and the list opens wherever it fits.
- `src/game/aims.ts` (`RULES`): the fireworks count had no unit. It now reads in seconds.
- `src/game/aims.ts` (`sumUp`): long values wrapped on the end screen. One short value a line.
- `src/game/life.ts`: wide rings on the water read as drawn lines. Their edges now fade.
- `src/game/shoals.ts`: waves cut hard edges into the pool of light under the fish. It now lies above the highest wave.

Findings left, all in protected files the brief forbids editing:

- `index.html:6`: the page has no favicon, description, `og:title` or `og:image`, and its static title is "Game" (the kit sets "Night Ferry" when it starts). The probe's `share` check fails for this.
- `index.html:5`: the viewport setting stops the reader zooming.
- `src/platform/shell.css`: the menu panel has both a border and a shadow. The probe's `chrome` check fails for this.

Not performed: frame rate on a real graphics card (a frame at Medium is about 200 draw calls and 550,000 triangles, reflection included), a physical phone or controller, a scripted controller run for this stage, and listening to the sound.
