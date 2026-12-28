// Lanternfish. They rise when the sun has gone and gather under any light on the
// water: a lit floating lantern, or better, a wish. Drift quietly among them and they
// leap, and one of them carries a light to the nearest lantern that is still dark.
import * as THREE from 'three';
import type { Ferry } from './ferry';
import { Joiner } from './joiner';
import { clamp, ease, makeRng, smooth, turnTo } from './maths';
import { heightAt, swell } from './places';
import type { Spot } from './wishes';
import type { Surfaces } from './surfaces';

export interface Shoal extends Spot {
  /** 0 to 1: how far the fish have come up to the ferry. */
  trust: number;
  /** Seconds until they will play again. */
  rest: number;
}

export interface Shoals {
  readonly all: readonly Shoal[];
  /** How much they are about, 0 by day and 1 at night. */
  readonly about: number;
  /** The nearest shoal that would play, within reach. */
  near(x: number, z: number, reach: number): Shoal | null;
  /** The bell sends a glimmer through any shoal in earshot. */
  startle(x: number, z: number): void;
  reset(): void;
  update(dt: number, time: number, day: number, ferry: Ferry, lights: readonly Spot[], playing: boolean): void;
}

export interface ShoalEvents {
  /** They have made up their minds about the ferry, and leap. */
  danced(at: Shoal): void;
  /** One fish has come down again. */
  splash(x: number, z: number): void;
}

const FISH = 16;
export const SHOAL_REACH = 11;
/** The ferry has to be this slow for them to come. */
export const QUIET = 2.6;
const PLACES: Spot[] = [{ x: -34, z: 20 }, { x: 30, z: 18 }, { x: 14, z: -36 }];

interface Fish { angle: number; far: number; pace: number; leap: number; next: number; x: number; z: number; turn: number }
interface School extends Shoal { goalX: number; goalZ: number; fish: Fish[]; stay: number; bright: number; leaping: number }

export function makeShoals(scene: THREE.Scene, surfaces: Surfaces, events: ShoalEvents): Shoals {
  const rand = makeRng(515);
  const shape = new Joiner(1);
  // A dark back and a pale belly, with a line of light along each side and in the fins. Only what is pale shines.
  shape.ball(0.2, 0x1c5058, { sx: 0.6, sy: 0.6, sz: 1.9 }, 14).ball(0.19, 0x8fd8cc, { y: -0.03, sx: 0.58, sy: 0.5, sz: 1.8 }, 12).ball(0.2, 0xf2fff8, { y: 0.012, sx: 0.64, sy: 0.13, sz: 1.72 }, 12);
  for (const lean of [-0.5, 0.5]) shape.add(new THREE.ConeGeometry(0.085, 0.34, 5), 0xa8f4e4, { y: lean * 0.17, z: -0.48, rx: Math.PI / 2 + lean, sx: 0.28 });
  shape.add(new THREE.ConeGeometry(0.09, 0.2, 5), 0x7fe0d0, { y: 0.14, z: -0.04, rx: -0.5, sx: 0.2 });
  for (const side of [-1, 1]) {
    shape.add(new THREE.ConeGeometry(0.06, 0.2, 5), 0x7fe0d0, { x: side * 0.14, y: -0.03, z: 0.08, rz: side * 2.1, rx: -0.4, sz: 0.3 });
    shape.ball(0.026, 0x0a1416, { x: side * 0.093, y: 0.035, z: 0.25 }, 6);
  }
  const look = surfaces.cloth.clone();
  look.emissive.set(0x3fe8d0);
  look.roughness = 0.28;
  look.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance *= vColor.rgb * vColor.rgb;');
  };
  const total = PLACES.length * FISH;
  const mesh = new THREE.InstancedMesh(shape.geometry(), look, total);
  mesh.frustumCulled = false;
  scene.add(mesh);
  // The light they give the water: a soft pool under each shoal.
  const disc = new THREE.PlaneGeometry(1, 1);
  disc.rotateX(-Math.PI / 2);
  const pools = PLACES.map(() => {
    const m = new THREE.MeshBasicMaterial({ map: surfaces.spot, color: 0x35d8c4, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    const pool = new THREE.Mesh(disc, m);
    pool.renderOrder = 3;
    pool.frustumCulled = false;
    scene.add(pool);
    return { pool, m };
  });

  const schools: School[] = PLACES.map((p) => ({
    x: p.x, z: p.z, goalX: p.x, goalZ: p.z, trust: 0, rest: 0, stay: 0, bright: 0, leaping: 0,
    fish: Array.from({ length: FISH }, () => ({ angle: rand() * 7, far: 0.9 + rand() * 3.4, pace: (0.35 + rand() * 0.4) * (rand() > 0.25 ? 1 : -1), leap: -1, next: rand() * 6, x: p.x, z: p.z, turn: 0 })),
  }));
  let about = 0;
  const matrix = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');
  const at = new THREE.Vector3();
  const size = new THREE.Vector3();

  /** Picks the light a shoal goes to next: the newest wish nobody else has, then any light, then its own water. */
  const choose = (s: School, i: number, lights: readonly Spot[]): void => {
    const free = lights.filter((l) => schools.every((o) => o === s || Math.hypot(o.goalX - l.x, o.goalZ - l.z) > 12) && Math.hypot(s.x - l.x, s.z - l.z) > 6 && heightAt(l.x, l.z) < -1.6);
    const pick = free.length > 0 ? free[rand() < 0.65 ? free.length - 1 : Math.floor(rand() * free.length)] : PLACES[i];
    const a = rand() * Math.PI * 2;
    s.goalX = pick.x + Math.cos(a) * 2.4;
    s.goalZ = pick.z + Math.sin(a) * 2.4;
    s.stay = 26 + rand() * 16;
  };

  return {
    all: schools,
    get about() { return about; },
    near(x, z, reach) {
      if (about < 0.6) return null;
      let best: Shoal | null = null;
      let nearest = reach;
      for (const s of schools) {
        const d = Math.hypot(s.x - x, s.z - z);
        if (s.rest <= 0 && d < nearest) { best = s; nearest = d; }
      }
      return best;
    },
    startle(x, z) { if (about > 0.3) for (const s of schools) if (Math.hypot(s.x - x, s.z - z) < 46) s.bright = 1; },
    reset() {
      schools.forEach((s, i) => { s.x = PLACES[i].x; s.z = PLACES[i].z; s.goalX = s.x; s.goalZ = s.z; s.trust = 0; s.rest = 0; s.stay = 2 + i * 3; s.bright = 0; s.leaping = 0; });
    },
    update(dt, time, day, ferry, lights, playing) {
      about = smooth(0.45, 0.54, day);
      mesh.visible = about > 0.01;
      for (const { pool } of pools) pool.visible = mesh.visible;
      if (!mesh.visible) return;
      const quiet = playing && !ferry.moored && Math.abs(ferry.speed) < QUIET;
      schools.forEach((s, i) => {
        const d = Math.hypot(ferry.x - s.x, ferry.z - s.z);
        s.rest = Math.max(0, s.rest - dt);
        s.leaping = Math.max(0, s.leaping - dt);
        s.bright = Math.max(0, s.bright - dt * 0.6);
        const drawn = quiet && s.rest <= 0 && d < SHOAL_REACH && about > 0.6;
        // Trust is slow to come and slow to go, so a nudge of the helm does not undo it.
        s.trust = clamp(s.trust + (drawn ? dt / 4.2 : -dt / 9), 0, 1);
        if (s.trust >= 1) {
          s.trust = 0; s.rest = 24; s.stay = 7; s.leaping = 5; s.bright = 1;
          events.danced(s);
        }
        s.stay -= dt;
        if (s.stay <= 0 && s.trust < 0.05) choose(s, i, lights);
        const gx = drawn ? ferry.x : s.goalX;
        const gz = drawn ? ferry.z : s.goalZ;
        const gap = Math.hypot(gx - s.x, gz - s.z);
        const step = Math.min(gap, (drawn ? 1.6 : 4.2) * dt * smooth(0, 5, gap));
        if (gap > 0.01) { s.x += ((gx - s.x) / gap) * step; s.z += ((gz - s.z) / gap) * step; }

        const wide = 1 + s.trust * 0.75;
        s.fish.forEach((f, k) => {
          f.angle += f.pace * dt * (1 + s.trust * 1.6 + s.bright);
          // While the ferry lies among them they keep to a ring just clear of the hull.
          const far = d < 9 ? Math.max(f.far * wide, 2.9 + (k % 4) * 0.55) : f.far;
          const tx = s.x + Math.cos(f.angle) * far;
          const tz = s.z + Math.sin(f.angle) * far * 0.85;
          const nx = f.x + (tx - f.x) * ease(2.2, dt);
          const nz = f.z + (tz - f.z) * ease(2.2, dt);
          if (Math.hypot(nx - f.x, nz - f.z) > 0.0004) f.turn += turnTo(f.turn, Math.atan2(nx - f.x, nz - f.z)) * ease(5, dt);
          f.x = nx; f.z = nz;
          f.next -= dt * (s.leaping > 0 ? 9 : 1);
          if (f.next <= 0 && f.leap < 0) { f.next = 5 + rand() * 9; if (s.leaping > 0 || rand() < 0.35) f.leap = 0; }
          let y = swell(f.x, f.z, time) + 0.03;
          let nose = 0;
          if (f.leap >= 0) {
            f.leap += dt / 0.85;
            if (f.leap >= 1) { f.leap = -1; events.splash(f.x, f.z); } else {
              y += Math.sin(f.leap * Math.PI) * (s.leaping > 0 ? 1.75 : 0.8);
              nose = -Math.cos(f.leap * Math.PI) * 0.95;
              f.x += Math.sin(f.turn) * 2.2 * dt;
              f.z += Math.cos(f.turn) * 2.2 * dt;
            }
          }
          euler.set(nose, f.turn + Math.sin(time * 9 + k * 2) * 0.22, 0);
          matrix.compose(at.set(f.x, y, f.z), quat.setFromEuler(euler), size.setScalar(about * (0.85 + (k % 3) * 0.16)));
          mesh.setMatrixAt(i * FISH + k, matrix);
        });
        const { pool, m } = pools[i];
        // Just above the highest wave, so no crest cuts it.
        pool.position.set(s.x, 0.29, s.z);
        pool.scale.setScalar(11 + s.trust * 7 + s.bright * 5);
        m.opacity = about * (0.13 + s.trust * 0.17 + s.bright * 0.13 + Math.sin(time * 1.3 + i) * 0.03);
      });
      look.emissiveIntensity = 0.95 + 0.25 * Math.sin(time * 1.7) + Math.max(...schools.map((s) => s.trust + s.bright)) * 0.6;
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
