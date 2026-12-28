// The ferry: how it is built, how it moves, and how it ties up at a jetty.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Joiner } from './joiner';
import { clamp, ease, lerp, smooth, turnTo } from './maths';
import { JETTIES, type Jetty, QUAY, TIDE_EDGE, pushClear, swell } from './places';
import type { Surfaces } from './surfaces';
import { paperBoat } from './wishes';

/** Where passengers sit, measured from the middle of the ferry. */
export const SEATS: Array<{ x: number; z: number }> = [{ x: 0.82, z: 1.05 }, { x: -0.82, z: 1.05 }, { x: 0.82, z: -0.75 }, { x: -0.82, z: -0.75 }];
export const CRATE_SPOT = { x: 0, z: 2.35 };
const DECK = 0.52;
const TOP_SPEED = 10;

export interface Ferry {
  readonly x: number;
  readonly z: number;
  readonly heading: number;
  /** Units a second through the water. */
  readonly speed: number;
  /** How fast it is turning, in radians a second. */
  readonly turning: number;
  /** The jetty the ferry is tied up at, or null. */
  readonly moored: Jetty | null;
  /** The jetty whose water the ferry is in, tied up or not. */
  readonly near: Jetty | null;
  /** Total distance sailed this run. */
  readonly sailed: number;
  /** Where the lantern hangs, in the world. */
  readonly lantern: THREE.Vector3;
  /** Turns a spot on the deck into a place in the world. */
  toWorld(x: number, y: number, z: number, out: THREE.Vector3): THREE.Vector3;
  /** Whether a round thing afloat touches the hull, and if so the push, in units, that takes it clear. */
  clearOf(x: number, z: number, radius: number, out: { x: number; z: number }): boolean;
  /** The nudge taken this step, against the shore, a jetty or a moored boat. `force` is 0 when there was none. */
  readonly bump: { readonly force: number; readonly x: number; readonly z: number };
  /** How many folded wishes lie on the benches. */
  setWishes(count: number): void;
  /** `boarding` is true while people are stepping aboard or about to: the ferry then takes a longer push to cast off. */
  update(dt: number, moveX: number, moveY: number, time: number, boarding?: boolean): void;
  /** Swings the bell. */
  ring(): void;
  /** 0 to 1: how brightly the ferry's own lantern burns. */
  setLamp(glow: number): void;
  setCrate(aboard: boolean): void;
  reset(): void;
}

/** Half the width of the hull at a point along it, from -1 (stern) to 1 (bow). */
const beam = (u: number): number => 1.62 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u < -0.1 ? (u + 0.1) * 0.72 : (u + 0.1) * 0.909), 2.6)), 0.62);
const sheer = (u: number): number => 0.78 + 0.5 * Math.pow(Math.max(0, u), 2.4) + 0.16 * Math.pow(Math.max(0, -u), 2);

function hullShape(): THREE.BufferGeometry {
  const along = 30;
  const round = 12;
  const pos: number[] = [];
  const uv: number[] = [];
  const col: number[] = [];
  const index: number[] = [];
  const bottom = new THREE.Color(0x3a2620);
  const paint = new THREE.Color(0x24606a);
  const band = new THREE.Color(0xf0e2c2);
  for (let i = 0; i <= along; i += 1) {
    const u = (i / along) * 2 - 1;
    const w = beam(u);
    const edge = sheer(u);
    const keel = -0.62 + 0.5 * Math.pow(Math.abs(u), 4);
    for (let k = 0; k <= round; k += 1) {
      const v = (k / round) * 2 - 1;
      const up = Math.pow(Math.abs(v), 2.1);
      const y = lerp(keel, edge, up);
      pos.push(Math.sign(v) * w * Math.pow(Math.abs(v), 0.55), y, u * 4.5);
      uv.push(u * 2.25, y * 0.9);
      const c = y < 0.02 ? bottom : y > edge - 0.2 ? band : paint;
      col.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < along; i += 1) {
    for (let k = 0; k < round; k += 1) {
      const a = i * (round + 1) + k;
      index.push(a, a + 1, a + round + 1, a + 1, a + round + 2, a + round + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function deckShape(): THREE.BufferGeometry {
  const outline = new THREE.Shape();
  for (let i = 0; i <= 24; i += 1) {
    const u = (i / 24) * 1.92 - 0.96;
    if (i === 0) outline.moveTo(beam(u) * 0.95, u * 4.5); else outline.lineTo(beam(u) * 0.95, u * 4.5);
  }
  for (let i = 24; i >= 0; i -= 1) { const u = (i / 24) * 1.92 - 0.96; outline.lineTo(-beam(u) * 0.95, u * 4.5); }
  const g = new THREE.ShapeGeometry(outline);
  g.rotateX(Math.PI / 2);
  // Turned to face up.
  const idx = g.getIndex();
  if (idx) for (let i = 0; i < idx.count; i += 3) { const a = idx.getX(i); idx.setX(i, idx.getX(i + 1)); idx.setX(i + 1, a); }
  g.computeVertexNormals();
  return g;
}

export function makeFerry(kit: Kit, scene: THREE.Scene, surfaces: Surfaces): Ferry {
  const group = new THREE.Group();
  group.rotation.order = 'YXZ';
  scene.add(group);

  const hullLook = surfaces.wood.clone();
  hullLook.side = THREE.DoubleSide;
  hullLook.roughness = 0.5;
  const hull = new THREE.Mesh(hullShape(), hullLook);
  hull.castShadow = true;
  hull.receiveShadow = true;
  group.add(hull);

  const wood = new Joiner(0.5);
  wood.add(deckShape(), 0xb98d5c, { y: DECK });
  // The rail that runs round the top of the hull.
  for (const side of [-1, 1]) {
    const line: THREE.Vector3[] = [];
    for (let i = 0; i <= 18; i += 1) { const u = (i / 18) * 2 - 1; line.push(new THREE.Vector3(side * beam(u) * 1.01, sheer(u) + 0.03, u * 4.5)); }
    wood.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line), 36, 0.075, 7), 0x8a5a34);
    // Benches, and the posts that carry the awning.
    wood.box(0.62, 0.1, 3.5, 0x9c6e44, { x: side * 0.98, y: DECK + 0.42, z: 0.15 }).box(0.08, 0.4, 3.3, 0x7a5434, { x: side * 0.76, y: DECK + 0.2, z: 0.15 });
    for (const z of [-1.7, 2]) wood.post(0.055, 0.06, 2.2, 0x70492c, { x: side * 1.2, y: DECK + 1.1, z }, 8);
    wood.box(0.08, 0.08, 3.9, 0x70492c, { x: side * 1.2, y: DECK + 2.2, z: 0.15 });
  }
  wood.box(0.3, 1.5, 0.3, 0x8a5a34, { y: 0.9, z: 4.28, rx: 0.22 });
  // The wheel stand and the tiller at the stern.
  wood.box(0.6, 0.85, 0.35, 0x7a5434, { y: DECK + 0.42, z: -2.25 });
  wood.add(new THREE.TorusGeometry(0.36, 0.04, 7, 22), 0x5a3a24, { y: DECK + 1.08, z: -2.48, rx: -0.25 });
  for (let i = 0; i < 4; i += 1) wood.box(0.035, 0.94, 0.035, 0x5a3a24, { y: DECK + 1.08, z: -2.48, rx: -0.25, rz: (i * Math.PI) / 4 });
  // The bell post at the bow, and the mast the lantern hangs from.
  wood.box(0.1, 1.45, 0.1, 0x70492c, { x: -0.5, y: DECK + 0.72, z: 3.3 }).box(0.1, 1.45, 0.1, 0x70492c, { x: 0.5, y: DECK + 0.72, z: 3.3 }).box(1.3, 0.11, 0.16, 0x70492c, { y: DECK + 1.48, z: 3.3 });
  wood.post(0.06, 0.09, 4.1, 0x70492c, { y: DECK + 2.05, z: -1.95 }, 8).box(0.07, 0.07, 1, 0x70492c, { y: DECK + 4, z: -2.35 });
  group.add(wood.mesh(surfaces.wood));

  const cloth = new Joiner(0.8);
  // The awning: strips of cream and red, bowed in the middle.
  for (let i = 0; i < 9; i += 1) {
    const a = ((i + 0.5) / 9 - 0.5) * 1.36;
    cloth.box(0.33, 0.04, 4.2, i % 2 ? 0xf4e8d0 : 0xb64236, { x: Math.sin(a) * 2, y: DECK + 2.24 + (Math.cos(a) - Math.cos(0.68)) * 2, z: 0.15, rz: -a });
  }
  for (const side of [-1, 1]) {
    cloth.box(0.5, 0.09, 3.3, 0x34566e, { x: side * 0.98, y: DECK + 0.51, z: 0.15 });
    // Rope fenders along the sides.
    for (const z of [-2.2, -0.2, 1.8]) cloth.ball(0.17, 0xcbb68c, { x: side * (beam(z / 4.5) + 0.1), y: 0.42, z, sy: 1.7 }, 8);
  }
  group.add(cloth.mesh(surfaces.cloth));

  // The bell swings, so it is a part of its own.
  const bell = new THREE.Group();
  bell.position.set(0, DECK + 1.43, 3.3);
  bell.scale.setScalar(1.6);
  const profile = [[0.02, 0], [0.09, -0.01], [0.13, -0.08], [0.15, -0.22], [0.2, -0.33], [0.24, -0.37]].map(([r, y]) => new THREE.Vector2(r, y));
  const shell = surfaces.brass.clone();
  shell.side = THREE.DoubleSide;
  shell.roughness = 0.36;
  shell.color.set(0xc9963c);
  const cup = new THREE.Mesh(new THREE.LatheGeometry(profile, 20), shell);
  cup.castShadow = true;
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), surfaces.brass);
  clapper.position.y = -0.36;
  bell.add(cup, clapper);
  group.add(bell);

  // The ferry's lantern.
  const paper = surfaces.paper.clone();
  paper.color.set(0xffe2b8);
  paper.emissive.set(0xffa040);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 12), paper);
  lamp.scale.y = 1.15;
  lamp.position.set(0, DECK + 3.55, -2.75);
  group.add(lamp);
  const light = new THREE.PointLight(0xffa550, 0, 26, 1.7);
  light.position.copy(lamp.position);
  group.add(light);

  // The crate of oranges, when it is aboard.
  const crate = crateOfOranges(surfaces);
  crate.position.set(CRATE_SPOT.x, DECK, CRATE_SPOT.z);
  group.add(crate);

  // Folded wishes, waiting on the benches to be set down on the water.
  const folded = surfaces.paper.clone();
  folded.color.set(0xfff4e2);
  folded.emissive.set(0xffa860);
  folded.emissiveIntensity = 0.35;
  folded.side = THREE.DoubleSide;
  const boatShape = paperBoat();
  const stack = [[0.98, 0.15], [-0.98, 0.15], [0.98, -1.4], [-0.98, -1.4], [0.98, 1.75], [-0.98, 1.75]].map(([bx, bz], i) => {
    const m = new THREE.Mesh(boatShape, folded);
    m.position.set(bx, DECK + 0.56, bz);
    m.rotation.y = i * 0.7;
    m.scale.setScalar(0.42);
    m.castShadow = true;
    m.visible = false;
    group.add(m);
    return m;
  });

  // The pilot, in a straw hat.
  const pilot = new Joiner(1);
  pilot.post(0.2, 0.3, 0.95, 0x2f4660, { y: 0.55 }, 12).ball(0.22, 0x2f4660, { y: 1.02, sy: 0.8 }).post(0.3, 0.3, 0.1, 0xe8dcc0, { y: 0.72, sx: 0.85, sz: 0.85 }, 12);
  pilot.ball(0.18, 0xe0a982, { y: 1.33 }).post(0.03, 0.44, 0.22, 0xd9b566, { y: 1.5 }, 16);
  for (const side of [-1, 1]) pilot.post(0.06, 0.075, 0.52, 0x2f4660, { x: side * 0.24, y: 0.98, z: 0.2, rx: 1.15 }, 8).ball(0.065, 0xe0a982, { x: side * 0.24, y: 0.88, z: 0.44 }, 8);
  const pilotMesh = pilot.mesh(surfaces.cloth);
  pilotMesh.position.set(0, DECK, -3.05);
  group.add(pilotMesh);

  // ---- the wake: a ribbon laid down behind, wider and fainter as it ages ------
  const LINKS = 52;
  // Across the ribbon: nothing at the edge, a bright arm, the churned middle, and the same again.
  const ACROSS = [-1, -0.8, -0.52, 0, 0.52, 0.8, 1];
  const SHARE = [0, 1, 0.28, 0.75, 0.28, 1, 0];
  const WIDE = ACROSS.length;
  const wakePos = new Float32Array(LINKS * WIDE * 3);
  const wakeCol = new Float32Array(LINKS * WIDE * 4).fill(1);
  const wakeUv = new Float32Array(LINKS * WIDE * 2);
  const wakeIndex: number[] = [];
  for (let i = 0; i < LINKS - 1; i += 1) for (let k = 0; k < WIDE - 1; k += 1) { const a = i * WIDE + k; wakeIndex.push(a, a + 1, a + WIDE, a + 1, a + WIDE + 1, a + WIDE); }
  const wakeShape = new THREE.BufferGeometry();
  wakeShape.setAttribute('position', new THREE.BufferAttribute(wakePos, 3));
  wakeShape.setAttribute('color', new THREE.BufferAttribute(wakeCol, 4));
  wakeShape.setAttribute('uv', new THREE.BufferAttribute(wakeUv, 2));
  wakeShape.setIndex(wakeIndex);
  const wakeLook = new THREE.MeshLambertMaterial({ map: surfaces.foam, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const wake = new THREE.Mesh(wakeShape, wakeLook);
  wake.frustumCulled = false;
  wake.renderOrder = 1;
  scene.add(wake);

  // Where the hull meets the water: a line of foam that brightens with speed, and the hull's own shade under it.
  const rim: number[] = [];
  const rimCol: number[] = [];
  const rimUv: number[] = [];
  const rimIndex: number[] = [];
  // Bow to stern down one side, across the stern, and back up the other.
  const outline: Array<{ x: number; z: number; nx: number; nz: number }> = [];
  const half = Array.from({ length: 25 }, (_v, i) => { const u = 0.985 - (i / 24) * 1.965; return { x: Math.max(0.04, beam(u) * 0.86), z: u * 4.4 }; });
  const add = (px: number, pz: number, nx: number, nz: number): void => { const d = Math.hypot(nx, nz) || 1; outline.push({ x: px, z: pz, nx: nx / d, nz: nz / d }); };
  half.forEach((p, i) => { const q = half[Math.max(0, i - 1)]; const r = half[Math.min(24, i + 1)]; add(p.x, p.z, q.z - r.z, r.x - q.x); });
  const stern = half[24];
  for (let i = 0; i <= 6; i += 1) add(stern.x * (1 - i / 3), stern.z - 0.02, (1 - i / 3) * 0.5, -1);
  half.slice().reverse().forEach((p, i) => { const q = half[Math.max(0, 24 - i - 1)]; const r = half[Math.min(24, 24 - i + 1)]; add(-p.x, p.z, -(q.z - r.z), r.x - q.x); });
  let gone = 0;
  outline.forEach((p, i) => {
    const prior = outline[Math.max(0, i - 1)];
    gone += Math.hypot(p.x - prior.x, p.z - prior.z);
    [0, 0.2, 0.62].forEach((out, k) => {
      rim.push(p.x + p.nx * out, 0, p.z + p.nz * out);
      rimCol.push(1, 1, 1, [0.9, 0.75, 0][k]);
      rimUv.push(0.24 + out * 0.42, gone * 0.3);
    });
    if (i < outline.length - 1) for (let k = 0; k < 2; k += 1) { const c = i * 3 + k; rimIndex.push(c, c + 3, c + 1, c + 1, c + 3, c + 4); }
  });
  const rimShape = new THREE.BufferGeometry();
  rimShape.setAttribute('position', new THREE.Float32BufferAttribute(rim, 3));
  rimShape.setAttribute('color', new THREE.Float32BufferAttribute(rimCol, 4));
  rimShape.setAttribute('uv', new THREE.Float32BufferAttribute(rimUv, 2));
  rimShape.setIndex(rimIndex);
  rimShape.computeVertexNormals();
  const rimLook = new THREE.MeshLambertMaterial({ map: surfaces.foam, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const waterline = new THREE.Mesh(rimShape, rimLook);
  waterline.renderOrder = 2;
  const under = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 13), new THREE.MeshBasicMaterial({ map: surfaces.spot, color: 0x02060a, transparent: true, opacity: 0.6, depthWrite: false }));
  under.geometry.rotateX(-Math.PI / 2);
  under.renderOrder = 1;
  waterline.layers.set(1);
  under.layers.set(1);
  scene.add(waterline, under);
  interface Link { x: number; z: number; sx: number; sz: number; age: number; force: number; run: number }
  let links: Link[] = [];

  let x = 0;
  let z = 0;
  let vx = 0;
  let vz = 0;
  let heading = 0;
  let spin = 0;
  let speed = 0;
  let sailed = 0;
  let lean = 0;
  let trim = 0;
  let swing = 0;
  let swingSpeed = 0;
  let moored: Jetty | null = null;
  let near: Jetty | null = null;
  let mooredFor = 0;
  let released = false;
  let pushing = 0;
  /** The jetty just left: it will not take the ferry back until there is water between them. */
  let leaving: Jetty | null = null;
  const push = { x: 0, z: 0 };
  const bump = { force: 0, x: 0, z: 0 };
  const lantern = new THREE.Vector3();
  const matrix = new THREE.Matrix4();

  const berthHeading = (j: Jetty): number => {
    const one = Math.atan2(-j.outZ, j.outX);
    return Math.abs(turnTo(heading, one)) < Math.PI / 2 ? one : one + Math.PI;
  };

  const settle = (dt: number, time: number): void => {
    const calm = kit.reducedMotion ? 0.35 : 1;
    const fx = Math.sin(heading);
    const fz = Math.cos(heading);
    const mid = swell(x, z, time);
    const bow = swell(x + fx * 3, z + fz * 3, time);
    const stern = swell(x - fx * 3, z - fz * 3, time);
    const port = swell(x + fz * 1.4, z - fx * 1.4, time);
    const star = swell(x - fz * 1.4, z + fx * 1.4, time);
    lean += (clamp(spin * speed * 0.016, -0.12, 0.12) - lean) * ease(3, dt);
    trim += (speed * 0.006 - trim) * ease(2, dt);
    group.position.set(x, mid * 0.8 - 0.04, z);
    group.rotation.set((-(bow - stern) / 6 * 0.9 - trim) * calm, heading, ((port - star) / 2.8 * 0.8 + lean) * calm);
    group.updateMatrixWorld();
    matrix.copy(group.matrixWorld);
    lantern.copy(lamp.position).applyMatrix4(matrix);
    swingSpeed += (-swing * 46 - swingSpeed * 1.5) * dt;
    swing += swingSpeed * dt;
    bell.rotation.x = swing;
    clapper.position.z = clamp(-swing * 0.3, -0.14, 0.14);
    lamp.rotation.z = -group.rotation.z * 1.5;
    waterline.position.set(x, mid + 0.07, z);
    waterline.rotation.y = heading;
    rimLook.opacity = 0.34 + 0.12 * Math.sin(time * 1.3) + clamp(Math.abs(speed) / 9, 0, 1) * 0.5;
    under.position.set(x, 0.29, z);
    under.rotation.y = heading;
  };

  const layWake = (dt: number, time: number): void => {
    const fx = Math.sin(heading);
    const fz = Math.cos(heading);
    const sx = x - fx * 3.4;
    const sz = z - fz * 3.4;
    // The newest link stays at the stern; when the ferry has moved on far enough it is left behind and another begun.
    const back = links[1];
    if (links.length === 0 || (back && Math.hypot(back.x - sx, back.z - sz) > 0.85) || links.length === 1) {
      links.unshift({ x: sx, z: sz, sx: fz, sz: -fx, age: 0, force: 0, run: links[0] ? links[0].run : 0 });
      if (links.length > LINKS) links.length = LINKS;
    }
    const head = links[0];
    const before = links[1];
    head.x = sx; head.z = sz; head.sx = fz; head.sz = -fx; head.age = 0;
    head.force = clamp((Math.abs(speed) - 0.6) / 6.5, 0, 1);
    head.run = before ? before.run + Math.hypot(before.x - sx, before.z - sz) * 0.15 : 0;
    for (let i = 0; i < LINKS; i += 1) {
      const link = links[Math.min(i, links.length - 1)];
      if (i > 0 && i < links.length) link.age += dt;
      const width = 1.15 + link.age * 0.55;
      const alpha = i >= links.length - 1 ? 0 : link.force * Math.exp(-link.age * 0.4) * smooth(LINKS - 1, LINKS - 16, i) * 0.8;
      for (let k = 0; k < WIDE; k += 1) {
        const at = i * WIDE + k;
        const px = link.x + link.sx * width * ACROSS[k];
        const pz = link.z + link.sz * width * ACROSS[k];
        wakePos[at * 3] = px;
        wakePos[at * 3 + 1] = swell(px, pz, time) + 0.045;
        wakePos[at * 3 + 2] = pz;
        // The churn behind the stern dies first; the two arms travel on.
        wakeCol[at * 4 + 3] = alpha * SHARE[k] * (Math.abs(ACROSS[k]) < 0.6 ? Math.exp(-link.age * 0.75) : 1);
        wakeUv[at * 2] = ACROSS[k] * width * 0.32; wakeUv[at * 2 + 1] = link.run;
      }
    }
    wakeShape.getAttribute('position').needsUpdate = true;
    wakeShape.getAttribute('color').needsUpdate = true;
    wakeShape.getAttribute('uv').needsUpdate = true;
  };

  const ferry: Ferry = {
    get x() { return x; },
    get z() { return z; },
    get heading() { return heading; },
    get speed() { return speed; },
    get turning() { return spin; },
    get moored() { return moored; },
    get near() { return near; },
    get sailed() { return sailed; },
    lantern,
    toWorld: (px, py, pz, out) => out.set(px, py, pz).applyMatrix4(matrix),
    ring() { swingSpeed += 5.2; },
    setLamp(glow) {
      paper.emissiveIntensity = glow * 2.1;
      light.intensity = glow * 34;
    },
    bump,
    clearOf(px, pz, radius, out) {
      const fx = Math.sin(heading);
      const fz = Math.cos(heading);
      const along = clamp((px - x) * fx + (pz - z) * fz, -3.1, 3.1);
      const dx = px - (x + fx * along);
      const dz = pz - (z + fz * along);
      const d = Math.hypot(dx, dz) || 0.01;
      const gap = 1.55 + radius - d;
      out.x = gap > 0 ? (dx / d) * gap : 0;
      out.z = gap > 0 ? (dz / d) * gap : 0;
      return gap > 0;
    },
    setWishes(count) { stack.forEach((m, i) => { m.visible = i < count; }); },
    setCrate(aboard) { crate.visible = aboard; },
    reset() {
      x = QUAY.berthX;
      z = QUAY.berthZ;
      heading = Math.PI / 2;
      heading = berthHeading(QUAY);
      vx = 0; vz = 0; spin = 0; speed = 0; sailed = 0; lean = 0; trim = 0; swing = 0; swingSpeed = 0;
      moored = QUAY; near = QUAY; mooredFor = 0; released = true; pushing = 0; leaving = null;
      links = [];
      crate.visible = false;
    },
    update(dt, moveX, moveY, time, boarding = false) {
      const pushed = Math.hypot(moveX, moveY) > 0.25;
      bump.force = 0;
      near = null;
      for (const j of JETTIES) if (Math.hypot(x - j.berthX, z - j.berthZ) < 11) near = j;

      if (moored) {
        // Tied up: the rope draws the ferry in, and any push of the helm lets go again.
        mooredFor += dt;
        const want = berthHeading(moored);
        const k = ease(1.9, dt);
        const px = x;
        const pz = z;
        x += (moored.berthX - x) * k;
        z += (moored.berthZ - z) * k;
        vx = 0;
        vz = 0;
        heading += turnTo(heading, want) * k;
        spin = 0;
        speed = lerp(speed, 0, ease(5, dt));
        sailed += Math.hypot(x - px, z - pz);
        if (!pushed) released = true;
        pushing = pushed ? pushing + dt : 0;
        if (pushing > (boarding ? 2.8 : released ? 0.12 : 1.6) && mooredFor > 0.6) { leaving = moored; moored = null; }
      } else {
        const fx = Math.sin(heading);
        const fz = Math.cos(heading);
        let ahead = vx * fx + vz * fz;
        let aside = vx * fz - vz * fx;
        // Close to a jetty the engine is eased, so arriving is never a bump.
        const berth = near && near !== leaving ? smooth(3, 11, Math.hypot(x - near.berthX, z - near.berthZ)) : 1;
        const top = TOP_SPEED * lerp(0.32, 1, berth);
        const throttle = moveY >= 0 ? moveY : moveY * 0.45;
        ahead += (throttle * top - ahead) * ease(Math.abs(throttle) > 0.05 ? 0.75 : 0.42, dt);
        aside *= Math.exp(-2.1 * dt);
        const bite = 0.42 + 0.58 * clamp(Math.abs(ahead) / 4, 0, 1);
        spin += (-moveX * 0.92 * bite * (ahead < -0.4 ? -1 : 1) - spin) * ease(3.2, dt);
        heading += spin * dt;
        const gx = Math.sin(heading);
        const gz = Math.cos(heading);
        vx = gx * ahead + gz * aside;
        vz = gz * ahead - gx * aside;
        // The tide by the harbour mouth leans on the ferry and turns it home.
        const out = Math.hypot(x, z);
        if (out > TIDE_EDGE) {
          const lean2 = Math.min(3.2, (out - TIDE_EDGE) * 0.35);
          vx -= (x / out) * lean2 * dt * 6;
          vz -= (z / out) * lean2 * dt * 6;
        }
        const px = x;
        const pz = z;
        x += vx * dt;
        z += vz * dt;
        // Three round fenders, bow to stern, keep the hull off everything.
        let turned = 0;
        for (const at of [2.7, 0, -2.7]) {
          pushClear(x + gx * at, z + gz * at, 1.5, push);
          if (push.x === 0 && push.z === 0) continue;
          x += push.x * 0.7;
          z += push.z * 0.7;
          const depth = Math.hypot(push.x, push.z);
          const nx = push.x / depth;
          const nz = push.z / depth;
          const into = vx * nx + vz * nz;
          if (-into > bump.force) { bump.force = -into; bump.x = x + gx * at - nx * 1.6; bump.z = z + gz * at - nz * 1.6; }
          // A knock rolls the ferry away from what it met.
          if (into < -0.8) lean += clamp(into * 0.02, -0.07, 0) * Math.sign(nx * gz - nz * gx || 1);
          if (into < 0) { vx -= nx * into * 1.1; vz -= nz * into * 1.1; }
          turned += (gz * nx - gx * nz) * at * 0.012;
        }
        heading += clamp(turned, -0.03, 0.03);
        speed = vx * gx + vz * gz;
        sailed += Math.hypot(x - px, z - pz);

        if (leaving && Math.hypot(x - leaving.berthX, z - leaving.berthZ) > 12) leaving = null;
        if (near && near !== leaving && Math.hypot(x - near.berthX, z - near.berthZ) < 7.5 && Math.hypot(vx, vz) < 3.6) {
          moored = near;
          mooredFor = 0;
          released = !pushed;
          pushing = 0;
        }
        // Someone who drifts back to the jetty they have just left may tie up again.
        if (leaving && !pushed && Math.hypot(vx, vz) < 0.5) leaving = null;
      }
      settle(dt, time);
      layWake(dt, time);
    },
  };
  ferry.reset();
  settle(0.016, 0);
  return ferry;
}

/** A slatted crate heaped with oranges. One waits on the grove's jetty, one rides on the ferry. */
export function crateOfOranges(surfaces: Surfaces): THREE.Group {
  const wood = new Joiner(0.8);
  for (const y of [0.1, 0.3, 0.5]) {
    for (const side of [-1, 1]) wood.box(1.1, 0.14, 0.05, 0xc79a62, { y, z: side * 0.38 }).box(0.05, 0.14, 0.76, 0xb98a55, { x: side * 0.55, y });
  }
  wood.box(1.1, 0.05, 0.78, 0x9a7044, { y: 0.03 });
  const fruit = new Joiner(1);
  for (let i = 0; i < 15; i += 1) fruit.ball(0.14, i % 4 ? 0xff8c1e : 0xffa534, { x: -0.4 + (i % 5) * 0.2, y: 0.5 + (i % 3) * 0.05, z: -0.22 + Math.floor(i / 5) * 0.22 }, 9);
  for (let i = 0; i < 4; i += 1) fruit.ball(0.14, 0xff8c1e, { x: -0.25 + i * 0.17, y: 0.7, z: i % 2 ? 0.08 : -0.08 }, 9);
  const g = new THREE.Group();
  g.add(wood.mesh(surfaces.wood), fruit.mesh(surfaces.cloth));
  return g;
}
