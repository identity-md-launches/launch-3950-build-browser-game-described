// Night Ferry. One evening on a harbour: carry people between four jetties, bring
// the oranges to market, wake the lighthouse, watch the fireworks from the middle
// of the bay, and light the last lantern. Nothing here can be lost.
//
// What feeds what: everyone carried leaves a folded wish, and the oranges earn three.
// A wish set afloat opens lilies, brings someone down to the nearest landing, and gives
// the lanternfish a light to gather under. Drift among the fish and they light the
// nearest dark lantern. A landing whose string is full folds the pilot another wish.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { type Aim, type Deeds, clockFace, makeAims, sumUp } from './aims';
import { makeNightBoats } from './boats';
import { crateOfOranges, makeFerry } from './ferry';
import { makeLand } from './land';
import { type Lantern, makeLanterns } from './lanterns';
import { type Hint, makeLessons } from './lessons';
import { makeLife } from './life';
import { clamp, ease, lerp } from './maths';
import { makeOverlay, type Mark } from './overlay';
import { makeFigure, makePeople } from './people';
import { DECK_Y, GROVE, JETTIES, type Jetty, LIGHT, QUAY, RAFT, SHRINE } from './places';
import { QUIET, SHOAL_REACH, makeShoals } from './shoals';
import { makeSky } from './sky';
import { makeSound } from './sound';
import { makeFireflies, makeFireworks, makeSparks } from './sparks';
import { makeSurfaces } from './surfaces';
import { makeTown } from './town';
import { makeVapour } from './vapour';
import { makeView } from './view';
import { makeWater } from './water';
import { hazeAt, makeRain, mistAt, rainAt, rainbowAt } from './weather';
import { makeWishes, type Spot } from './wishes';
import { FISH_LINES, SHOW_LINES, WISH_LINES } from './words';

// The evening, in seconds. Sky, people and events are all told the time as a part of DAY.
const DAY = 390;
const KEEPER_FROM = 0.42;
const KEEPER_WAKES = 0.7;
const SHOW_FROM = 0.74;
const SHOW_TO = 0.87;
const LAST_FROM = 0.9;
/** If nobody has lit the last lantern by now, the harbour master does. */
const LAST_BY = 406;
const CLOSING = 8;
/** Wishes on the benches when the evening begins, so there is one to try at once. */
const FOLDED = 2;
/** How far from a landing a wish is seen by someone ashore. */
const SEEN_FROM = 46;

type Mode = 'title' | 'play' | 'closing' | 'ended';

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const surfaces = makeSurfaces(kit);
  const sky = makeSky(kit, scene);
  const water = makeWater(kit, scene, sky, surfaces);
  const land = makeLand(kit, scene, surfaces);
  const ferry = makeFerry(kit, scene, surfaces);
  const sparks = makeSparks(scene, kit.quality === 'low' ? 1600 : 5200);
  const lanterns = makeLanterns(scene, surfaces, sparks);
  const life = makeLife(scene, surfaces);
  const wishes = makeWishes(scene, surfaces);
  const boats = makeNightBoats(scene, surfaces);
  const town = makeTown(kit, scene, surfaces);
  const vapour = makeVapour(kit, scene, surfaces, land.chimneys);
  const rain = makeRain(kit, scene, sky.horizon);
  const aims = makeAims();
  const lessons = makeLessons();
  const fireflies = makeFireflies(scene, surfaces.spot);
  const sound = makeSound(kit);
  const fireworks = makeFireworks(kit, scene, sparks, (what, size) => {
    if (what === 'rise') { sound.rise(); return; }
    sound.burst(size);
    // Those ashore and aboard look up, and now and then the whole quay is heard.
    town.cheer();
    if (Math.random() < 0.35) people.hail();
    if (cheerRest <= 0) { cheerRest = 5; sound.crowd(size); }
  });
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
  const newDeeds = (): Deeds => ({ carried: 0, oranges: 'grove', keeper: 'asleep', floated: 0, danced: 0, watched: 0, lit: 0 });
  let deeds = newDeeds();
  let bells = 0;
  let bumps = 0;
  let landings = 0;
  /** Wishes aboard, folded and ready to float. */
  let folded = 0;
  let wishRest = 0;
  let wishSide = 1;
  let bumpRest = 0;
  let cheerRest = 0;
  /** Until the bow throws up the next drops, and until someone aboard speaks of the fireworks. */
  let sprayRest = 0;
  let showTalk = 0;
  /** The ferry's own lantern, flaring: 1 when it is raised, then dying down. */
  let flare = 0;
  /** People on their way down to a landing because they saw a wish. */
  let callers: Array<{ at: Jetty; wait: number }> = [];
  const full = new Set<string>();
  /** Things worth saying once. */
  const told = new Set<string>();
  let beam = 0;
  let keeperWave = 0;
  let bellRest = 0;
  let tideSaid = 0;
  let landed: typeof ferry.moored = null;
  /** When each lantern is lit by the people ashore, if the player has not come by. */
  let byThemselves: Array<{ l: Lantern; at: number }> = [];

  // Lines wait their turn, so nobody talks over anybody.
  let lines: string[] = [];
  let lineLeft = 0;
  const say = (text: string): void => { lines.push(text); if (lines.length > 4) lines.splice(1, 1); };
  const once = (id: string, text: string): void => { if (!told.has(id)) { told.add(id); say(text); } };
  const speak = (dt: number): void => {
    lineLeft -= dt;
    if (lineLeft > 0 || lines.length === 0) return;
    const line = lines.shift() ?? '';
    lineLeft = clamp(1.4 + line.length * 0.045, 2.6, 5);
    kit.hud.say(line, lineLeft + 0.6);
    // Whoever is named at the start of a line is heard to say it.
    const colon = line.indexOf(': ');
    if (colon > 0 && colon < 16) sound.voice([...line.slice(0, colon)].reduce((n, _ch, i) => n + line.charCodeAt(i), 0));
  };

  /** Puts folded wishes on the benches, or takes one off. */
  const stow = (n: number): void => { folded = Math.max(0, folded + n); ferry.setWishes(folded); };

  // A few points of light thrown up from a place: thanks, a splash, a full string.
  const warm = new THREE.Color(0xffb860).multiplyScalar(2);
  const cool = new THREE.Color(0x58f0d8).multiplyScalar(1.6);
  const foam = new THREE.Color(0xcfe4e8).multiplyScalar(0.7);
  const drop = new THREE.Color(0xcfe4e8).multiplyScalar(0.22);
  const spray = (x: number, y: number, z: number, colour: THREE.Color, count: number, force: number): void => {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const f = force * (0.4 + Math.random() * 0.6);
      sparks.add(x, y, z, Math.cos(a) * f * 0.6, f, Math.sin(a) * f * 0.6, colour, 0.7 + Math.random() * 0.7, 0.24, 6, 0.8);
    }
  };

  /** A lantern lit by the player or by someone the player carried. When it fills a string, the landing gives thanks. */
  const kindle = (l: Lantern, from?: THREE.Vector3): void => {
    if (l.lit) return;
    lanterns.light(l, from);
    deeds.lit += 1;
    const j = l.jetty;
    if (!j || lanterns.nextOn(j) || full.has(j.id)) return;
    full.add(j.id);
    for (const o of lanterns.all) if (o.jetty === j) spray(o.x, o.y, o.z, warm, 14, 3.4);
    stow(1);
    say(`Every lantern on the string at ${j.title} is lit. They fold you a wish.`);
  };

  const people = makePeople(scene, surfaces, ferry, {
    say: (who, line) => say(`${who}: ${line}`),
    carried: (_at, who) => {
      deeds.carried += 1;
      sound.carried();
      stow(1);
      flare = Math.max(flare, 0.5);
      once('fold', `${who} leaves a folded wish on the bench.`);
    },
    hung: (at) => {
      const l = lanterns.nextOn(at);
      if (l && mode === 'play') { kindle(l); sound.light(deeds.lit); }
    },
    step: () => sound.step(),
  });

  const shoals = makeShoals(scene, surfaces, {
    danced: (at) => {
      deeds.danced += 1;
      sound.dance();
      people.hail();
      for (let i = 0; i < 3; i += 1) life.ripple(at.x + (Math.random() - 0.5) * 6, at.z + (Math.random() - 0.5) * 6, 3 + i, 0.45);
      spray(at.x, 0.4, at.z, cool, 26, 5);
      const dark = lanterns.darkNear(at.x, at.z);
      if (dark) {
        const { title } = dark.jetty ?? { title: '' };
        kindle(dark, new THREE.Vector3(at.x, 0.7, at.z));
        say(title ? `The lanternfish leap, and one carries a light all the way to ${title}.` : 'The lanternfish leap, and one carries a light to the nearest dark lantern.');
      } else say('The lanternfish leap all round you. There is nothing left for them to light.');
      people.remark(dark ? FISH_LINES : FISH_LINES.slice(1));
    },
    splash: (x, z) => {
      life.ripple(x, z, 1.8, 0.4);
      if (Math.hypot(x - ferry.x, z - ferry.z) < 16) sound.splash();
    },
  });

  const score = (): number => Math.floor(deeds.carried * 100 + deeds.lit * 50 + deeds.floated * 40 + deeds.danced * 120 + aims.met * 150
    + (deeds.oranges === 'market' ? 300 : 0) + (deeds.keeper === 'called' ? 200 : 0) + Math.min(400, Math.floor(deeds.watched) * 10));

  const showTitle = (): void => {
    mode = 'title';
    clock = DAY * 0.565;
    beam = 1;
    deeds = newDeeds();
    folded = 0;
    wishes.reset();
    for (const [x, z] of [[13, 79], [19, 83], [25, 80], [9, 84], [16, 88], [28, 88], [21, 76]]) wishes.place(x, z);
    shoals.reset();
    boats.reset();
    lanterns.setAll(true);
    people.reset();
    life.reset();
    fireworks.clear();
    sparks.clear();
    ferry.reset();
    ferry.setWishes(0);
    crate.visible = true;
  };

  const lightLast = (from?: THREE.Vector3): void => {
    if (lanterns.last.lit) return;
    lanterns.light(lanterns.last, from);
    if (from) { deeds.lit += 1; sound.light(5); }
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
    kit.store.set('evenings', evenings() + 1);
    kit.end({ won: true, title: 'The last lantern is lit', ...sumUp(deeds, aims, lanterns.total, wishes.flowers) });
  };

  /** Evenings spent here before this one. */
  const evenings = (): number => {
    const kept = kit.store.get('evenings');
    return typeof kept === 'number' && kept > 0 ? Math.floor(kept) : 0;
  };

  /** Sets a wish on the water beside the ferry, on the side with more room. */
  const hand = new THREE.Vector3();
  const floatWish = (): void => {
    if (wishRest > 0) return;
    wishRest = 0.55;
    if (folded === 0) {
      // Nothing to float: the pilot's hand trails in the water instead.
      ferry.toWorld(wishSide * 1.9, 0.2, 0, hand);
      life.ripple(hand.x, hand.z, 3, 0.6);
      spray(hand.x, 0.2, hand.z, cool, 6, 1.6);
      sound.splash();
      if (lines.length === 0) say('No wishes aboard. Everyone you carry leaves you one.');
      return;
    }
    const sideX = Math.cos(ferry.heading);
    const sideZ = -Math.sin(ferry.heading);
    wishSide = ferry.near ? (sideX * ferry.x + sideZ * ferry.z > 0 ? -1 : 1) : -wishSide;
    ferry.toWorld(wishSide * 1.95, 0.95, 0.2, hand);
    const ahead = ferry.speed * 0.35;
    wishes.launch(hand, sideX * wishSide * 2.5 + Math.sin(ferry.heading) * ahead, sideZ * wishSide * 2.5 + Math.cos(ferry.heading) * ahead);
    stow(-1);
    deeds.floated += 1;
    flare = Math.max(flare, 0.4);
    sound.wish();
    spray(hand.x, 1, hand.z, warm, 10, 1.8);
    life.ripple(hand.x + sideX * wishSide, hand.z + sideZ * wishSide, 4.5, 0.7);
    // Somebody ashore sees it, and comes down to the water.
    const seen = JETTIES.filter((j) => Math.hypot(j.endX - hand.x, j.endZ - hand.z) < SEEN_FROM).sort((a, b) => Math.hypot(a.endX - hand.x, a.endZ - hand.z) - Math.hypot(b.endX - hand.x, b.endZ - hand.z))[0];
    if (seen && clock / DAY < 0.8) callers.push({ at: seen, wait: 3 });
    if (deeds.floated % 2 === 1) people.remark(WISH_LINES);
  };

  const ringBell = (day: number): void => {
    if (bellRest > 0) return;
    bellRest = 0.45;
    bells += 1;
    ferry.ring();
    sound.bell();
    people.hail();
    town.hail();
    life.startle();
    life.ripple(ferry.x, ferry.z, 11, 0.55);
    flare = Math.max(flare, 0.45);
    shoals.startle(ferry.x, ferry.z);
    const heard = boats.answer(ferry.x, ferry.z);
    if (heard) {
      sound.ting();
      life.ripple(heard.x, heard.z, 6, 0.5);
      if (day > 0.5) once('boats', 'A small bell answers you from one of the night boats.');
    }
    if (Math.hypot(ferry.x - LIGHT.endX, ferry.z - LIGHT.endZ) > 52) return;
    keeperWave = 4;
    if (deeds.keeper !== 'asleep') return;
    if (day >= KEEPER_FROM) {
      deeds.keeper = 'called';
      sound.horn();
      lines = [];
      say('Keeper: I am up, I am up! Thank you, ferry. There, she is burning.');
    } else say('Keeper: Good afternoon! Ring me again when the sun is down.');
  };

  const objective = (day: number): string => {
    if (day >= LAST_FROM) return 'Light the last lantern at Market Quay';
    if (day >= SHOW_FROM && day < SHOW_TO) return watching() ? 'Watch the fireworks' : 'Stop in the middle of the bay';
    if (day < 0.06 && ferry.moored === QUAY && landings === 0) return people.busy || clock < 5.5 ? 'They are stepping aboard' : 'Cast off when you like';
    if (deeds.keeper === 'asleep' && day >= KEEPER_FROM) return 'Ring the bell by the lighthouse';
    const rider = people.first;
    if (rider) return `Take ${rider.name} to ${rider.to.title}`;
    if (deeds.oranges === 'aboard') return 'Bring the oranges to Market Quay';
    const call = JETTIES.find((j) => people.waitingAt(j) > 0);
    if (call) return `Someone is waving at ${call.title}`;
    if (shoals.about > 0.6 && deeds.danced === 0) return 'Drift among the lanternfish';
    if (folded > 0) return 'Float a wish near a landing';
    return day > 0.45 ? 'Light the floating lanterns' : 'Drift a while';
  };

  const watching = (): boolean => Math.hypot(ferry.x, ferry.z) < 36 && Math.abs(ferry.speed) < 2.4;

  const marks: Mark[] = JETTIES.map((j) => ({ id: j.id, x: j.endX + j.outX * 2, y: 6.6, z: j.endZ + j.outZ * 2, text: j.title, note: '', now: false }));
  marks.push({ id: 'middle', x: 0, y: 1.5, z: 0, text: 'Middle of the bay', note: 'Fireworks soon', now: true });
  marks.push({ id: 'fish', x: 0, y: 2.2, z: 0, text: 'Lanternfish', note: '', now: false });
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
      if (j === QUAY && deeds.oranges === 'aboard') { m.now = true; m.note = off > 0 ? m.note : 'Oranges for here'; }
      if (j === GROVE && deeds.oranges === 'grove' && off === 0) m.note = on > 0 ? `${on} waving, 1 crate` : '1 crate to carry';
      if (people.aboard === 0 && on > 0) m.now = true;
      if (j === LIGHT && deeds.keeper === 'asleep' && day >= KEEPER_FROM) { m.now = true; m.note = 'Ring the bell here'; }
      if (wantOnly) m.now = wantOnly === j.id;
      if (wantOnly === 'quay' && j === QUAY) m.note = 'The last lantern';
      out.push(m);
    });
    if (wantOnly === 'middle' && !watching()) { marks[4].note = 'The best view'; out.push(marks[4]); }
    const shoal = wantOnly || ferry.moored ? null : shoals.near(ferry.x, ferry.z, deeds.danced === 0 ? 60 : 30);
    if (shoal) {
      // Once the ferry is among them the prompt says the rest.
      const m = marks[5];
      m.x = shoal.x; m.z = shoal.z;
      m.note = 'Drift closer';
      if (Math.hypot(shoal.x - ferry.x, shoal.z - ferry.z) > SHOAL_REACH) out.push(m);
    }
    return out;
  };

  // ---- one step of the harbour, shared by play, the title and the end ---------------
  const focus = new THREE.Vector3();
  const show = new THREE.Vector3(RAFT.x, 0, RAFT.z);
  const nearness = (j: Jetty): number => clamp(1.15 - Math.hypot(ferry.x - j.endX, ferry.z - j.endZ) / 62, 0, 1);
  /** Every light on the water, for the lanternfish to choose from. */
  const glows: Spot[] = [];
  const step = (dt: number, day: number): void => {
    focus.set(ferry.x, 0, ferry.z);
    if (mode === 'title') focus.set(QUAY.endX, 0, QUAY.endZ);
    // The title keeps the clear air of a fine dusk whatever the hour it stands at.
    const wet = rainAt(day);
    sky.fog.density = hazeAt(day);
    sky.update(dt, day, focus, camera.position, wet, rainbowAt(day));
    water.update(dt, wet, fireworks.light);
    rain(dt, wet, camera.position);
    const time = water.time;
    const { night } = sky;
    flare *= Math.exp(-1.5 * dt);
    ferry.setLamp(0.12 + night * 0.88 + flare * 0.9);
    lanterns.update(dt, time, night, ferry, (l) => { life.ripple(l.x, l.z, 4, 0.6); sound.bump(0.8); });
    wishes.update(dt, time, night, ferry);
    glows.length = 0;
    for (const l of lanterns.all) if (l.kind === 'float' && l.lit) glows.push(l);
    for (const w of wishes.afloat) glows.push(w);
    shoals.update(dt, time, day, ferry, glows, mode === 'play');
    boats.update(dt, time, day, night, ferry);
    surfaces.breathe(time);
    town.update(dt, time, night, wet, mode === 'play' && day >= SHOW_FROM && day < SHOW_TO, ferry);
    vapour.update(time, sky.horizon, sky.fog, mistAt(day), wet, night);
    people.update(dt, time, night, mode === 'play' && day < 0.84, wet);
    beam += ((deeds.keeper !== 'asleep' || mode === 'title' ? 1 : 0) - beam) * ease(0.8, dt);
    land.update(dt, time, night, beam);
    life.update(dt, time, night);
    fireflies(time, night);
    sparks.update(dt);
    cheerRest = Math.max(0, cheerRest - dt);
    keeperWave = Math.max(0, keeperWave - dt);
    keeper.group.rotation.y = Math.atan2(ferry.x - land.keeper.x, ferry.z - land.keeper.z);
    keeper.pose(time, keeperWave > 0 ? 1 : 0, 0, night);
    if (kit.audio.ctx.state === 'running') sound.update(dt, { speed: Math.abs(ferry.speed), night, quiet: mode === 'play' && day > SHOW_FROM && day < SHOW_TO, rain: wet, day, market: nearness(QUAY), shrine: nearness(SHRINE), rock: nearness(LIGHT) });
  };

  const readOuts = (day: number): void => {
    kit.hud.meter('evening', 'Evening', day);
    kit.hud.counter('time', 'Time', clockFace(clock / DAY));
    kit.hud.counter('aboard', 'Aboard', `${people.aboard}/4`);
    kit.hud.counter('wishes', 'Wishes', String(folded));
    kit.hud.counter('lanterns', 'Lanterns', `${lanterns.lit}/${lanterns.total}`);
  };

  const play = (dt: number, input: InputState): void => {
    clock += dt;
    const day = clamp(clock / DAY, 0, 1);
    const { move, look } = input;
    const at = ferry.moored;
    ferry.update(dt, move.x, move.y, water.time, at !== null && (people.busy || people.boundFor(at) > 0 || (people.waitingAt(at) > 0 && people.aboard < 4)));
    bellRest = Math.max(0, bellRest - dt);
    wishRest = Math.max(0, wishRest - dt);
    bumpRest = Math.max(0, bumpRest - dt);
    if (input.pressed('primary')) ringBell(day);
    if (input.pressed('secondary')) floatWish();
    if (ferry.bump.force > 0.7 && bumpRest <= 0) {
      // A knock is answered with a thud, a ring and a little spray, and costs nothing.
      bumpRest = 0.7;
      bumps += 1;
      sound.bump(ferry.bump.force);
      life.ripple(ferry.bump.x, ferry.bump.z, 4 + ferry.bump.force, 0.7);
      spray(ferry.bump.x, 0.3, ferry.bump.z, foam, 8, 1.2 + ferry.bump.force * 0.35);
    }
    sprayRest -= dt;
    if (ferry.speed > 6.2 && sprayRest <= 0 && !ferry.moored) {
      // Under way, the bow turns up a little water on either side.
      sprayRest = 0.07;
      for (const side of [-1, 1]) {
        ferry.toWorld(side * 0.75, 0.15, 3.7, hand);
        const out = side * (1.1 + Math.random());
        sparks.add(hand.x, 0.25, hand.z, Math.cos(ferry.heading) * out + Math.sin(ferry.heading) * 2.5, 1.1 + Math.random() * 0.9, -Math.sin(ferry.heading) * out + Math.cos(ferry.heading) * 2.5, drop, 0.5, 0.13, 6, 0.6);
      }
    }
    for (const call of callers) {
      call.wait -= dt;
      if (call.wait > 0) continue;
      if (people.invite(call.at)) once(`seen ${call.at.id}`, `Someone at ${call.at.title} has seen your wish and comes down to the water.`);
    }
    callers = callers.filter((call) => call.wait > 0);

    // Arriving and leaving.
    if (ferry.moored !== landed) {
      if (ferry.moored) { sound.arrive(); landings += 1; flare = Math.max(flare, 0.35); } else sound.castOff();
      life.ripple(ferry.x, ferry.z, 7, 0.6);
      landed = ferry.moored;
    }
    if (landed === GROVE && deeds.oranges === 'grove' && !people.busy) {
      deeds.oranges = 'aboard';
      crate.visible = false;
      ferry.setCrate(true);
      sound.step();
      say('A crate of oranges comes aboard, bound for Market Quay.');
    } else if (landed === QUAY && deeds.oranges === 'aboard' && !people.busy) {
      deeds.oranges = 'market';
      stow(3);
      ferry.setCrate(false);
      sound.carried();
      for (let i = 0; i < 2; i += 1) {
        const l = lanterns.nextOn(QUAY);
        if (l) kindle(l, ferry.lantern);
      }
      sound.light(3);
    }

    // Lighting a lantern: near enough, and the flame flies over. With none near, the ferry's own flares up.
    let hint: Hint | null = null;
    const lastNear = day >= LAST_FROM && !lanterns.last.lit && Math.hypot(ferry.x - lanterns.last.x, ferry.z - lanterns.last.z) < 17;
    const close = lastNear ? lanterns.last : lanterns.within(ferry.x, ferry.z, 15);
    if (close) hint = { text: lastNear ? 'Light the last lantern' : 'Light the lantern', key: 'use' };
    if (input.pressed('use')) {
      flare = 1;
      if (lastNear) lightLast(ferry.lantern);
      else if (close) { kindle(close, ferry.lantern); sound.light(deeds.lit); life.ripple(close.x, close.z, 4, 0.5); }
      else { sound.flare(); spray(ferry.lantern.x, ferry.lantern.y, ferry.lantern.z, warm, 8, 1.4); }
    }
    const shoal = ferry.moored ? null : shoals.near(ferry.x, ferry.z, SHOAL_REACH);
    if (!hint && shoal) hint = { text: Math.abs(ferry.speed) > QUIET ? 'Ease off and drift here' : 'Hold still, they are coming up', key: 'none' };
    const lesson = lessons.hint(dt, {
      clock, moored: ferry.moored !== null, busy: people.busy, fresh: ferry.moored === QUAY && landings === 0, speed: Math.abs(ferry.speed), bells, floated: deeds.floated, wishes: folded,
      arriving: ferry.near !== null && ferry.moored === null && (landings > 0 || ferry.near !== QUAY), landings,
      inEarshot: JETTIES.some((j) => people.waitingAt(j) > 0 && Math.hypot(ferry.x - j.endX, ferry.z - j.endZ) < 60),
    }, input);
    if (lesson) hint = lesson;

    // As it grows dark, people ashore light what is left.
    for (const b of byThemselves) if (day >= b.at && !b.l.lit) lanterns.light(b.l);

    if (clock > 1) once('morning', evenings() === 0 ? 'Harbour master: Good morning, night pilot. It is half past four, and your day is just beginning.' : 'Harbour master: Good morning, night pilot. The kettle is on, and the bay is all yours.');
    if (day > 0.19) once('rain', 'A sun shower is coming over the hill. It will not stay.');
    if (day > 0.33 && !told.has('bow')) sound.bow();
    if (day > 0.33) once('bow', 'The rain has passed. Look behind the market: a rainbow.');
    if (day > 0.4) once('dusk', 'The sun is going. Pass close to a floating lantern to light it.');
    if (deeds.keeper === 'asleep' && day > KEEPER_FROM + 0.025) once('keeper', 'The lighthouse is still dark. The keeper must be dozing: ring your bell near the rock.');
    if (deeds.keeper === 'asleep' && day >= KEEPER_WAKES) { deeds.keeper = 'himself'; sound.horn(); say('The keeper wakes and lights the lamp, yawning.'); }
    if (day > 0.55) once('fish', 'Lanternfish are rising. They gather under lights on the water, and like a boat that drifts.');
    if (day > SHOW_FROM - 0.03) once('show', 'The fireworks are about to begin. The best view is from the middle of the bay.');
    if (day >= LAST_FROM) once('last', 'One lantern left: the big one at Market Quay. It has waited for you.');
    tideSaid = Math.max(0, tideSaid - dt);
    if (Math.hypot(ferry.x, ferry.z) > 121 && tideSaid <= 0) { tideSaid = 40; say('The tide leans on the bow and turns you toward home.'); }

    const showing = day >= SHOW_FROM && day < SHOW_TO;
    const partOfShow = (day - SHOW_FROM) / (SHOW_TO - SHOW_FROM);
    fireworks.update(dt, showing ? (partOfShow > 0.86 ? 1 : lerp(0.25, 0.75, partOfShow)) : 0);
    if (showing && watching()) deeds.watched += dt;
    showTalk -= dt;
    if (showing && showTalk <= 0 && lines.length === 0) { showTalk = 13; people.remark(SHOW_LINES); }
    const fresh: Aim | null = aims.update(dt, deeds);
    if (fresh) { sound.aim(); flare = 1; spray(ferry.lantern.x, ferry.lantern.y, ferry.lantern.z, warm, 22, 3); say(fresh.done); }

    speak(dt);
    step(dt, day);
    progress = Math.max(progress, Math.min(0.95, (clock / LAST_BY) * 0.95));

    const enjoying = showing && (watching() || ferry.moored !== null);
    view.follow(dt, focus, ferry.heading, Math.abs(ferry.speed) + Math.abs(ferry.turning) * 7, look.x, look.y, enjoying ? show : null);
    if (mode !== 'play') { overlay.clear(); return; }
    kit.hud.objective(objective(day));
    readOuts(day);
    overlay.draw(dt, camera, showMarks(day), hint, aims.list, input.device);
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
      deeds = newDeeds();
      bells = 0; bumps = 0; landings = 0; folded = 0; wishRest = 0; bumpRest = 0; flare = 0; cheerRest = 0; sprayRest = 0; showTalk = 7;
      callers = []; full.clear(); told.clear();
      beam = 0; keeperWave = 0; bellRest = 0;
      tideSaid = 0;
      lines = []; lineLeft = 0;
      crate.visible = true;
      ferry.reset();
      stow(FOLDED);
      wishes.reset();
      shoals.reset();
      boats.reset();
      town.reset();
      aims.begin(evenings());
      lessons.begin(evenings());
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
        carried: deeds.carried, aboard: people.aboard, lanternsYouLit: deeds.lit, lanternsBurning: lanterns.lit,
        oranges: deeds.oranges === 'market' ? 1 : 0, bellRings: bells, keeperCalled: deeds.keeper === 'called' ? 1 : 0,
        wishesAboard: folded, wishesAfloat: deeds.floated, lilies: wishes.flowers, fishDances: deeds.danced, aimsMet: aims.met,
        rain: Math.round(rainAt(clock / DAY) * 100) / 100, bumps, x: Math.round(ferry.x), z: Math.round(ferry.z), heading: Math.round(ferry.heading * 100) / 100,
        fireworksSeconds: Math.floor(deeds.watched), sailed: Math.round(ferry.sailed), speed: Math.round(ferry.speed * 10) / 10,
        moored: ferry.moored ? 1 : 0, evening: Math.round(clamp(clock / DAY, 0, 1) * 100) / 100,
      },
    }),
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Night Ferry',
  tagline: 'One evening on a harbour of paper lanterns',
  briefing: 'Carry whoever waves, bring the oranges to market, ring for the lighthouse keeper, and watch the fireworks from the middle of the bay. Nobody is in a hurry. The day ends when the last lantern is lit.',
  theme: { accent: '#ffb45c', ink: '#fff3dc', surface: '#1a1626' },
  actions: { primary: 'Ring bell', secondary: 'Wish', use: 'Light' },
  setup,
};
