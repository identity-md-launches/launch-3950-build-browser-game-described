// Night Ferry. One evening on a harbour: carry people between four jetties, bring
// the oranges to market, wake the lighthouse, watch the fireworks from the middle
// of the bay, and light the last lantern. Nothing here can be lost.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { crateOfOranges, makeFerry } from './ferry';
import { makeLand } from './land';
import { type Lantern, makeLanterns } from './lanterns';
import { makeLife } from './life';
import { clamp, ease, lerp } from './maths';
import { makeOverlay, type Mark } from './overlay';
import { makeFigure, makePeople } from './people';
import { DECK_Y, GROVE, JETTIES, LIGHT, QUAY, RAFT } from './places';
import { makeSky } from './sky';
import { makeSound } from './sound';
import { makeFireflies, makeFireworks, makeSparks } from './sparks';
import { makeSurfaces } from './surfaces';
import { makeView } from './view';
import { makeWater } from './water';

// The evening, in seconds. Sky, people and events are all told the time as a part of DAY.
const DAY = 330;
const KEEPER_FROM = 0.42;
const KEEPER_WAKES = 0.7;
const SHOW_FROM = 0.74;
const SHOW_TO = 0.87;
const LAST_FROM = 0.9;
/** If nobody has lit the last lantern by now, the harbour master does. */
const LAST_BY = 345;
const CLOSING = 7;

type Mode = 'title' | 'play' | 'closing' | 'ended';

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const surfaces = makeSurfaces(kit);
  const sky = makeSky(kit, scene);
  const water = makeWater(kit, scene, sky, surfaces);
  const land = makeLand(kit, scene, surfaces);
  const ferry = makeFerry(kit, scene, surfaces);
  const sparks = makeSparks(scene, surfaces.spot, kit.quality === 'low' ? 1600 : 4800);
  const lanterns = makeLanterns(scene, surfaces, sparks);
  const life = makeLife(scene, surfaces);
  const fireflies = makeFireflies(scene, surfaces.spot);
  const sound = makeSound(kit);
  const fireworks = makeFireworks(kit, scene, sparks, (what, size) => { if (what === 'rise') sound.rise(); else sound.burst(size); });
  const view = makeView(kit);
  const overlay = makeOverlay(kit);
  const { camera } = view;

  const keeper = makeFigure(surfaces, { name: 'Keeper', coat: 0x2c3e58, sash: 0xe8dcc0, hat: 'cap', aboard: [''] });
  keeper.group.position.copy(land.keeper);
  scene.add(keeper.group);
  const crate = crateOfOranges(surfaces);
  crate.position.set(GROVE.endX + GROVE.outX * 0.9 - GROVE.outZ * -0.75, DECK_Y, GROVE.endZ + GROVE.outZ * 0.9 + GROVE.outX * -0.75);
  scene.add(crate);

  // ---- the run ---------------------------------------------------------------
  let mode: Mode = 'title';
  let clock = 0;
  let endingFor = 0;
  let progress = 0;
  let carried = 0;
  let lit = 0;
  let bells = 0;
  let watched = 0;
  let oranges: 'grove' | 'aboard' | 'market' = 'grove';
  let keeperUp: 'asleep' | 'called' | 'himself' = 'asleep';
  let beam = 0;
  let keeperWave = 0;
  let bellRest = 0;
  let showSaid = false;
  let lastSaid = false;
  let duskSaid = false;
  let keeperSaid = false;
  let tideSaid = 0;
  let landed: typeof ferry.moored = null;
  /** When each lantern is lit by the people ashore, if the player has not come by. */
  let byThemselves: Array<{ l: Lantern; at: number }> = [];

  // Lines wait their turn, so nobody talks over anybody.
  let lines: string[] = [];
  let lineLeft = 0;
  const say = (text: string): void => { lines.push(text); if (lines.length > 3) lines.splice(1, 1); };
  const speak = (dt: number): void => {
    lineLeft -= dt;
    if (lineLeft > 0 || lines.length === 0) return;
    const line = lines.shift() ?? '';
    lineLeft = clamp(1.4 + line.length * 0.045, 2.6, 5);
    kit.hud.say(line, lineLeft + 0.6);
  };

  const people = makePeople(scene, surfaces, ferry, {
    say: (who, line) => say(`${who}: ${line}`),
    carried: () => { carried += 1; sound.carried(); },
    hung: (at) => {
      const l = lanterns.nextOn(at);
      if (l && mode === 'play') { lanterns.light(l); lit += 1; sound.light(lit); }
    },
    step: () => sound.step(),
  });

  const score = (): number => Math.floor(carried * 100 + lit * 50 + (oranges === 'market' ? 300 : 0) + (keeperUp === 'called' ? 200 : 0) + Math.min(400, Math.floor(watched) * 10));

  const showTitle = (): void => {
    mode = 'title';
    clock = DAY * 0.565;
    beam = 1;
    lanterns.setAll(true);
    people.reset();
    life.reset();
    fireworks.clear();
    sparks.clear();
    ferry.reset();
    crate.visible = true;
  };

  const lightLast = (from?: THREE.Vector3): void => {
    if (lanterns.last.lit) return;
    lanterns.light(lanterns.last, from);
    if (from) { lit += 1; sound.light(5); }
    mode = 'closing';
    endingFor = 0;
    kit.hud.objective('');
    lines = [];
    lineLeft = 0;
    say(from ? 'The last lantern is lit. Good night, harbour.' : 'The harbour master lights the last lantern. Good night, all.');
    sound.finish();
    life.release();
  };

  const finish = (): void => {
    mode = 'ended';
    progress = 1;
    overlay.clear();
    const sailed = Math.round(ferry.sailed);
    kit.end({
      won: true,
      title: 'The last lantern is lit',
      reason: carried + lit === 0
        ? 'You let the evening go by at your mooring, and the harbour lit itself around you.'
        : `All ${lanterns.total} lanterns are burning, and the bay is quiet. The ferry can rest until tomorrow.`,
      results: [
        { label: 'Passengers carried', value: String(carried) },
        { label: 'Lanterns you lit', value: `${lit} of ${lanterns.total}` },
        { label: 'Crate of oranges', value: oranges === 'market' ? 'At the market' : oranges === 'aboard' ? 'Shared on deck' : 'Kept at the grove' },
        { label: 'Lighthouse keeper', value: keeperUp === 'called' ? 'Woken by your bell' : 'Woke by himself' },
        { label: 'Fireworks watched', value: watched < 1 ? 'From afar' : `${Math.floor(watched)} seconds` },
        { label: 'Distance sailed', value: `${sailed} m` },
      ],
    });
  };

  const ringBell = (day: number): void => {
    if (bellRest > 0) return;
    bellRest = 0.45;
    bells += 1;
    ferry.ring();
    sound.bell();
    people.hail();
    life.startle();
    life.ripple(ferry.x, ferry.z, 11, 0.55);
    if (Math.hypot(ferry.x - LIGHT.endX, ferry.z - LIGHT.endZ) > 52) return;
    keeperWave = 4;
    if (keeperUp !== 'asleep') return;
    if (day >= KEEPER_FROM) {
      keeperUp = 'called';
      sound.horn();
      lines = [];
      say('Keeper: I am up, I am up! Thank you, ferry. There, she is burning.');
    } else say('Keeper: Good afternoon! Ring me again when the sun is down.');
  };

  const objective = (day: number): string => {
    if (day >= LAST_FROM) return 'Light the last lantern at Market Quay';
    if (day >= SHOW_FROM && day < SHOW_TO) return watching() ? 'Watch the fireworks' : 'Stop in the middle of the bay';
    if (keeperUp === 'asleep' && day >= KEEPER_FROM) return 'Ring the bell by the lighthouse';
    const rider = people.first;
    if (rider) return `Take ${rider.name} to ${rider.to.title}`;
    if (oranges === 'aboard') return 'Bring the oranges to Market Quay';
    const call = JETTIES.find((j) => people.waitingAt(j) > 0);
    if (call) return `Someone is waving at ${call.title}`;
    return day > 0.45 ? 'Light the floating lanterns' : 'Drift a while';
  };

  const watching = (): boolean => Math.hypot(ferry.x, ferry.z) < 36 && Math.abs(ferry.speed) < 2.4;

  const marks: Mark[] = JETTIES.map((j) => ({ id: j.id, x: j.endX + j.outX * 2, y: 6.6, z: j.endZ + j.outZ * 2, text: j.title, note: '', now: false }));
  marks.push({ id: 'middle', x: 0, y: 1.5, z: 0, text: 'Middle of the bay', note: 'Fireworks soon', now: true });
  const showMarks = (day: number): Mark[] => {
    const wantOnly = day >= LAST_FROM ? 'quay' : day >= SHOW_FROM && day < SHOW_TO ? 'middle' : '';
    const out: Mark[] = [];
    JETTIES.forEach((j, i) => {
      const m = marks[i];
      if (ferry.near === j) return;
      const off = people.boundFor(j);
      const on = people.waitingAt(j);
      m.now = off > 0;
      m.note = off > 0 ? (off === 1 ? '1 getting off' : `${off} getting off`) : on > 0 ? `${on} waving` : '';
      if (j === QUAY && oranges === 'aboard') { m.now = true; m.note = off > 0 ? m.note : 'Oranges for here'; }
      if (j === GROVE && oranges === 'grove' && off === 0) m.note = on > 0 ? `${on} waving, 1 crate` : '1 crate to carry';
      if (people.aboard === 0 && on > 0) m.now = true;
      if (j === LIGHT && keeperUp === 'asleep' && day >= KEEPER_FROM) { m.now = true; m.note = 'Ring the bell here'; }
      if (wantOnly) m.now = wantOnly === j.id;
      if (wantOnly === 'quay' && j === QUAY) m.note = 'The last lantern';
      out.push(m);
    });
    if (wantOnly === 'middle' && !watching()) { marks[4].note = 'The best view'; out.push(marks[4]); }
    return out;
  };

  // ---- one step of the harbour, shared by play, the title and the end ---------------
  const focus = new THREE.Vector3();
  const show = new THREE.Vector3(RAFT.x, 0, RAFT.z);
  const step = (dt: number, day: number): void => {
    focus.set(ferry.x, 0, ferry.z);
    if (mode === 'title') focus.set(QUAY.endX, 0, QUAY.endZ);
    sky.update(dt, day, focus, camera.position);
    water.update(dt);
    const time = water.time;
    const { night } = sky;
    ferry.setLamp(0.12 + night * 0.88);
    lanterns.update(dt, time, night);
    people.update(dt, time, night, mode === 'play' && day < 0.84);
    beam += ((keeperUp !== 'asleep' || mode === 'title' ? 1 : 0) - beam) * ease(0.8, dt);
    land.update(dt, time, night, beam);
    life.update(dt, time, night);
    fireflies(time, night);
    sparks.update(dt, kit.hud.canvas.height);
    keeperWave = Math.max(0, keeperWave - dt);
    keeper.group.rotation.y = Math.atan2(ferry.x - land.keeper.x, ferry.z - land.keeper.z);
    keeper.pose(time, keeperWave > 0 ? 1 : 0, 0, night);
    if (kit.audio.ctx.state === 'running') sound.update(dt, { speed: Math.abs(ferry.speed), night, quiet: mode === 'play' && day > SHOW_FROM && day < SHOW_TO });
  };

  const readOuts = (day: number): void => {
    kit.hud.meter('evening', 'Evening', day);
    kit.hud.counter('aboard', 'Aboard', `${people.aboard}/4`);
    kit.hud.counter('lanterns', 'Lanterns', `${lanterns.lit}/${lanterns.total}`);
  };

  const play = (dt: number, input: InputState): void => {
    clock += dt;
    const day = clamp(clock / DAY, 0, 1);
    const { move, look } = input;
    const at = ferry.moored;
    ferry.update(dt, move.x, move.y, water.time, at !== null && (people.busy || people.boundFor(at) > 0 || (people.waitingAt(at) > 0 && people.aboard < 4)));
    bellRest = Math.max(0, bellRest - dt);
    if (input.pressed('primary')) ringBell(day);

    // Arriving and leaving.
    if (ferry.moored !== landed) {
      if (ferry.moored) sound.arrive(); else sound.castOff();
      landed = ferry.moored;
    }
    if (landed === GROVE && oranges === 'grove' && !people.busy) {
      oranges = 'aboard';
      crate.visible = false;
      ferry.setCrate(true);
      sound.step();
      say('A crate of oranges comes aboard, bound for Market Quay.');
    } else if (landed === QUAY && oranges === 'aboard' && !people.busy) {
      oranges = 'market';
      ferry.setCrate(false);
      sound.carried();
      say('The oranges are ashore. The whole quay smells of them.');
      for (let i = 0; i < 2; i += 1) {
        const l = lanterns.nextOn(QUAY);
        if (l) { lanterns.light(l, ferry.lantern); lit += 1; }
      }
      sound.light(3);
    }

    // Lighting a lantern: near enough, and the flame flies over.
    let prompt = '';
    const lastNear = day >= LAST_FROM && !lanterns.last.lit && Math.hypot(ferry.x - lanterns.last.x, ferry.z - lanterns.last.z) < 17;
    const close = lastNear ? lanterns.last : lanterns.within(ferry.x, ferry.z, 15);
    if (close) prompt = lastNear ? 'Light the last lantern' : 'Light the lantern';
    if (close && input.pressed('use')) {
      if (lastNear) lightLast(ferry.lantern);
      else { lanterns.light(close, ferry.lantern); lit += 1; sound.light(lit); life.ripple(close.x, close.z, 4, 0.5); }
    }

    // As it grows dark, people ashore light what is left.
    for (const b of byThemselves) if (day >= b.at && !b.l.lit) lanterns.light(b.l);

    if (!duskSaid && day > 0.34) { duskSaid = true; say('The sun is going. Pass close to a floating lantern to light it.'); }
    if (keeperUp === 'asleep' && !keeperSaid && day > KEEPER_FROM + 0.015) { keeperSaid = true; say('The lighthouse is still dark. The keeper must be dozing: ring your bell near the rock.'); }
    if (keeperUp === 'asleep' && day >= KEEPER_WAKES) { keeperUp = 'himself'; sound.horn(); say('The keeper wakes and lights the lamp, yawning.'); }
    if (!showSaid && day > SHOW_FROM - 0.035) { showSaid = true; say('The fireworks are about to begin. The best view is from the middle of the bay.'); }
    if (!lastSaid && day >= LAST_FROM) { lastSaid = true; say('One lantern left: the big one at Market Quay. It has waited for you.'); }
    if (clock > 7 && clock - dt <= 7 && landed === QUAY) {
      say(input.device === 'touch' ? 'Drag the left side of the screen to cast off and steer. Drag the right side to look round.' : 'Push forward to cast off, and steer with left and right. Look round as you like.');
    }
    if (clock > 26 && clock - dt <= 26) say('Ease off near a jetty and the ferry ties itself up.');
    tideSaid = Math.max(0, tideSaid - dt);
    if (Math.hypot(ferry.x, ferry.z) > 121 && tideSaid <= 0) { tideSaid = 40; say('The tide leans on the bow and turns you toward home.'); }

    const showing = day >= SHOW_FROM && day < SHOW_TO;
    const partOfShow = (day - SHOW_FROM) / (SHOW_TO - SHOW_FROM);
    fireworks.update(dt, showing ? (partOfShow > 0.86 ? 1 : lerp(0.25, 0.75, partOfShow)) : 0);
    if (showing && watching()) watched += dt;

    speak(dt);
    step(dt, day);
    progress = Math.max(progress, Math.min(0.95, (clock / LAST_BY) * 0.95));

    const enjoying = showing && (watching() || ferry.moored !== null);
    view.follow(dt, focus, ferry.heading, Math.abs(ferry.speed) + Math.abs(ferry.turning) * 7, look.x, look.y, enjoying ? show : null);
    if (mode !== 'play') { overlay.clear(); return; }
    kit.hud.objective(objective(day));
    readOuts(day);
    overlay.draw(dt, camera, showMarks(day), prompt, input.device);
    if (clock >= LAST_BY) lightLast();
  };

  const lastAt = new THREE.Vector3(lanterns.last.x, lanterns.last.y, lanterns.last.z);

  // ---- drawing, with a soft glow on everything bright -------------------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  const composed = new THREE.Vector2();
  const render = (renderer: THREE.WebGLRenderer): void => {
    water.reflect(renderer, camera);
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 2 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.42, 0.62, 1.0));
      composer.addPass(new OutputPass());
      composed.copy(sized);
    }
    if (!composed.equals(sized)) { composed.copy(sized); composer.setPixelRatio(1); composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  showTitle();
  view.drift(0);

  return {
    scene,
    camera,
    render,
    start() {
      mode = 'play';
      clock = 0; endingFor = 0; progress = 0;
      carried = 0; lit = 0; bells = 0; watched = 0;
      oranges = 'grove'; keeperUp = 'asleep'; beam = 0; keeperWave = 0; bellRest = 0;
      showSaid = false; lastSaid = false; duskSaid = false; keeperSaid = false; tideSaid = 0;
      lines = []; lineLeft = 0;
      crate.visible = true;
      ferry.reset();
      landed = ferry.moored;
      lanterns.setAll(false);
      people.reset();
      life.reset();
      fireworks.clear();
      sparks.clear();
      overlay.clear();
      view.reset(ferry.heading);
      byThemselves = lanterns.all.filter((l) => l.kind !== 'last')
        .map((l) => ({ l, at: l.kind === 'string' ? lerp(0.56, 0.88, Math.random()) : lerp(0.79, 0.895, Math.random()) }));
    },
    update(dt, input) {
      if (mode === 'closing') {
        // The hands come off the helm; the evening finishes by itself.
        endingFor += dt;
        clock += dt;
        ferry.update(dt, 0, 0, water.time);
        speak(dt);
        step(dt, clamp(clock / DAY, 0, 1));
        fireworks.update(dt, 0);
        view.close(dt, lastAt);
        overlay.clear();
        readOuts(clamp(clock / DAY, 0, 1));
        progress = Math.max(progress, lerp(0.95, 1, clamp(endingFor / CLOSING, 0, 1)));
        if (endingFor >= CLOSING) finish();
        return;
      }
      play(dt, input);
    },
    idle(dt) {
      // Left for the title in the middle of an evening: put the title's own evening back.
      if (mode === 'play' || mode === 'closing') showTitle();
      ferry.update(dt, 0, 0, water.time);
      step(dt, mode === 'title' ? clock / DAY : 1);
      fireworks.update(dt, 0);
      if (mode === 'title') view.drift(dt); else view.close(dt, lastAt);
    },
    snapshot: () => ({
      score: score(),
      progress,
      health: 1,
      stats: {
        carried, aboard: people.aboard, lanternsYouLit: lit, lanternsBurning: lanterns.lit,
        oranges: oranges === 'market' ? 1 : 0, bellRings: bells, keeperCalled: keeperUp === 'called' ? 1 : 0,
        fireworksSeconds: Math.floor(watched), sailed: Math.round(ferry.sailed), speed: Math.round(ferry.speed * 10) / 10,
        moored: ferry.moored ? 1 : 0, evening: Math.round(clamp(clock / DAY, 0, 1) * 100) / 100,
      },
    }),
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Night Ferry',
  tagline: 'One evening on a harbour of paper lanterns',
  briefing: 'Pilot a small wooden ferry from late afternoon into night. Carry whoever waves, light the lanterns you pass, and stop when something is worth watching. The day ends when the last lantern is lit.',
  theme: { accent: '#ffb45c', ink: '#fff3dc', surface: '#1a1626' },
  actions: { primary: 'Ring bell', use: 'Light lantern' },
  setup,
};
