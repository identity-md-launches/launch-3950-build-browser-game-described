# Night Ferry: design as implemented

This describes the game in `src/game` as built (stage 3 of 3, the finished game), so that later work can extend it without breaking its look. The last section records what was checked and what was not.

## Overview

Night Ferry is a calm 3D evening for one player, six to seven minutes long. The picture carries the mood: a wooden ferry, a harbour village, paper lanterns, and long reflections on the water. Text is short and stays at the edges. Warm light means "someone is here, or something can be done"; everything else is sea, sky and hill.

The title, pause, settings, controls and end screens belong to the platform kit (`src/platform/shell.css`, protected). The game gives the kit its words (title "Night Ferry", tagline "One evening on a harbour of paper lanterns", a five-sentence briefing) and three theme colours, in `gameDefinition` in `src/game/index.ts`. It draws one thing over the view itself: the labels, the aims and the plates in `src/game/overlay.ts`.

There are no items: `src/game/items.json` is empty and nothing in the game asks for one.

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
| Rings the bell | People wave, the neighbours strolling ashore too, fish glimmer, a night boat answers, and at dusk the keeper wakes |

### Aims

Five each evening, in `src/game/aims.ts`: carry 5 people, oranges to the quay, wake the keeper, watch the fireworks for 20 seconds, and one that takes turns (float 4 wishes, or drift among the fish). Missing one costs nothing. `kit.store` keeps one number, `evenings`, which decides the turn and drops the lessons after two evenings.

### Answers to the hand

Every action answers on the frame it is pressed. The bell swings, rings a circle on the water and brightens the ferry's lantern. A wish slides off with sparks and a ripple; with none aboard, a hand trails in the water. Light sends a flame to a lantern in reach, or flares the ferry's own. A bump gives a knock, a roll, a ripple and spray, and floating lanterns and wishes slide aside and come back. Above a brisk speed the bow throws spray, with its own sound. When a passenger speaks, a short sung note goes with the line, at a pitch of their own.

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Accent: kit bar, edge of a label that matters now, its second line, arrows, key cap | `#ffb45c` | `theme.accent`, `LAMP` in `overlay.ts` |
| Text over the view | `#fff3dc` | `theme.ink`, `PAPER` in `overlay.ts` |
| Kit surface | `#1a1626` | `theme.surface` |
| Label background | `rgba(20, 18, 30, 0.82)` | `INK` in `overlay.ts` |
| Plate behind the kit's read-outs | `rgba(20, 18, 30, 0.62)` | `PLATE` in `overlay.ts` |
| Text on a key cap | `#1c1420` | `overlay.ts` |

Computed contrast on a label, for the lightest and darkest view that can lie behind it: text 9.8:1 over white and 17.3:1 over black; accent text 6.1:1 and 10.8:1; key cap 10.2:1.

The kit writes its objective, counters and evening bar straight on the view. On the pale afternoon sky that measured 1.4:1, so the game lays a plate behind each. The first two views were measured on the build just before the last one, which only trimmed a margin at 390x844 and 844x390. The lowest contrast of `#fff3dc` against the picture behind each read-out, at six places in the afternoon at Low quality (the median pixel, and in brackets the lightest 5%):

| View | Objective | Counters | Evening bar |
| --- | --- | --- | --- |
| 1280x720, without the plate | 1.4 (0.9) | 4.5 (3.5) | 4.4 (2.4) |
| 1280x720, with it | 6.2 (4.9) | 10.9 (9.9) | 10.9 (8.2) |
| 390x844, with it | 6.8 (6.4) | 12 (10) | 11.8 (9.3) |
| 844x390, with it | 6.2 (4.9) | 6.5 (6.2) | 10.9 (7.4) |

The kit draws the small names of the counters and the bar at 85% strength, which these figures leave out.

Cool light has one meaning, the lanternfish: `0x3fe8d0` on the fish and `0x35d8c4` on the water, in `shoals.ts`. Only the pale flank and fins of a fish shine; its back is dark. A wish's candle and its pool of light keep to the lantern colours (`0xffb050`, `0xff9a44`, in `wishes.ts`). Lilies are the only pink on the water. Fireworks may be any colour, and lay that colour on the waves for as long as they burn.

The evening's palette is one table, `HOURS` in `src/game/sky.ts`: six times of day, each with zenith, horizon, sun glow, haze, water, light colour, light strength and ambient. Sky, fog, water, sun, moon, smoke, mist and reflections all read it. Change the time of day there and nowhere else. `src/game/weather.ts` lays rain, rainbow and haze over it, each a function of the same time.

Materials are made once in `src/game/surfaces.ts` (`wood`, `plaster`, `roof`, `stone`, `rock`, `leaf`, `cloth`, `ground`, `brass`, `pane`, `paper`). Their pictures are pale and are tinted by each part's own colour. `bumpScale` is a depth in world units: keep it at a few hundredths. `rock` is `stone` without masonry joints, for boulders. `breathe(time)` moves the wind through everything made of `leaf`. The far trees turn with the season in `SEASONS` in `land.ts`.

## Typography

- Kit screens: Rubik, carried in the protected `shell.css`.
- Labels over the view: `ui-sans-serif, system-ui, ...` (`FONT` in `overlay.ts`), matching the kit's play display. Name 600 at 15px (14px on a phone), second line 500 at 13px (12px on a phone). The aims list uses the same two small sizes, its heading at 600.
- Sentence case everywhere the game writes. The kit sets its objective line and touch buttons in capitals.
- Game strings are plain ASCII, as the publisher requires, so apostrophes and quotes are straight.

## Layout

`overlay.ts` places every label from `kit.hud.layout().free`, read each frame, less 18px (10px on a phone). Order of claim: the aims (top left, under the objective), the prompt (low, centred), then labels that matter now, then the rest by distance. A label that would touch another moves down; if there is no room it is not drawn. A label that matters now but is out of sight waits at the side to turn toward, with an arrow. Below 90 by 40 of free room nothing is drawn.

The aims list shows all five rows. When the free room is too low for five rows and 108px to spare, it folds to one line: the count met and the first aim still open. The names of the actions are kept short (`Ring bell`, `Wish`, `Light`) so that the kit's touch buttons stay clear of its line of speech on an upright phone.

`plates` in `overlay.ts` follows the kit's read-outs from the same layout. The kit's accent bar is the left edge of the objective's plate. On an upright phone the evening bar and the counters stand close together, so they share one plate.

The camera (`src/game/view.ts`) widens its lens on narrow views (52, 60 or 68 degrees) and stands further back on an upright phone. On a wide view the title frames the jetty to the right of the menu; on an upright one it is centred.

## Elevation and depth

Labels are flat: no shadow, and a 1.5px accent edge only when they matter now. Depth in the world comes from one shadow-casting light (sun, then moon), a dark patch under everything that stands on the ground or sits on the water, haze, mist banks, chimney smoke, reflections, and bloom above brightness 1.

| Quality | Bloom and reflections | Edge smoothing | Shadows | Planting, neighbours, smoke, sparks |
| --- | --- | --- | --- | --- |
| Low | Off | None | Kept, with the dark patches | Fewest |
| Medium | On | 2 samples | Kept | Full woods and houses, two thirds of the grass |
| High | On | 4 samples | Kept | Full, rounder near trees, most sparks |

Reduced motion keeps the world alive but takes the flash out of fireworks (light 40 in place of 210) and steadies the camera.

Layer 1 holds small things that the water need not mirror (smoke, mist, grass and other small dressing). The reflection's camera sees layer 0 only. Do not count on a layer 1 object for a shadow.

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
| `Sparks` | `sparks.ts` | Every flame and firework, drawn as a streak along its path. Five shells: round with a second colour, ring, palm, willow, crackle |
| `makeTown` | `town.ts` | Carp streamers and bunting at the market, houses on the hill, neighbours who stroll, wave at the bell and stop to cheer the fireworks |
| `makeVapour` | `vapour.ts` | Chimney smoke and mist banks, one instanced mesh |
| `plant` | `land.ts` | Trees in ten slices round the harbour, so that those behind the camera are skipped, and in three bands of detail by distance. Only the near ones cast shadows |
| `makeSound` | `sound.ts` | All sound, made in code and sent to `kit.audio.out` |
| Lines of speech | `words.ts`, `say` in `index.ts` | One or two short sentences, queued |

### Sound

Beds run all evening and cross over with place and time; each event has its own sound.

| Bed | When |
| --- | --- |
| Water and engine | Always, following the ferry's speed |
| Four-phrase tune over four chords | Always; as a music box at night, low during the fireworks |
| Gulls, evening cicadas, night insects | Afternoon, dusk, night |
| Rain | The shower |
| Market murmur, shrine chimes, surf | Near the quay, the shrine, the lighthouse rock |

Events with a sound: bell, night boat's horn, lantern, step aboard, tie up, cast off, someone carried, wish, fish dance, splash, bump, flare, chime, aim met, rocket, burst, crowd, passenger's voice, bow spray, last lantern. A limiter keeps three bursts at once under full scale.

## Do and do not

- Do light things to say something. A warm colour with no meaning weakens the rest.
- Do add a new place in `places.ts` first; land, water and ferry follow.
- Do not add a timer on the player, a loss or a warning tone. Every event also resolves by itself.
- Do not draw at a fixed screen position, or write a second palette beside `HOURS`.

## Install, preview, rebuild

`npm ci`, then `npm run dev` to preview while editing. `npm run build` runs the publisher's source check and writes `dist/`; `npx vite preview` serves that export. `dist/` uses relative addresses, so it works from any folder of a static host.

## Checks on the final source

Run on Linux with Chromium's headless shell and a software renderer (no graphics card). The scripted runs replaced the page's frame clock to go faster than real time and drew only the frames that were looked at. Every row is from the final build unless it says otherwise.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Passed, no errors |
| `npm run build` | Passed: source check clean over 27 files, then the production build (888 kB of script, 255 kB gzipped) |
| Full evening, keyboard, 1280x720 | Ended at 377 s, 5 of 5 aims, 16 carried, 12 wishes afloat, score 4660 |
| Full evening, emulated controller, 1280x720 | Ended at 378 s, 5 of 5 aims, 14 carried, 9 wishes afloat, score 4320 |
| Full evening, emulated touch, 390x844 | Ended at 376 s, 5 of 5 aims, 11 carried, 10 wishes afloat, score 4070 |
| Progress in those three | Never fell; no script errors |
| Touch: turn the phone to 844x390 in play | The run went on |
| Pause; quit to title; Enter; Play again | The clock stopped; each new evening began fresh |
| A player who does nothing | Ended at 414 s, score 0 |
| Quality changed in play | Low 208,319 triangles in 105 draw calls; Medium 401,895 in 250; High 398,459 in 246 (one view) |
| Following the on-screen label to the lanternfish | They danced, and one lit a lantern |
| Network | No request outside the page's own files |
| Kit read-outs against each other, 390x844 and 844x390 | Measured: none overlap, all inside the view |
| Screenshots looked at, final build | Title, play and end screen at 390x844; play and the pause screen at 844x390; fireworks at 1280x720 |
| Screenshots looked at, up to three small builds earlier | Title, start, sailing, market, dusk and night at 1280x720; title and play at 320x568 and 640x360. After the last few of them only the plates behind the read-outs changed |
| Design probe, 390 and 1440 | 14 of 16. The two failures are in protected files, listed below |
| Sound, rendered offline; `sound.ts` has not changed since | Beds 0.040 to 0.095 RMS; the loudest 50 ms of each effect 0.05 to 0.23, the splash 0.02; bursts over the bed peaked at 0.87 |

Cost of a frame. The software renderer cannot say what a graphics card will do, so 30 frames a second on a laptop is **not verified**. Beside the stage 2 build on the same renderer at 1280x720, a build of this stage from just before the plates took 1,630 ms a frame against 1,280 at High and 1,099 against 714 at Low, for more planting, houses, smoke and foam. A step of the game itself took 0.4 ms. If a laptop struggles, lower the counts in `land.ts` and `vapour.ts` first.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: focus starts on Play and on Resume and is visible, Enter starts, control names and sizes (probe), aims told by shape as well as colour, less flash with reduced motion. Not performed: screen reader, browser zoom at 200%, forced colours. The aims are drawn on a canvas, so a screen reader cannot read them; the objective and spoken lines are real text |
| Layout | Checked in screenshots at 1280x720, 390x844, 844x390, 320x568 and 640x360 (the room that 200% zoom leaves of 1280x720). Probe: no sideways scroll at 320, 390 or 1440. Not applicable: right-to-left, the game is in English only |
| Writing | Checked: briefing, objectives, prompts and new lines, in source and in screenshots |
| Typography | Checked in source, in screenshots and by the probe. No size was added |
| Colors | Checked: contrast behind the kit's read-outs measured on the picture (section Colors); label pairs computed at stage 1 and unchanged |
| UI | Checked on the title, play, pause and end states |

Findings fixed in this stage:

- Medium, `src/game/overlay.ts` (`plates`): the objective and, on a sideways phone, the counters were pale text on a pale sky, at 1.4:1 and 1.5:1. Each now has a plate; the lowest median is 6.2:1.
- Low, `src/game/overlay.ts` (`plates`): on a sideways phone the evening bar's plate touched the line of speech. Its margin is smaller there.
- Low, `src/game/people.ts` (`remark`): a passenger could say the same line twice running.

Findings left, all in protected files the brief forbids editing:

- `index.html:6`: the page has no favicon, description, `og:title` or `og:image`, and its static title is "Game" (the kit sets "Night Ferry" when it starts). The probe's `share` check fails for this.
- `index.html:5`: the viewport setting stops the reader zooming.
- `src/platform/shell.css`: the menu panel has both a border and a shadow. The probe's `chrome` check fails for this.

Not performed: frame rate on a real graphics card, a physical phone or controller, and listening to the sound.
