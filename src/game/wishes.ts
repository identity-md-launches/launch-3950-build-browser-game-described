// Wishes: small paper boats with a candle, folded by the people of the harbour.
// The pilot sets them down on the water, where they stay lit all night, and night
// lilies open round each one. So where the player floats them is where the bay blooms.
import * as THREE from 'three';
import type { Ferry } from './ferry';
import { Joiner } from './joiner';
import { clamp, ease, lerp, makeRng, smooth } from './maths';
import { heightAt, pushClear, swell } from './places';
import type { Surfaces } from './surfaces';

export interface Spot { x: number; z: number }

export interface Wishes {
  /** Paper boats on the water, oldest first. */
  readonly afloat: readonly Spot[];
  /** Lilies that have opened. */
  readonly flowers: number;
  /** Sets one down: it leaves the hand at `from` and slides away with this push. */
  launch(from: THREE.Vector3, vx: number, vz: number): void;
  /** One already on the water with its lilies open, for the title. */
  place(x: number, z: number): void;
  reset(): void;
  update(dt: number, time: number, night: number, ferry: Ferry): void;
}

const MOST = 26;
const PADS = 8;
const BLOOMS = 3;

/** A folded paper boat: two leaning sides, a raised bow and stern, and the peak in the middle. */
export function paperBoat(): THREE.BufferGeometry {
  const bow = [0, 0.42, 0.78];
  const stern = [0, 0.42, -0.78];
  const keelA = [0, 0, 0.42];
  const keelB = [0, 0, -0.42];
  const port = [-0.34, 0.3, 0];
  const star = [0.34, 0.3, 0];
  const peakA = [0, 0.12, 0.3];
  const peakB = [0, 0.12, -0.3];
  const peak = [0, 0.7, 0];
  const tris = [bow, port, keelA, port, keelB, keelA, port, stern, keelB, bow, keelA, star, keelA, keelB, star, keelB, stern, star, peakA, peak, peakB, peakA, peakB, peak];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(tris.flatMap((p) => [p[2] * 0.6 + 0.5, p[1] * 0.4 + 0.3]), 2));
  g.computeVertexNormals();
  return g;
}

function padShape(): THREE.BufferGeometry {
  const j = new Joiner(0.6);
  // A round leaf with a slice missing, and its rim turned up a little.
  j.add(new THREE.CircleGeometry(1, 16, 0.24, Math.PI * 2 - 0.48), 0x4f8a4c, { rx: -Math.PI / 2 });
  j.add(new THREE.RingGeometry(0.88, 1.03, 16, 1, 0.24, Math.PI * 2 - 0.48), 0x7ab065, { rx: -Math.PI / 2, y: 0.02 });
  return j.geometry();
}

function bloomShape(): THREE.BufferGeometry {
  const j = new Joiner(1);
  for (let ring = 0; ring < 2; ring += 1) {
    const count = ring ? 6 : 9;
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2 + ring * 0.4;
      const lean = ring ? 0.42 : 0.95;
      const r = ring ? 0.13 : 0.27;
      j.add(new THREE.ConeGeometry(0.13, 0.52, 5), ring ? 0xffd2dc : 0xf7f0f4, { x: Math.sin(a) * r, y: ring ? 0.3 : 0.2, z: Math.cos(a) * r, rx: lean, ry: a, sx: 1 });
    }
  }
  j.ball(0.1, 0xffc24a, { y: 0.22 }, 8);
  return j.geometry();
}

interface Boat extends Spot {
  vx: number; vz: number;
  /** Height above the water while it is still being set down. */
  drop: number;
  age: number; turn: number; spin: number; phase: number;
  /** Where its lilies are rooted. */
  homeX: number; homeZ: number; rooted: boolean;
}
interface Leaf { boat: number; angle: number; far: number; size: number; wait: number; turn: number; x: number; z: number; ok: boolean }

export function makeWishes(scene: THREE.Scene, surfaces: Surfaces): Wishes {
  const rand = makeRng(88);
  const paper = surfaces.paper.clone();
  paper.color.set(0xfff4e2);
  paper.emissive.set(0xff9c48);
  paper.side = THREE.DoubleSide;
  const flameLook = surfaces.paper.clone();
  flameLook.color.set(0xffe0a0);
  flameLook.emissive.set(0xffb050);
  flameLook.emissiveIntensity = 3.4;
  const glowLook = new THREE.MeshBasicMaterial({ map: surfaces.spot, color: 0xff9a44, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const padLook = surfaces.leaf.clone();
  padLook.side = THREE.DoubleSide;
  const bloomLook = surfaces.cloth.clone();
  bloomLook.emissive.set(0xff9fc0);

  const crowd = (shape: THREE.BufferGeometry, look: THREE.Material, count: number, casts: boolean): THREE.InstancedMesh => {
    const mesh = new THREE.InstancedMesh(shape, look, count);
    mesh.count = 0;
    mesh.frustumCulled = false;
    mesh.castShadow = casts;
    mesh.receiveShadow = casts;
    scene.add(mesh);
    return mesh;
  };
  const hulls = crowd(paperBoat(), paper, MOST, true);
  const flames = crowd(new THREE.SphereGeometry(0.09, 8, 7), flameLook, MOST, false);
  const disc = new THREE.PlaneGeometry(1, 1);
  disc.rotateX(-Math.PI / 2);
  const glows = crowd(disc, glowLook, MOST, false);
  glows.renderOrder = 3;
  const pads = crowd(padShape(), padLook, MOST * PADS, false);
  pads.receiveShadow = true;
  const blooms = crowd(bloomShape(), bloomLook, MOST * BLOOMS, true);

  let boats: Boat[] = [];
  let leaves: Leaf[] = [];
  let flowers: Leaf[] = [];
  let open = 0;
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const at = new THREE.Vector3();
  const size = new THREE.Vector3();
  const push = { x: 0, z: 0 };

  const add = (x: number, z: number, drop: number, vx: number, vz: number): Boat => {
    if (boats.length >= MOST) {
      // The bay is full of wishes: the oldest has burned down, and its lilies close with it.
      boats.shift();
      leaves = leaves.filter((l) => l.boat > 0);
      flowers = flowers.filter((l) => l.boat > 0);
      for (const l of leaves) l.boat -= 1;
      for (const l of flowers) l.boat -= 1;
    }
    const boat: Boat = { x, z, vx, vz, drop, age: 0, turn: rand() * 6, spin: (rand() - 0.5) * 0.3, phase: rand() * 9, homeX: x, homeZ: z, rooted: false };
    boats.push(boat);
    return boat;
  };
  const root = (b: Boat, index: number): void => {
    b.rooted = true;
    b.homeX = b.x;
    b.homeZ = b.z;
    const begin = rand() * 6;
    const sow = (count: number, near: number, far: number, big: number, wait: number, into: Leaf[]): void => {
      for (let i = 0; i < count; i += 1) {
        const angle = begin + (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.7;
        const out = lerp(near, far, rand());
        const x = b.x + Math.cos(angle) * out;
        const z = b.z + Math.sin(angle) * out;
        pushClear(x, z, 0.7, push);
        into.push({ boat: index, angle, far: out, size: big * (0.75 + rand() * 0.5), wait: wait + i * 0.28 + rand() * 0.3, turn: rand() * 6, x, z, ok: heightAt(x, z) < -1 && push.x === 0 && push.z === 0 });
      }
    };
    sow(PADS, 1.6, 4.3, 0.72, 0, leaves);
    sow(BLOOMS, 1.7, 3.2, 1.05, 1.5, flowers);
  };
  /** How far something has grown, with a little spring at the end. */
  const grown = (age: number): number => {
    const k = clamp(age / 1.5, 0, 1);
    return k <= 0 ? 0 : 1 - Math.pow(1 - k, 3) * Math.cos(k * 5);
  };

  return {
    get afloat() { return boats; },
    get flowers() { return open; },
    launch(from, vx, vz) { add(from.x, from.z, from.y, vx, vz); },
    place(x, z) {
      const b = add(x, z, 0, 0, 0);
      b.age = 30;
      root(b, boats.length - 1);
    },
    reset() {
      boats = []; leaves = []; flowers = []; open = 0;
      for (const mesh of [hulls, flames, glows, pads, blooms]) mesh.count = 0;
    },
    update(dt, time, night, ferry) {
      boats.forEach((b, i) => {
        b.age += dt;
        if (b.drop > 0) b.drop = Math.max(0, b.drop - dt * 2.6);
        const slow = Math.exp(-0.95 * dt);
        b.vx *= slow;
        b.vz *= slow;
        if (!b.rooted && b.age > 2.2) root(b, i);
        if (b.rooted) {
          // Lilies hold it loosely: pushed aside, it comes back to them.
          b.vx += (b.homeX + Math.sin(time * 0.21 + b.phase) * 0.7 - b.x) * 0.35 * dt;
          b.vz += (b.homeZ + Math.cos(time * 0.17 + b.phase) * 0.7 - b.z) * 0.35 * dt;
        }
        b.x += b.vx * dt;
        b.z += b.vz * dt;
        pushClear(b.x, b.z, 0.7, push);
        b.x += push.x; b.z += push.z;
        if (b.age > 1 && ferry.clearOf(b.x, b.z, 0.6, push)) {
          b.x += push.x; b.z += push.z;
          b.vx += push.x * 3; b.vz += push.z * 3;
          b.spin += (rand() - 0.5) * 0.4;
        }
        b.spin *= Math.exp(-0.2 * dt);
        b.turn += (b.spin + 0.04) * dt;
        const water = swell(b.x, b.z, time);
        const y = water + 0.02 + b.drop;
        euler.set((swell(b.x, b.z + 1, time) - water) * -1.2, b.turn, (swell(b.x + 1, b.z, time) - water) * 1.2);
        turn.setFromEuler(euler);
        const pop = 1.15 * smooth(-0.1, 0.35, b.age);
        hulls.setMatrixAt(i, matrix.compose(at.set(b.x, y, b.z), turn, size.setScalar(pop)));
        const flicker = 1 + Math.sin(time * 9 + b.phase) * 0.12 + Math.sin(time * 23 + b.phase) * 0.06;
        flames.setMatrixAt(i, matrix.compose(at.set(b.x, y + 0.92, b.z), turn, size.set(1, 1.6 * flicker, 1)));
        // A new one flares as its candle takes.
        const flare = 1 + 1.6 * Math.exp(-b.age * 1.4);
        glows.setMatrixAt(i, matrix.compose(at.set(b.x, 0.28, b.z), turn.identity(), size.setScalar(7.5 * flare * (0.94 + flicker * 0.06))));
      });
      paper.emissiveIntensity = 0.5 + night * 0.75;
      glowLook.opacity = 0.16 + night * 0.24;
      bloomLook.emissiveIntensity = night * 0.3;
      open = 0;
      const lay = (mesh: THREE.InstancedMesh, l: Leaf, i: number, lift: number): void => {
        const k = l.ok ? grown(boats[l.boat].age - 2.4 - l.wait) : 0;
        if (k > 0.5 && lift > 0.05) open += 1;
        const x = l.x + Math.sin(time * 0.3 + l.turn) * 0.12;
        const y = swell(x, l.z, time) + lift;
        euler.set(-(swell(x, l.z + 1, time) - y + lift), l.turn, swell(x + 1, l.z, time) - y + lift);
        mesh.setMatrixAt(i, matrix.compose(at.set(x, y, l.z), turn.setFromEuler(euler), size.setScalar(Math.max(0.001, k * l.size))));
      };
      leaves.forEach((l, i) => lay(pads, l, i, 0.045));
      flowers.forEach((l, i) => lay(blooms, l, i, 0.07));
      hulls.count = boats.length; flames.count = boats.length; glows.count = boats.length;
      pads.count = leaves.length; blooms.count = flowers.length;
      for (const mesh of [hulls, flames, glows, pads, blooms]) mesh.instanceMatrix.needsUpdate = true;
      flameLook.emissiveIntensity += (3.2 + night - flameLook.emissiveIntensity) * ease(2, dt);
    },
  };
}
