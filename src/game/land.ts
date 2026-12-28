// The shore around the bay: hills, trees, the four landings and what stands on them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Joiner, hipRoof } from './joiner';
import { clamp, fbm, lerp, makeRng, smooth } from './maths';
import { DECK_Y, FAR_ISLES, GROVE, ISLET, JETTIES, JETTY_LENGTH, type Jetty, LIGHT, POSTS, QUAY, RAFT, ROCK, SHRINE, heightAt, mouth, swell } from './places';
import { type Yard, broadTree, clump, groundPatch, house, orangeTree, pineTree, tuft } from './shapes';
import type { Surfaces } from './surfaces';
import { buildHamlets, dressMarket } from './town';

export interface Land {
  /** Where the keeper stands. */
  keeper: THREE.Vector3;
  /** Chimneys with a fire under them. */
  chimneys: THREE.Vector3[];
  /** `beam` is how brightly the lighthouse burns, 0 to 1. */
  update(dt: number, time: number, night: number, beam: number): void;
}

/** A point on the shelf behind a landing: `along` to its side, `back` inland. */
const behind = (j: Jetty, along: number, back: number): [number, number] =>
  [j.shoreX + j.outX * back - j.outZ * along, j.shoreZ + j.outZ * back + j.outX * along];
/** The turn that makes something look at the middle of the bay. */
const facing = (x: number, z: number): number => Math.atan2(-x, -z);
/** Moves a point in or out until it stands on dry, level ground. */
const onShelf = (x: number, z: number, height: number): [number, number] => {
  const d = Math.hypot(x, z);
  let r = 80;
  while (r < 170 && heightAt((x / d) * r, (z / d) * r) < height) r += 0.5;
  return [(x / d) * r, (z / d) * r];
};

function buildJetties(y: Yard): void {
  const rand = makeRng(77);
  for (const j of JETTIES) {
    const turn = Math.atan2(j.outX, j.outZ);
    y.wood.at(j.endX, 0, j.endZ, turn);
    for (let k = 0; k < JETTY_LENGTH / 0.5 + 3; k += 1) {
      const colour = new THREE.Color(0xa07a50).multiplyScalar(0.82 + rand() * 0.3);
      y.wood.box(2.5 + (rand() - 0.5) * 0.12, 0.12, 0.45, colour, { y: DECK_Y - 0.06, z: 0.2 + k * 0.5, ry: (rand() - 0.5) * 0.02 });
    }
    for (const side of [-1, 1]) {
      y.wood.box(0.16, 0.2, JETTY_LENGTH + 1.4, 0x6e5136, { x: side * 1.05, y: DECK_Y - 0.22, z: JETTY_LENGTH / 2 + 0.6 });
      for (let k = 0; k < 5; k += 1) y.wood.post(0.13, 0.16, 5, 0x5f4731, { x: side * 1.2, y: DECK_Y - 2.35, z: 0.3 + k * 3.4 }, 8);
    }
    y.stone.at(j.shoreX, 0, j.shoreZ, turn).box(4.6, 2, 2.6, 0x9c968c, { y: 0.02, z: 1.4 }).box(3.4, 0.4, 1.2, 0xa8a298, { y: 1.05, z: 2.9 });
  }
}

const BEAM_VERTEX = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying float vAlong;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalMatrix * normal;
  vV = -mv.xyz;
  vAlong = clamp(length(position.xz) / 120.0, 0.0, 1.0);
  gl_Position = projectionMatrix * mv;
}`;
const BEAM_FRAGMENT = /* glsl */ `
uniform float uPower;
varying vec3 vN; varying vec3 vV; varying float vAlong;
void main() {
  float face = abs(dot(normalize(vN), normalize(vV)));
  float body = pow(face, 2.6) * pow(1.0 - vAlong, 1.7) * smoothstep(2.0, 26.0, length(vV));
  gl_FragColor = vec4(vec3(1.0, 0.8, 0.5) * body * uPower, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

type Claim = (x: number, z: number, r: number) => void;

/** The market: two rows of houses round the head of the bay, and stalls with striped awnings. */
function buildMarket(y: Yard, rand: () => number, claim: Claim): THREE.Vector3[] {
  const tops: THREE.Vector3[] = [];
  for (let row = 0; row < 2; row += 1) {
    for (let i = -4; i <= 4; i += 1) {
      const [bx, bz] = behind(QUAY, i * 10.5 + (row ? 5 : 0), 0);
      const [sx, sz] = onShelf(bx, bz, 1.4);
      const d = Math.hypot(sx, sz);
      const back = 6.5 + row * 10 + rand() * 1.5;
      const x = sx + (sx / d) * back;
      const z = sz + (sz / d) * back;
      if (row === 0 && i === 0) continue;
      tops.push(house(y, x, z, facing(x, z) + (rand() - 0.5) * 0.12, 5.6 + rand() * 2.4, 4.6 + rand(), rand() > 0.45 ? 2 : 1, rand));
      claim(x, z, 5.5);
    }
  }
  for (const side of [-1, 1]) {
    for (let k = 0; k < 2; k += 1) {
      const [x, z] = behind(QUAY, side * (5.2 + k * 4), 4.6 + k * 0.4);
      const g = heightAt(x, z);
      const f = facing(x, z);
      y.wood.at(x, g, z, f).box(2.6, 0.9, 1, 0x8a6644, { y: 0.45 });
      for (const a of [-1, 1]) for (const b of [-1, 1]) y.wood.box(0.1, 2.3, 0.1, 0x6a4c32, { x: a * 1.25, y: 1.15, z: b * 0.7 });
      y.cloth.at(x, g, z, f);
      for (let s = 0; s < 6; s += 1) y.cloth.box(0.48, 0.05, 1.9, s % 2 ? 0xf2e6d0 : side > 0 ? 0xb8443a : 0x3a6a7a, { x: -1.2 + s * 0.48, y: 2.3, z: 0.1, rx: 0.22 });
      for (let s = 0; s < 12; s += 1) y.cloth.ball(0.13, s % 3 ? (k ? 0xe07a2a : 0xa8b84a) : 0xc8453a, { x: -1.05 + (s % 6) * 0.42, y: 1, z: -0.2 + Math.floor(s / 6) * 0.4 }, 7);
      claim(x, z, 2.4);
    }
  }
  return tops;
}

/** The grove: a store house by the water and stacked crates. The trees are planted with the others. */
function buildGrove(y: Yard, rand: () => number, claim: Claim): void {
  const [x, z] = behind(GROVE, 9, 7);
  house(y, x, z, facing(x, z), 6.4, 4.8, 1, rand);
  claim(x, z, 5.5);
  const [cx, cz] = behind(GROVE, -3.6, 3.4);
  y.wood.at(cx, heightAt(cx, cz), cz, 0.4);
  for (let k = 0; k < 4; k += 1) y.wood.box(1, 0.6, 0.8, 0xb98a55, { x: (k % 2) * 1.15, y: 0.3 + Math.floor(k / 2) * 0.62, z: Math.floor(k / 2) * 0.1 });
  claim(cx, cz, 2);
}

/** The shrine: a red gate standing in the water, stone steps, two stone lanterns and a small hall. */
function buildShrine(y: Yard, claim: Claim): void {
  const [gx, gz] = behind(SHRINE, 17, -16);
  const f = facing(gx, gz);
  const red = 0xc23d2a;
  const black = 0x2c2a2a;
  y.wood.at(gx, 0, gz, f);
  for (const side of [-1, 1]) {
    y.wood.post(0.34, 0.42, 9.6, red, { x: side * 2.7, y: 1.6, rz: side * 0.035 }, 12).post(0.5, 0.56, 1.4, black, { x: side * 2.78, y: -0.2 }, 12);
    POSTS.push({ x: gx + Math.cos(f) * side * 2.75, z: gz - Math.sin(f) * side * 2.75, r: 0.6 });
  }
  y.wood.box(7.4, 0.42, 0.5, red, { y: 4.7 }).box(8.8, 0.5, 0.72, red, { y: 6.25 }).box(9.4, 0.26, 0.92, black, { y: 6.62 }).box(0.5, 1.2, 0.3, black, { y: 5.45 });
  for (let k = 0; k < 9; k += 1) {
    const [x, z] = behind(SHRINE, 0, 5 + k * 1.1);
    y.stone.at(x, Math.max(heightAt(x, z), 1.3 + k * 0.26), z, facing(x, z)).box(3.6, 0.5, 1.2, 0xa39d92);
  }
  const [hx, hz] = behind(SHRINE, 0, 18.5);
  const hy = Math.max(heightAt(hx, hz), 3.6);
  const hf = facing(hx, hz);
  y.stone.at(hx, hy, hz, hf).box(9.4, 2.4, 8, 0x98928a, { y: -0.9 });
  y.wood.at(hx, hy, hz, hf);
  for (const a of [-1, -0.33, 0.33, 1]) for (const b of [-1, 1]) y.wood.post(0.18, 0.2, 2.8, red, { x: a * 3.3, y: 1.7, z: b * 2.6 }, 10);
  y.plaster.at(hx, hy, hz, hf).box(5.4, 2.6, 4, 0xe8dcc6, { y: 1.6 });
  y.pane.at(hx, hy, hz, hf);
  for (const a of [-1.5, 0, 1.5]) y.pane.box(1.3, 1.7, 0.08, 0xffffff, { x: a, y: 1.5, z: 2.04 });
  y.roof.at(hx, hy, hz, hf).add(hipRoof(10, 8.6, 1.1, 6), 0x3d5a58, { y: 3.05 }).add(hipRoof(6.4, 4.4, 2, 4.4), 0x3d5a58, { y: 3.7 });
  claim(hx, hz, 7);
  claim(hx - SHRINE.outX * 8, hz - SHRINE.outZ * 8, 5);
  for (const side of [-1, 1]) {
    const [lx, lz] = behind(SHRINE, side * 3, 5.5);
    const ly = heightAt(lx, lz);
    y.stone.at(lx, ly, lz).post(0.2, 0.34, 1.2, 0x9a958c, { y: 0.6 }, 8).box(0.7, 0.5, 0.7, 0xaaa49a, { y: 1.45 }).post(0.05, 0.62, 0.4, 0x8f8a82, { y: 1.9 }, 6);
    y.pane.at(lx, ly, lz).box(0.42, 0.34, 0.74, 0xffffff, { y: 1.45 }).box(0.74, 0.34, 0.42, 0xffffff, { y: 1.45 });
  }
}

/** The lighthouse, white with one red band, and the keeper's hut. Returns the lamp room. */
function buildLighthouse(y: Yard, rand: () => number): THREE.Vector3 {
  const x = ROCK.x + LIGHT.outX * 2;
  const z = ROCK.z + LIGHT.outZ * 2;
  const g = heightAt(x, z);
  const iron = 0x3a3f46;
  const n = 22;
  y.stone.at(x, g, z).post(2.6, 3, 1.6, 0x8d887f, {}, n);
  y.plaster.at(x, g, z).post(1.9, 2.25, 4.4, 0xf3eee2, { y: 2.9 }, n).post(1.62, 1.9, 3.6, 0xc14a38, { y: 6.9 }, n).post(1.36, 1.62, 3.6, 0xf3eee2, { y: 10.5 }, n);
  y.wood.at(x, g, z).post(2.1, 1.7, 0.34, iron, { y: 12.4 }, n).post(1.35, 1.35, 0.2, iron, { y: 15.35 }, n).post(0.12, 1.5, 1.1, 0xa83c32, { y: 15.95 }, n).ball(0.2, iron, { y: 16.6 }, 8);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    y.wood.box(0.06, 0.9, 0.06, iron, { x: Math.cos(a) * 1.98, y: 13, z: Math.sin(a) * 1.98 });
    if (i % 2 === 0) y.wood.box(0.09, 2.7, 0.09, iron, { x: Math.cos(a) * 1.2, y: 14, z: Math.sin(a) * 1.2 });
  }
  y.wood.add(new THREE.TorusGeometry(1.98, 0.045, 6, 36), iron, { y: 13.45, rx: Math.PI / 2 });
  const f = Math.atan2(-LIGHT.outX, -LIGHT.outZ);
  y.pane.at(x, g, z, f).box(0.7, 1, 0.1, 0xffffff, { y: 5.2, z: 1.98 }).box(0.6, 0.9, 0.1, 0xffffff, { y: 9.6, z: 1.62 });
  y.wood.at(x, g, z, f).box(1.2, 2, 0.2, 0x4a3524, { y: 1.8, z: 2.32 });
  house(y, ROCK.x + LIGHT.outZ * 7, ROCK.z - LIGHT.outX * 7, f - 0.4, 4.4, 3.6, 1, rand);
  return new THREE.Vector3(x, g + 14.1, z);
}

interface Tree { x: number; z: number; s: number }

/** The bay is planted in slices, so that what lies behind the eye is not drawn. */
const SLICES = 10;
const sliceOf = (x: number, z: number): number => Math.min(SLICES - 1, Math.floor(((Math.atan2(z, x) + Math.PI) / (Math.PI * 2)) * SLICES));

/** Seasons for the round trees: greens, and the reds and golds of late autumn. */
const SEASONS = [0x6f9a44, 0x86a04a, 0xc9963a, 0xc4602e, 0xa83c2c, 0xd9a84a].map((c) => new THREE.Color(c));

function plant(kit: Kit, scene: THREE.Scene, tree: (detail?: number) => THREE.BufferGeometry, look: THREE.Material, trees: Tree[], rand: () => number, seasons = false): void {
  // Near the water they cast shadows; the far woods do not need to, and are cut more simply.
  const shapes = [tree(kit.quality === 'high' ? 2 : 1), tree(1), tree(0)];
  for (let lot = 0; lot < SLICES * 3; lot += 1) {
    const band = lot % 3;
    const near = band === 0;
    const some = trees.filter((t) => { const d = Math.hypot(t.x, t.z); return (d < 142 ? 0 : d < 178 ? 1 : 2) === band && sliceOf(t.x, t.z) === Math.floor(lot / 3); });
    if (some.length === 0) continue;
    const shape = shapes[band];
    const mesh = new THREE.InstancedMesh(shape, look, some.length);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const tint = new THREE.Color();
    some.forEach((t, i) => {
      e.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      m.compose(new THREE.Vector3(t.x, heightAt(t.x, t.z) - 0.15, t.z), q.setFromEuler(e), new THREE.Vector3(t.s, t.s * (0.9 + rand() * 0.25), t.s));
      mesh.setMatrixAt(i, m);
      const l = 0.82 + rand() * 0.36;
      tint.setRGB(l * (0.95 + rand() * 0.2), l, l * 0.92);
      // Neighbours turn together, so the colours lie on the hill in drifts.
      if (seasons) tint.multiply(SEASONS[Math.floor(clamp(fbm(t.x * 0.024 + 40, t.z * 0.024) * 1.7 - 0.35 + (rand() - 0.5) * 0.3, 0, 0.99) * SEASONS.length)]);
      mesh.setColorAt(i, tint);
    });
    mesh.castShadow = near;
    mesh.receiveShadow = near;
    scene.add(mesh);
  }
}

/** Grass, flowers and reeds near the water. They cast nothing and are left out of the mirror. */
function sow(kit: Kit, scene: THREE.Scene, surfaces: Surfaces, isFree: (x: number, z: number, r: number) => boolean): void {
  const rand = makeRng(606);
  const most = kit.quality === 'low' ? 500 : kit.quality === 'medium' ? 900 : 1300;
  for (const flowers of [false, true]) {
    const count = flowers ? Math.floor(most * 0.28) : most;
    const shape = tuft(flowers);
    const beds: Array<Array<{ m: THREE.Matrix4; c: THREE.Color }>> = Array.from({ length: SLICES }, () => []);
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    let n = 0;
    for (let tries = 0; tries < count * 14 && n < count; tries += 1) {
      const a = rand() * Math.PI * 2;
      const r = 84 + rand() * rand() * 62;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const h = heightAt(x, z);
      const reed = !flowers && h > -0.5 && h < 0.25 && noiseAt(x, z) > 0.56;
      if (!reed && (h < 1.32 || h > 16 || noiseAt(x, z) < 0.42)) continue;
      if (mouth(x, z) > 0.3 || !isFree(x, z, 0.1)) continue;
      const s = reed ? 0.9 + rand() * 0.5 : 0.7 + rand() * 0.75;
      const m = new THREE.Matrix4().compose(new THREE.Vector3(x, h - 0.1, z), q.setFromEuler(e.set(0, rand() * 6, 0)), new THREE.Vector3(s, reed ? s * 2.3 : s, s));
      const l = 0.7 + rand() * 0.4;
      beds[sliceOf(x, z)].push({ m, c: new THREE.Color(l * (reed ? 1.1 : 0.72), l * (reed ? 0.95 : 0.82), l * 0.6) });
      n += 1;
    }
    for (const bed of beds) {
      if (bed.length === 0) continue;
      const mesh = new THREE.InstancedMesh(shape, surfaces.leaf, bed.length);
      bed.forEach(({ m, c }, i) => { mesh.setMatrixAt(i, m); mesh.setColorAt(i, c); });
      mesh.receiveShadow = true;
      mesh.layers.set(1);
      scene.add(mesh);
    }
  }
}
const noiseAt = (x: number, z: number): number => fbm(x * 0.08 + 50, z * 0.08);

/** A soft dark place on the ground: x, z, half its width and depth, and its turn. */
type Shade = [number, number, number, number, number];

/** What stands on the ground darkens the ground it stands on, at every quality and at every hour. */
function layShades(scene: THREE.Scene, surfaces: Surfaces, shades: Shade[]): void {
  const g = new THREE.PlaneGeometry(2, 2);
  g.rotateX(-Math.PI / 2);
  const look = new THREE.MeshBasicMaterial({ map: surfaces.spot, color: 0x05060a, transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -30 });
  const mesh = new THREE.InstancedMesh(g, look, shades.length);
  const m = new THREE.Matrix4();
  const up = new THREE.Vector3(0, 1, 0);
  const n = new THREE.Vector3();
  const tilt = new THREE.Quaternion();
  const spin = new THREE.Quaternion();
  shades.forEach(([x, z, w, d, turn], i) => {
    n.set(heightAt(x - 1, z) - heightAt(x + 1, z), 2, heightAt(x, z - 1) - heightAt(x, z + 1)).normalize();
    m.compose(new THREE.Vector3(x, heightAt(x, z) + 0.12, z), tilt.setFromUnitVectors(up, n).multiply(spin.setFromAxisAngle(up, turn)), new THREE.Vector3(w, 1, d));
    mesh.setMatrixAt(i, m);
  });
  mesh.frustumCulled = false;
  mesh.layers.set(1);
  scene.add(mesh);
}

/** Small boats tied up by the market and the grove. */
function buildSkiffs(scene: THREE.Scene, surfaces: Surfaces, rand: () => number): Array<{ mesh: THREE.Mesh; x: number; z: number }> {
  const berths: Array<[Jetty, number, number, number]> = [[QUAY, -15, -8, 0x3f6f78], [QUAY, 14, -7, 0xa85a3c], [QUAY, 21, -9, 0xd8c79a], [GROVE, 13, -8, 0x5a7a4a], [GROVE, -14, -8, 0x7a4a5a]];
  return berths.map(([jetty, along, back, paint]) => {
    const [x, z] = behind(jetty, along, back);
    const j = new Joiner(0.5);
    j.add(new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), paint, { y: 0.55, sx: 0.85, sy: 0.8, sz: 2.4 });
    j.add(new THREE.CircleGeometry(1, 20), 0x9a7650, { y: 0.4, rx: -Math.PI / 2, sx: 0.8, sy: 2.3 });
    j.add(new THREE.TorusGeometry(1, 0.06, 6, 28), 0xe8dcc0, { y: 0.56, rx: Math.PI / 2, sx: 0.85, sy: 2.4 });
    j.box(1.4, 0.1, 0.4, 0x7a5a3c, { y: 0.6, z: -0.6 }).box(1.3, 0.1, 0.4, 0x7a5a3c, { y: 0.6, z: 0.8 });
    const mesh = j.mesh(surfaces.wood);
    mesh.rotation.y = rand() * Math.PI;
    scene.add(mesh);
    POSTS.push({ x, z, r: 1.6 });
    return { mesh, x, z };
  });
}

export function makeLand(kit: Kit, scene: THREE.Scene, surfaces: Surfaces): Land {
  const rand = makeRng(2024);
  const patches = [groundPatch(0, 0, 84, 420, 46, 220), groundPatch(ROCK.x, ROCK.z, 0, 20, 16, 44), groundPatch(ISLET.x, ISLET.z, 0, 12, 12, 32),
    ...FAR_ISLES.map((f) => groundPatch(f.x, f.z, 0, f.r, 14, 36))];
  for (const g of patches) {
    const m = new THREE.Mesh(g, surfaces.ground);
    m.receiveShadow = true;
    scene.add(m);
  }

  const taken: Array<[number, number, number]> = JETTIES.map((j): [number, number, number] => [j.shoreX + j.outX * 3, j.shoreZ + j.outZ * 3, 4]);
  const claim: Claim = (x, z, r) => { taken.push([x, z, r]); };
  const isFree = (x: number, z: number, r: number): boolean => taken.every(([a, b, c]) => Math.hypot(x - a, z - b) > r + c);

  const yard: Yard = { wood: new Joiner(0.5), plaster: new Joiner(0.4), roof: new Joiner(0.6), stone: new Joiner(0.35), rock: new Joiner(0.3), cloth: new Joiner(1), pane: new Joiner(0) };
  buildJetties(yard);
  const chimneys = buildMarket(yard, rand, claim);
  dressMarket(yard);
  buildGrove(yard, rand, claim);
  buildShrine(yard, claim);
  const lamp = buildLighthouse(yard, rand);
  const hamlets = buildHamlets(kit, yard, claim, isFree);
  const shades: Shade[] = taken.filter(([, , r]) => r >= 5.5).map(([x, z, r]): Shade => [x, z, r * 1.05, r * 0.95, facing(x, z)]);
  // The raft the fireworks go up from.
  yard.wood.at(RAFT.x, 0, RAFT.z, 0.3).box(6, 0.5, 4.4, 0x7a5a3c, { y: 0.25 });
  for (let k = 0; k < 8; k += 1) yard.wood.post(0.2, 0.2, 1.2, 0x3c3a40, { x: -2.2 + (k % 4) * 1.45, y: 1, z: k < 4 ? -0.8 : 0.9 }, 8);

  // Boulders along the water's edge: on the rock, on the islet, and round the bay.
  yard.rock.at(0, 0, 0);
  const rims: Array<[number, number, number, number]> = [[ROCK.x, ROCK.z, 1, 28], [ISLET.x, ISLET.z, 1, 14], [0, 0, 84, 90]];
  for (const [cx, cz, inner, count] of rims) {
    for (let i = 0; i < count; i += 1) {
      const a = rand() * Math.PI * 2;
      const dx = Math.cos(a);
      const dz = Math.sin(a);
      const seaward = inner > 1;
      let r = inner;
      while (r < 140 && (heightAt(cx + dx * r, cz + dz * r) > -0.1) !== seaward) r += 0.5;
      const x = cx + dx * r;
      const z = cz + dz * r;
      if (r >= 140 || (seaward && mouth(x, z) > 0.4) || !isFree(x, z, 2)) continue;
      const big = 0.5 + rand() * 1.3;
      yard.rock.at(x, heightAt(x, z), z, rand() * 6).add(clump(big, i, big > 1.1 ? 2 : 1), 0x8f8a80, { sy: 0.8 });
      if (heightAt(x, z) > 0.2) shades.push([x, z, big * 1.5, big * 1.5, 0]);
    }
  }
  scene.add(yard.wood.mesh(surfaces.wood), yard.plaster.mesh(surfaces.plaster), yard.roof.mesh(surfaces.roof), yard.stone.mesh(surfaces.stone), yard.rock.mesh(surfaces.rock), yard.cloth.mesh(surfaces.cloth), yard.pane.mesh(surfaces.pane, false));

  // Orange trees in rows behind the grove, pines everywhere else.
  const oranges: Tree[] = [];
  const pines: Tree[] = [];
  const broad: Tree[] = [];
  for (let r = 0; r < 5; r += 1) {
    for (let i = -5; i <= 5; i += 1) {
      const [x, z] = behind(GROVE, i * 5.4 + (r % 2) * 2.6, 11 + r * 6);
      if (isFree(x, z, 1.5) && heightAt(x, z) > 1.3) { oranges.push({ x, z, s: 0.9 + rand() * 0.35 }); claim(x, z, 2); }
    }
  }
  const pine = (x: number, z: number, s: number): void => {
    const h = heightAt(x, z);
    if (h < 1.35 || h > 40 || !isFree(x, z, 1.2)) return;
    pines.push({ x, z, s });
    claim(x, z, 1);
  };
  for (let i = 0; i < 70; i += 1) {
    const [x, z] = behind(SHRINE, (rand() - 0.5) * 66, 6 + rand() * 44);
    pine(x, z, 0.9 + rand() * 0.8);
  }
  for (let i = 0; i < 9; i += 1) pine(ISLET.x + (rand() - 0.5) * 7, ISLET.z + (rand() - 0.5) * 7, 0.8 + rand() * 0.7);
  const wild = kit.quality === 'low' ? 320 : 640;
  for (let i = 0; i < wild; i += 1) {
    const a = rand() * Math.PI * 2;
    const r = 112 + Math.pow(rand(), 0.8) * 125;
    if (fbm(Math.cos(a) * r * 0.03, Math.sin(a) * r * 0.03) > 0.42) pine(Math.cos(a) * r, Math.sin(a) * r, 1 + rand() * 1.1);
  }
  // Woods of round trees fill the hollows the pines leave.
  const woods = kit.quality === 'low' ? 700 : 1500;
  const most = kit.quality === 'low' ? 120 : 280;
  for (let i = 0; i < woods && broad.length < most; i += 1) {
    const a = rand() * Math.PI * 2;
    const r = 106 + Math.pow(rand(), 1.3) * 110;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const h = heightAt(x, z);
    if (h < 1.6 || h > 34 || fbm(x * 0.034 + 20, z * 0.034) < 0.5 || !isFree(x, z, 1.4)) continue;
    broad.push({ x, z, s: 0.9 + rand() * 0.8 });
    claim(x, z, 1.1);
  }
  for (const isle of FAR_ISLES) {
    for (let i = 0; i < 44; i += 1) {
      const x = isle.x + (rand() - 0.5) * isle.r * 1.5;
      const z = isle.z + (rand() - 0.5) * isle.r * 1.5;
      if (heightAt(x, z) > 3) pines.push({ x, z, s: 1.6 + rand() * 1.4 });
    }
  }
  plant(kit, scene, pineTree, surfaces.leaf, pines, rand);
  plant(kit, scene, broadTree, surfaces.leaf, broad, rand, true);
  for (const t of [...pines, ...broad, ...oranges]) if (Math.hypot(t.x, t.z) < 175) shades.push([t.x, t.z, t.s * 1.6, t.s * 1.6, 0]);
  layShades(scene, surfaces, shades);
  sow(kit, scene, surfaces, isFree);
  plant(kit, scene, () => orangeTree(), surfaces.leaf, oranges, rand);
  const skiffs = buildSkiffs(scene, surfaces, rand);

  // The lamp and its two beams.
  const lens = new THREE.MeshStandardMaterial({ color: 0xfff0cc, map: surfaces.paper.map, emissive: 0xffdf9a, emissiveIntensity: 0, roughness: 0.2 });
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.72, 18, 12), lens);
  glass.position.copy(lamp);
  // Light in the air: brightest along its middle and near the lamp, with no edge to it.
  const cone = new THREE.CylinderGeometry(0.42, 7.5, 120, 72, 6, true);
  cone.translate(0, -60, 0);
  cone.rotateX(-Math.PI / 2 + 0.035);
  const beamPower = { value: 0 };
  const beamLook = new THREE.ShaderMaterial({ uniforms: { uPower: beamPower }, vertexShader: BEAM_VERTEX, fragmentShader: BEAM_FRAGMENT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const beams = new THREE.Group();
  for (const flip of [0, Math.PI]) {
    const m = new THREE.Mesh(cone, beamLook);
    m.rotation.y = flip;
    beams.add(m);
  }
  beams.position.copy(lamp);
  scene.add(glass, beams);

  const keeper = new THREE.Vector3(LIGHT.shoreX + LIGHT.outX * 1.6 + LIGHT.outZ * 1.7, 1.02, LIGHT.shoreZ + LIGHT.outZ * 1.6 - LIGHT.outX * 1.7);

  return {
    keeper,
    chimneys: [...chimneys.filter((_c, i) => i % 3 === 0), ...hamlets.filter((_c, i) => i % 3 === 0)],
    update(dt, time, night, beam) {
      surfaces.pane.emissiveIntensity = lerp(0.05, 1.45, smooth(0, 0.5, night));
      // The lamp flashes as a beam crosses the eye.
      lens.emissiveIntensity = beam * 4.2;
      beamPower.value = beam * 0.4 * clamp(0.15 + night * 1.2, 0, 1);
      beams.visible = beam > 0.01;
      beams.rotation.y += dt * 0.32;
      for (const s of skiffs) {
        s.mesh.position.set(s.x, swell(s.x, s.z, time) - 0.12, s.z);
        s.mesh.rotation.z = Math.sin(time * 0.9 + s.x) * 0.05;
      }
    },
  };
}
