// The paper lanterns: five on a string at each jetty, twelve afloat in the bay, and
// the big one at Market Quay that is always the last to be lit.
import * as THREE from 'three';
import { Joiner } from './joiner';
import type { Ferry } from './ferry';
import { clamp, ease, makeRng } from './maths';
import { DECK_Y, FLOATS, JETTIES, type Jetty, QUAY, swell } from './places';
import type { Sparks } from './sparks';
import type { Surfaces } from './surfaces';

export interface Lantern {
  kind: 'string' | 'float' | 'last';
  jetty: Jetty | null;
  x: number; y: number; z: number;
  lit: boolean;
}

export interface Lanterns {
  readonly all: readonly Lantern[];
  readonly lit: number;
  readonly total: number;
  readonly last: Lantern;
  /** The nearest unlit floating lantern within reach, if any. */
  within(x: number, z: number, reach: number): Lantern | null;
  /** The nearest dark lantern anywhere in the harbour, the last one left out. */
  darkNear(x: number, z: number): Lantern | null;
  /** Lights one. With a place to come from, a flame flies over from there first. */
  light(l: Lantern, from?: THREE.Vector3): void;
  /** The next unlit lantern on a jetty's string. */
  nextOn(j: Jetty): Lantern | null;
  /** Lights or darkens them all at once, for the title screen and for a new day. */
  setAll(lit: boolean): void;
  /** `touched` hears of a floating lantern the ferry has just nudged aside. */
  update(dt: number, time: number, night: number, ferry: Ferry, touched: (l: Lantern) => void): void;
}

const PAPERS = [0xffb060, 0xff8a4a, 0xffc878, 0xff6e52, 0xffa86a];

interface Hung { l: Lantern; mesh: THREE.Mesh; look: THREE.MeshStandardMaterial; glow: number; delay: number; phase: number; dir: number; sx: number; sz: number; tilt: number; touching: boolean }

export function makeLanterns(scene: THREE.Scene, surfaces: Surfaces, sparks: Sparks): Lanterns {
  const rand = makeRng(9);
  const hung: Hung[] = [];
  // Round paper with a dark ring at the top and bottom, on a short tassel.
  const belly = new THREE.LatheGeometry([[0.13, -0.42], [0.27, -0.34], [0.38, -0.16], [0.41, 0], [0.38, 0.16], [0.27, 0.34], [0.13, 0.42]].map(([r, y]) => new THREE.Vector2(r, y)), 18);
  const square = new THREE.BoxGeometry(0.74, 0.86, 0.74);
  const frames = new Joiner(1);
  const posts = new Joiner(0.5);
  const hang = (kind: Lantern['kind'], jetty: Jetty | null, x: number, y: number, z: number, size: number): void => {
    const tint = kind === 'last' ? 0xffc070 : PAPERS[Math.floor(rand() * PAPERS.length)];
    const look = surfaces.paper.clone();
    look.color.setHex(tint).lerp(new THREE.Color(0xffffff), 0.35);
    look.emissive.setHex(tint).lerp(new THREE.Color(0xff7a20), 0.35);
    const mesh = new THREE.Mesh(kind === 'float' ? square : belly, look);
    mesh.scale.setScalar(size);
    mesh.castShadow = true;
    mesh.position.set(x, y, z);
    scene.add(mesh);
    if (kind !== 'float') {
      const dark = 0x2a1c14;
      frames.at(x, y, z).post(0.15 * size, 0.15 * size, 0.08 * size, dark, { y: 0.44 * size }).post(0.15 * size, 0.15 * size, 0.08 * size, dark, { y: -0.44 * size });
      frames.post(0.012, 0.03 * size, 0.3 * size, 0xb03a2c, { y: -0.62 * size }, 6);
    }
    hung.push({ l: { kind, jetty, x, y, z, lit: false }, mesh, look, glow: 0, delay: 0, phase: rand() * 9, dir: rand() * 6, sx: 0, sz: 0, tilt: 0, touching: false });
  };

  for (const j of JETTIES) {
    const turn = Math.atan2(j.outX, j.outZ);
    const high = DECK_Y + 3.1;
    posts.at(j.endX, 0, j.endZ, turn);
    const ends = [0.9, 7.6, 14.3];
    // Local +x of the jetty, in the world, is (outZ, -outX).
    for (const z of ends) posts.post(0.06, 0.09, 4.4, 0x5f4731, { x: 1.42, y: DECK_Y + 1, z }, 8).box(0.5, 0.06, 0.06, 0x5f4731, { x: 1.22, y: high + 0.06, z });
    const sag = (along: number): number => {
      const first = along < ends[1];
      const u = first ? (along - ends[0]) / (ends[1] - ends[0]) : (along - ends[1]) / (ends[2] - ends[1]);
      return high - 0.75 * 4 * u * (1 - u);
    };
    for (let k = 0; k < 28; k += 1) {
      const a = ends[0] + (k / 28) * (ends[2] - ends[0]);
      const b = ends[0] + ((k + 1) / 28) * (ends[2] - ends[0]);
      const drop = sag(b) - sag(a);
      posts.box(0.025, 0.025, Math.hypot(b - a, drop) + 0.02, 0x2a2018, { x: 1.05, y: (sag(a) + sag(b)) / 2, z: (a + b) / 2, rx: -Math.atan2(drop, b - a) });
    }
    for (const along of [2.6, 5.2, 9, 11, 13]) {
      hang('string', j, j.endX + j.outX * along + j.outZ * 1.05, sag(along) - 0.52, j.endZ + j.outZ * along - j.outX * 1.05, 0.86);
    }
  }
  for (const f of FLOATS) hang('float', null, f.x, 0.8, f.z, 1);
  // The last one: large, on a crook of its own at the end of Market Quay.
  {
    const j = QUAY;
    const side = -1.42;
    posts.at(j.endX, 0, j.endZ, Math.atan2(j.outX, j.outZ));
    posts.post(0.09, 0.13, 6.4, 0x4c3524, { x: side, y: DECK_Y + 1.9, z: 0.7 }, 10).box(0.12, 0.12, 1.9, 0x4c3524, { x: side, y: DECK_Y + 4.9, z: -0.1 }).box(0.09, 0.09, 1.1, 0x4c3524, { x: side, y: DECK_Y + 4.5, z: 0.3, rx: -0.8 });
    const along = -0.85;
    hang('last', j, j.endX + j.outX * along + j.outZ * side, DECK_Y + 3.85, j.endZ + j.outZ * along - j.outX * side, 1.7);
  }
  scene.add(posts.mesh(surfaces.wood), frames.mesh(surfaces.wood));

  // The small rafts under the floating lanterns.
  const raftShape = new Joiner(0.8).box(1.3, 0.14, 1.3, 0x8a6644, { y: -0.52 }).box(0.86, 0.07, 0.86, 0x4c3524, { y: -0.42 }).box(0.86, 0.07, 0.86, 0x4c3524, { y: 0.44 });
  for (const a of [-1, 1]) for (const b of [-1, 1]) raftShape.box(0.07, 0.9, 0.07, 0x4c3524, { x: a * 0.39, z: b * 0.39 });
  const rafts = hung.filter((h) => h.l.kind === 'float');
  const raftMesh = new THREE.InstancedMesh(raftShape.geometry(), surfaces.wood, rafts.length);
  raftMesh.castShadow = true;
  raftMesh.frustumCulled = false;
  scene.add(raftMesh);

  // One real light at each jetty, brighter as its string fills up. The rest is glow and reflection.
  const pools = JETTIES.map((j) => {
    const p = new THREE.PointLight(0xffa050, 0, 34, 1.5);
    p.position.set(j.endX + j.outX * 6 + j.outZ * 0.4, DECK_Y + 2.7, j.endZ + j.outZ * 6 - j.outX * 0.4);
    scene.add(p);
    return { p, j };
  });

  const flame = new THREE.Color(0xffa850).multiplyScalar(2.4);
  const matrix = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const one = new THREE.Vector3(1, 1, 1);
  const at = new THREE.Vector3();
  const push = { x: 0, z: 0 };
  const lastHung = hung[hung.length - 1];
  const list = hung.map((h) => h.l);

  return {
    all: list,
    last: lastHung.l,
    total: hung.length,
    get lit() { return hung.reduce((n, h) => n + (h.l.lit ? 1 : 0), 0); },
    within(x, z, reach) {
      let best: Lantern | null = null;
      let nearest = reach;
      for (const h of hung) {
        if (h.l.lit || h.l.kind !== 'float') continue;
        const d = Math.hypot(h.l.x - x, h.l.z - z);
        if (d < nearest) { nearest = d; best = h.l; }
      }
      return best;
    },
    darkNear(x, z) {
      let best: Lantern | null = null;
      let nearest = Infinity;
      for (const { l } of hung) {
        const d = Math.hypot(l.x - x, l.z - z);
        if (!l.lit && l.kind !== 'last' && d < nearest) { nearest = d; best = l; }
      }
      return best;
    },
    light(l, from) {
      const h = hung.find((one2) => one2.l === l);
      if (!h || l.lit) return;
      l.lit = true;
      if (!from) return;
      // The flame crosses in a low arc and arrives as the paper begins to glow.
      const t = clamp(Math.hypot(l.x - from.x, l.z - from.z) / 34, 0.55, 2);
      h.delay = t;
      for (let i = 0; i < 16; i += 1) {
        const life = t + i * 0.012;
        const s = 0.35 * (i / 16);
        sparks.add(from.x, from.y, from.z, (l.x - from.x) / t + (Math.random() - 0.5) * s * 3, (l.y - from.y) / t + 5 * t + (Math.random() - 0.5) * s * 3, (l.z - from.z) / t + (Math.random() - 0.5) * s * 3, flame, life, 0.5 - i * 0.02, 10, 0);
      }
    },
    nextOn: (j) => list.find((l) => l.kind === 'string' && l.jetty === j && !l.lit) ?? null,
    setAll(lit) {
      for (const h of hung) { h.l.lit = lit; h.glow = lit ? 1 : 0; h.delay = 0; h.sx = 0; h.sz = 0; h.tilt = 0; h.touching = false; }
    },
    update(dt, time, night, ferry, touched) {
      hung.forEach((h) => {
        if (h.delay > 0) h.delay -= dt;
        else h.glow += ((h.l.lit ? 1 : 0) - h.glow) * ease(1.7, dt);
        const flicker = 1 + Math.sin(time * 5.1 + h.phase * 3) * 0.05 + Math.sin(time * 11.7 + h.phase) * 0.03;
        h.look.emissiveIntensity = h.glow * flicker * (0.95 + night * (h.l.kind === 'last' ? 1.5 : 1));
        if (h.l.kind !== 'float') h.mesh.rotation.z = Math.sin(time * 0.9 + h.phase) * 0.04;
      });
      rafts.forEach((h, i) => {
        // Nudged by the ferry, a raft slides aside, rocks, and comes back to its mooring.
        const back = ease(0.35, dt);
        h.sx -= h.sx * back;
        h.sz -= h.sz * back;
        const x0 = h.l.x + Math.sin(time * 0.13 + h.dir) * 0.9;
        const z0 = h.l.z + Math.cos(time * 0.11 + h.dir) * 0.9;
        const hit = ferry.clearOf(x0 + h.sx, z0 + h.sz, 0.85, push);
        if (hit) {
          h.sx += push.x; h.sz += push.z;
          if (!h.touching) { h.tilt = clamp(0.12 + Math.abs(ferry.speed) * 0.05, 0, 0.45); touched(h.l); }
        }
        h.touching = hit;
        h.tilt *= Math.exp(-0.8 * dt);
        const rock = Math.sin(time * 5.5) * h.tilt;
        const x = x0 + h.sx;
        const z = z0 + h.sz;
        const y = swell(x, z, time);
        h.l.y = y + 0.72;
        euler.set((swell(x, z + 1, time) - y) * -0.9 + rock, h.dir + Math.sin(time * 0.1 + h.dir) * 0.5, (swell(x + 1, z, time) - y) * 0.9 + rock * 0.7);
        matrix.compose(at.set(x, h.l.y, z), quat.setFromEuler(euler), one);
        raftMesh.setMatrixAt(i, matrix);
        h.mesh.position.copy(at);
        h.mesh.quaternion.copy(quat);
      });
      raftMesh.instanceMatrix.needsUpdate = true;
      for (const { p, j } of pools) {
        let sum = 0;
        for (const h of hung) if (h.l.jetty === j) sum += h.glow * (h.l.kind === 'last' ? 3 : 1);
        p.intensity = sum * 7 * (0.35 + night * 0.65);
      }
    },
  };
}
