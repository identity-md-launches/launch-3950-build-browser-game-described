// The people of the harbour. They wait on the jetties and wave, step aboard, ride
// across, and carry their paper lantern up the planks to hang it where they land.
import * as THREE from 'three';
import { SEATS, type Ferry } from './ferry';
import { Joiner } from './joiner';
import { clamp, ease, lerp, smooth, turnTo } from './maths';
import { DECK_Y, GROVE, JETTIES, JETTY_LENGTH, type Jetty, LIGHT, QUAY, SHRINE } from './places';
import type { Surfaces } from './surfaces';
import { FAREWELLS, GREETINGS, RIDERS, type Rider } from './words';

export interface Figure {
  group: THREE.Group;
  /** Lifts and waves the arm: 0 is at rest, 1 is a full wave. */
  pose(time: number, wave: number, walking: number, glow: number): void;
  /** How far the umbrella is up, 0 to 1. */
  shelter(open: number): void;
}

/** Cloth seen from both sides, made once and shared by every umbrella. */
let bothSides: THREE.MeshStandardMaterial | null = null;
const brollyLook = (surfaces: Surfaces): THREE.MeshStandardMaterial => {
  if (!bothSides) { bothSides = surfaces.cloth.clone(); bothSides.side = THREE.DoubleSide; }
  return bothSides;
};

/** The patch of shade under everyone's feet, made once. */
let footShade: { shape: THREE.PlaneGeometry; look: THREE.MeshBasicMaterial } | null = null;

export function makeFigure(surfaces: Surfaces, look: Rider): Figure {
  const group = new THREE.Group();
  const lift = new THREE.Group();
  group.add(lift);
  const skin = [0xf0c8a4, 0xd9a27c, 0xa8714e, 0xe6b890][look.name.length % 4];
  const hair = [0x2a201c, 0x3c2a22, 0x1e1c20, 0xb8b2a8][(look.name.length + look.aboard[0].length) % 4];
  const j = new Joiner(1);
  j.post(0.17, 0.29, 0.92, look.coat, { y: 0.52 }, 12).ball(0.2, look.coat, { y: 0.98, sy: 0.8 }).post(0.225, 0.235, 0.15, look.sash, { y: 0.72 }, 12);
  j.box(0.13, 0.09, 0.24, 0x3a2c22, { x: 0.1, y: 0.04, z: 0.05 }).box(0.13, 0.09, 0.24, 0x3a2c22, { x: -0.1, y: 0.04, z: 0.05 });
  j.ball(0.17, skin, { y: 1.27 }).ball(0.178, hair, { y: 1.31, z: -0.035, sy: 0.92 }, 12);
  j.ball(0.02, 0x201814, { x: 0.062, y: 1.27, z: 0.158 }, 6).ball(0.02, 0x201814, { x: -0.062, y: 1.27, z: 0.158 }, 6);
  if (look.hat === 'straw') j.post(0.03, 0.4, 0.2, 0xd9b566, { y: 1.45 }, 16);
  if (look.hat === 'cap') j.post(0.15, 0.18, 0.1, look.sash, { y: 1.43 }, 14).box(0.22, 0.025, 0.14, look.sash, { y: 1.39, z: 0.18 });
  if (look.hat === 'bun') j.ball(0.09, hair, { y: 1.5, z: -0.06 }, 9);
  // The left arm holds the lantern stick.
  j.post(0.05, 0.065, 0.42, look.coat, { x: 0.22, y: 0.86, z: 0.14, rx: 1 }, 8).ball(0.05, skin, { x: 0.22, y: 0.75, z: 0.32 }, 8);
  j.post(0.012, 0.012, 0.5, 0x5a4230, { x: 0.22, y: 0.86, z: 0.5, rx: 1.1 }, 5);
  lift.add(j.mesh(surfaces.cloth));
  const armShape = new Joiner(1);
  armShape.post(0.065, 0.05, 0.42, look.coat, { y: -0.2 }, 8).ball(0.055, skin, { y: -0.44 }, 8);
  const arm = armShape.mesh(surfaces.cloth);
  arm.position.set(-0.21, 1.02, 0);
  lift.add(arm);
  const paper = surfaces.paper.clone();
  paper.color.set(0xffe6c4);
  paper.emissive.set(0xff9a40);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 9), paper);
  lamp.position.set(0.22, 0.82, 0.72);
  lift.add(lamp);
  // An umbrella of oiled paper, for the shower.
  const brolly = new Joiner(1);
  brolly.post(0.02, 0.02, 1.25, 0x5a4230, { x: 0.2, y: 1.35, z: 0.12 }, 6);
  for (let i = 0; i < 10; i += 1) brolly.add(new THREE.ConeGeometry(0.78, 0.32, 1, 1, true, (i / 10) * Math.PI * 2, Math.PI / 5), i % 2 ? look.sash : look.coat, { x: 0.12, y: 1.98, z: 0.06 });
  const umbrella = brolly.mesh(brollyLook(surfaces));
  umbrella.visible = false;
  lift.add(umbrella);
  if (!footShade) {
    const shape = new THREE.PlaneGeometry(1.15, 1.15);
    shape.rotateX(-Math.PI / 2);
    footShade = { shape, look: new THREE.MeshBasicMaterial({ map: surfaces.spot, color: 0x05060a, transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -20 }) };
  }
  const shade = new THREE.Mesh(footShade.shape, footShade.look);
  shade.position.y = 0.03;
  shade.layers.set(1);
  group.add(shade);
  if (look.small) group.scale.setScalar(0.74);
  return {
    group,
    shelter(open) {
      umbrella.visible = open > 0.03;
      umbrella.scale.set(0.15 + open * 0.85, 0.75 + open * 0.25, 0.15 + open * 0.85);
    },
    pose(time, wave, walking, glow) {
      arm.rotation.z = -wave * (2.55 + Math.sin(time * 7.5) * 0.34);
      arm.rotation.x = Math.sin(time * 8) * 0.5 * walking;
      lift.position.y = Math.abs(Math.sin(time * 8)) * 0.05 * walking;
      lift.rotation.z = Math.sin(time * 1.3 + look.coat) * 0.02 + Math.sin(time * 8) * 0.03 * walking;
      lamp.position.y = 0.82 + Math.sin(time * 2.4 + look.coat) * 0.015;
      paper.emissiveIntensity = glow * 1.7;
    },
  };
}

type State = 'away' | 'waiting' | 'boarding' | 'aboard' | 'leaving';

interface Traveller {
  rider: Rider; figure: Figure; state: State;
  from: Jetty; to: Jetty;
  /** Place in the queue on the jetty, or the seat on the ferry. */
  place: number; seat: number;
  /** Seconds in this state. */
  clock: number;
  spoke: boolean; hung: boolean; trips: number;
  x: number; y: number; z: number; turn: number; wave: number; dry: number;
}

export interface PeopleEvents {
  say(who: string, line: string): void;
  /** Someone has reached the shore. */
  carried(at: Jetty, who: string): void;
  /** Someone has hung their lantern on the string at this jetty. */
  hung(at: Jetty): void;
  step(): void;
}

export interface People {
  readonly aboard: number;
  /** How many wait at a jetty. */
  waitingAt(j: Jetty): number;
  /** How many aboard are going to a jetty. */
  boundFor(j: Jetty): number;
  /** Someone aboard, for the objective line. */
  readonly first: { name: string; to: Jetty } | null;
  /** True while someone is stepping on or off. */
  readonly busy: boolean;
  /** Someone comes down to this jetty and waits for the ferry. False if nobody is free or there is no room. */
  invite(at: Jetty): boolean;
  /** Someone aboard says one of these, if there is anyone aboard. */
  remark(lines: readonly string[]): void;
  /** Everyone in earshot looks round and waves. */
  hail(): void;
  update(dt: number, time: number, night: number, open: boolean, rain: number): void;
  reset(): void;
}

export function makePeople(scene: THREE.Scene, surfaces: Surfaces, ferry: Ferry, events: PeopleEvents): People {
  const all: Traveller[] = RIDERS.map((rider) => {
    const figure = makeFigure(surfaces, rider);
    figure.group.visible = false;
    scene.add(figure.group);
    return { rider, figure, state: 'away', from: QUAY, to: GROVE, place: 0, seat: 0, clock: 0, spoke: false, hung: false, trips: 0, x: 0, y: 0, z: 0, turn: 0, wave: 0, dry: 0 };
  });
  const spot = new THREE.Vector3();
  let nextArrival = 0;
  let handover = 0;
  let hailed = 0;
  let order = 0;
  let lastRemark = '';

  const queue = (j: Jetty, place: number, out: THREE.Vector3): THREE.Vector3 => {
    const along = 1.1 + place * 1.25;
    const side = place % 2 ? 0.5 : -0.45;
    return out.set(j.endX + j.outX * along - j.outZ * side, DECK_Y, j.endZ + j.outZ * along + j.outX * side);
  };
  const seatAt = (seat: number, out: THREE.Vector3): THREE.Vector3 => ferry.toWorld(SEATS[seat].x, 0.72, SEATS[seat].z, out);
  const inState = (state: State, j: Jetty): Traveller[] => all.filter((t) => t.state === state && t.from === j);
  const riding = (): Traveller[] => all.filter((t) => t.state === 'aboard' || t.state === 'boarding');
  const enter = (t: Traveller, state: State): void => { t.state = state; t.clock = 0; };
  const waitAt = (t: Traveller, from: Jetty, to: Jetty, walking = true): void => {
    t.from = from; t.to = to; t.place = inState('waiting', from).length; t.spoke = false; t.hung = false;
    enter(t, 'waiting');
    queue(from, t.place, spot);
    // They come down the planks from the shore, unless the evening begins with them already there.
    t.x = spot.x; t.y = spot.y; t.z = spot.z; t.turn = Math.atan2(-from.outX, -from.outZ);
    if (walking) { t.x += from.outX * (JETTY_LENGTH - 1.5); t.z += from.outZ * (JETTY_LENGTH - 1.5); }
  };
  const another = (not: Jetty): Jetty => {
    const others = JETTIES.filter((j) => j !== not);
    // Whoever comes next wants to go where fewest have gone, so the round of the bay keeps opening up.
    others.sort((a, b) => boundCount(a) - boundCount(b) || Math.random() - 0.5);
    return others[0];
  };
  const boundCount = (j: Jetty): number => all.filter((t) => t.to === j && t.state !== 'away' && t.state !== 'leaving').length;

  return {
    get aboard() { return riding().length; },
    waitingAt: (j) => inState('waiting', j).length,
    boundFor: (j) => riding().filter((t) => t.to === j).length,
    get first() {
      const t = riding().sort((a, b) => a.seat - b.seat)[0];
      return t ? { name: t.rider.name, to: t.to } : null;
    },
    get busy() { return all.some((t) => t.state === 'boarding' || (t.state === 'leaving' && t.clock < 1.2)); },
    invite(at) {
      const free = all.filter((t) => t.state === 'away').sort((a, b) => a.trips - b.trips)[0];
      if (!free || inState('waiting', at).length > 2) return false;
      waitAt(free, at, another(at));
      return true;
    },
    remark(lines) {
      const aboard = all.filter((t) => t.state === 'aboard');
      const who = aboard[Math.floor(Math.random() * aboard.length)];
      if (!who) return;
      // Nobody says what has only just been said.
      const fresh = lines.filter((l) => l !== lastRemark);
      lastRemark = fresh[Math.floor(Math.random() * fresh.length)] ?? lastRemark;
      events.say(who.rider.name, lastRemark);
    },
    hail() { hailed = 2.6; },
    reset() {
      for (const t of all) { enter(t, 'away'); t.figure.group.visible = false; t.trips = 0; }
      // Shuffled, so each evening begins with different company.
      all.sort(() => Math.random() - 0.5);
      waitAt(all[0], QUAY, GROVE, false);
      waitAt(all[1], QUAY, SHRINE, false);
      waitAt(all[2], SHRINE, LIGHT, false);
      waitAt(all[3], GROVE, QUAY, false);
      nextArrival = 16;
      handover = 1.6;
      hailed = 0;
      order = 0;
    },
    update(dt, time, night, open, rain) {
      hailed = Math.max(0, hailed - dt);
      handover = Math.max(0, handover - dt);
      nextArrival -= dt;
      if (open && nextArrival <= 0) {
        const waiting = all.filter((t) => t.state === 'waiting').length;
        const quiet = JETTIES.filter((j) => j !== ferry.near && inState('waiting', j).length < 2).sort((a, b) => inState('waiting', a).length - inState('waiting', b).length || Math.random() - 0.5);
        const free = all.filter((t) => t.state === 'away').sort((a, b) => a.trips - b.trips);
        if (waiting < 3 && quiet[0] && free[0]) waitAt(free[0], quiet[0], another(quiet[0]));
        nextArrival = 15;
      }

      // At a jetty people step off first, then on, one at a time.
      const here = ferry.moored;
      if (here && handover <= 0 && Math.hypot(ferry.x - here.berthX, ferry.z - here.berthZ) < 1.4) {
        const off = all.find((t) => t.state === 'aboard' && t.to === here);
        const on = all.filter((t) => t.state === 'waiting' && t.from === here && Math.hypot(queue(here, t.place, spot).x - t.x, spot.z - t.z) < 0.7).sort((a, b) => a.place - b.place)[0];
        const free = SEATS.findIndex((_s, i) => !riding().some((t) => t.seat === i));
        if (off) {
          enter(off, 'leaving');
          const lines = FAREWELLS[here.id];
          events.say(off.rider.name, lines[off.trips % lines.length]);
          off.trips += 1;
          events.carried(here, off.rider.name);
          events.step();
          handover = 1.1;
        } else if (on && free >= 0) {
          on.seat = free;
          enter(on, 'boarding');
          inState('waiting', here).sort((a, b) => a.place - b.place).forEach((t, i) => { t.place = i; });
          events.say(on.rider.name, GREETINGS[order % GREETINGS.length].replace('{to}', on.to.title));
          order += 1;
          events.step();
          handover = 1.3;
        }
      }

      for (const t of all) {
        const g = t.figure.group;
        g.visible = t.state !== 'away';
        if (t.state === 'away') continue;
        t.clock += dt;
        let wave = 0;
        let walking = 0;
        let turn = t.turn;
        const toFerry = Math.hypot(ferry.x - t.x, ferry.z - t.z);
        if (t.state === 'waiting') {
          queue(t.from, t.place, spot);
          const step = Math.hypot(spot.x - t.x, spot.z - t.z);
          walking = step > 0.08 ? 1 : 0;
          const k = Math.min(1, (dt * 1.6) / Math.max(step, 0.001));
          t.x += (spot.x - t.x) * k;
          t.z += (spot.z - t.z) * k;
          t.y = DECK_Y;
          turn = step > 0.6 ? Math.atan2(spot.x - t.x, spot.z - t.z) : Math.atan2(ferry.x - t.x, ferry.z - t.z);
          // A wave every so often, and a steady one when the ferry is near enough to see it.
          const far = Math.sin(time * 0.55 + t.rider.coat) > 0.35 ? 1 : 0;
          wave = step > 0.6 ? 0 : hailed > 0 ? 1 : toFerry < 45 && ferry.moored !== t.from ? 1 : far;
        } else if (t.state === 'boarding' || (t.state === 'leaving' && t.clock < 1.2)) {
          // A step across the gap, over the rail.
          const k = clamp(t.clock / 1.2, 0, 1);
          const along = t.state === 'boarding' ? smooth(0, 1, k) : 1 - smooth(0, 1, k);
          const jetty = t.state === 'boarding' ? t.from : t.to;
          queue(jetty, 0, spot);
          const ax = spot.x;
          const az = spot.z;
          seatAt(t.seat, spot);
          t.x = lerp(ax, spot.x, along);
          t.z = lerp(az, spot.z, along);
          t.y = lerp(DECK_Y, spot.y, along) + Math.sin(along * Math.PI) * 0.75;
          walking = 1;
          turn = t.state === 'boarding' ? Math.atan2(spot.x - ax, spot.z - az) : Math.atan2(ax - spot.x, az - spot.z);
          if (t.state === 'boarding' && k >= 1) enter(t, 'aboard');
        } else if (t.state === 'aboard') {
          seatAt(t.seat, spot);
          t.x = spot.x; t.y = spot.y; t.z = spot.z;
          turn = ferry.heading + (SEATS[t.seat].x > 0 ? -1.1 : 1.1);
          wave = hailed > 1.4 ? 0.8 : 0;
          if (!t.spoke && t.clock > 6.5 && ferry.speed > 2) {
            t.spoke = true;
            events.say(t.rider.name, t.rider.aboard[t.trips % t.rider.aboard.length]);
          }
        } else {
          // Up the planks to the shore, stopping to hang the lantern on the way.
          const walked = (t.clock - 1.2) * 1.9 - (t.hung ? 0.9 : 0);
          if (!t.hung && walked > JETTY_LENGTH * 0.42) {
            t.wave = 1;
            if (walked > JETTY_LENGTH * 0.42 + 0.9) { t.hung = true; events.hung(t.to); }
          }
          const along = Math.min(t.hung ? 99 : JETTY_LENGTH * 0.42, Math.max(0, walked)) + 1.1;
          const side = -0.45;
          t.x = t.to.endX + t.to.outX * along - t.to.outZ * side;
          t.z = t.to.endZ + t.to.outZ * along + t.to.outX * side;
          t.y = DECK_Y;
          turn = Math.atan2(t.to.outX, t.to.outZ);
          walking = !t.hung && walked > JETTY_LENGTH * 0.42 ? 0 : 1;
          wave = walking ? 0 : 1;
          if (along > JETTY_LENGTH + 3) { enter(t, 'away'); g.visible = false; }
        }
        t.wave += (wave - t.wave) * ease(7, dt);
        t.turn += turnTo(t.turn, turn) * ease(6, dt);
        // The awning keeps those aboard dry; everyone ashore puts an umbrella up.
        t.dry += ((t.state === 'waiting' || (t.state === 'leaving' && t.clock > 1.2) ? smooth(0.15, 0.4, rain) : 0) - t.dry) * ease(5, dt);
        t.figure.shelter(t.dry);
        g.position.set(t.x, t.y, t.z);
        g.rotation.y = t.turn;
        t.figure.pose(time, t.wave, walking, t.hung ? 0 : lerp(0.12, 1, night));
      }
    },
  };
}
