// The town at its ease: houses up the hillsides, flags across the market, carp streamers
// in the breeze, and people out for a walk who stop to look when there is something to see.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, ease, lerp, makeRng, smooth, turnTo } from './maths';
import { makeFigure } from './people';
import { type Jetty, QUAY, RAFT, SHRINE, heightAt, mouth } from './places';
import { type Yard, house } from './shapes';
import type { Surfaces } from './surfaces';

/** A point behind a landing: `along` to its side, `back` inland. */
const behind = (j: Jetty, along: number, back: number): [number, number] =>
  [j.shoreX + j.outX * back - j.outZ * along, j.shoreZ + j.outZ * back + j.outX * along];

/** The path along the front of the market, a little inside the tide line. */
function walkAt(along: number): [number, number] {
  const [x, z] = behind(QUAY, along, 0);
  const d = Math.hypot(x, z);
  let r = 84;
  while (r < 150 && heightAt((x / d) * r, (z / d) * r) < 1.05) r += 0.4;
  r += 1.5;
  return [(x / d) * r, (z / d) * r];
}

const POLE = 13.6;
const POLE_HIGH = 9.4;

/** Two tall poles for the streamers and a string of small flags between them. */
export function dressMarket(y: Yard): void {
  const ends = [-1, 1].map((side) => {
    const [x, z] = walkAt(side * POLE);
    const g = heightAt(x, z);
    y.wood.at(x, g, z).post(0.05, 0.12, POLE_HIGH, 0x7a5a3c, { y: POLE_HIGH / 2 }, 8).ball(0.16, 0xd9a441, { y: POLE_HIGH + 0.1 }, 8);
    y.stone.at(x, g, z, 0.4).box(0.7, 0.5, 0.7, 0x9a948a, { y: 0.1 });
    return new THREE.Vector3(x, g + 6.1, z);
  });
  const flags = [0xc8453a, 0xf2e6d0, 0x3a6a7a, 0xe0a83a, 0xf2e6d0, 0x7a4a72];
  const run = Math.atan2(ends[1].x - ends[0].x, ends[1].z - ends[0].z);
  const at = (k: number): THREE.Vector3 => {
    const p = ends[0].clone().lerp(ends[1], k);
    p.y -= Math.sin(k * Math.PI) * 1.7;
    return p;
  };
  const count = 40;
  for (let i = 0; i < count; i += 1) {
    const a = at(i / count);
    const b = at((i + 1) / count);
    const mid = a.clone().lerp(b, 0.5);
    y.wood.at(mid.x, mid.y, mid.z, run).box(0.025, 0.025, a.distanceTo(b) + 0.02, 0x2a2018, { rx: -Math.atan2(b.y - a.y, Math.hypot(b.x - a.x, b.z - a.z)) });
    y.cloth.at(mid.x, mid.y, mid.z, run).add(new THREE.ConeGeometry(0.26, 0.52, 4), flags[i % flags.length], { y: -0.27, rx: Math.PI, rz: ((i * 37) % 7) * 0.05 - 0.15, sx: 0.08 });
  }
}

/** Houses in ones and twos up the hillsides, so the shore has windows all the way round. Returns their chimneys. */
export function buildHamlets(kit: Kit, y: Yard, claim: (x: number, z: number, r: number) => void, isFree: (x: number, z: number, r: number) => boolean): THREE.Vector3[] {
  const rand = makeRng(3131);
  const want = kit.quality === 'low' ? 12 : 22;
  const tops: THREE.Vector3[] = [];
  for (let tries = 0; tries < 900 && tops.length < want; tries += 1) {
    const a = rand() * Math.PI * 2;
    const r = 118 + rand() * 62;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    // The pines have the slope behind the shrine to themselves.
    if (mouth(x, z) > 0.05 || Math.abs(turnTo(Math.atan2(SHRINE.outZ, SHRINE.outX), a)) < 0.3 || !isFree(x, z, 7)) continue;
    const corners = [[3, 3], [-3, 3], [3, -3], [-3, -3], [0, 0]].map(([dx, dz]) => heightAt(x + dx, z + dz));
    const low = Math.min(...corners);
    const high = Math.max(...corners);
    if (low < 1.3 || high > 19 || high - low > 2.6) continue;
    const face = Math.atan2(-x, -z) + (rand() - 0.5) * 0.4;
    const top = house(y, x, z, face, 5 + rand() * 2, 4.4 + rand(), rand() > 0.7 ? 2 : 1, rand, high - 0.35);
    y.stone.box(6.6, 3.4, 5.4, 0x8d877d, { y: -1.75 });
    tops.push(top);
    claim(x, z, 6);
  }
  return tops;
}

interface Streamer { mesh: THREE.Mesh; rest: Float32Array; phase: number; x: number; y: number; z: number; long: number }

/** One paper carp: a sleeve with an open mouth, a dark eye, rows of scales and a split tail. */
function carp(colour: number, long: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const uv: number[] = [];
  const col: number[] = [];
  const index: number[] = [];
  const main = new THREE.Color(colour);
  const pale = new THREE.Color(0xf6ead2);
  const dark = new THREE.Color(0x1c1a20);
  const c = new THREE.Color();
  const along = 16;
  const round = 10;
  for (let i = 0; i <= along; i += 1) {
    const u = i / along;
    const wide = 0.3 * (u < 0.12 ? 0.82 + u * 1.5 : u < 0.72 ? lerp(1, 0.42, smooth(0.12, 0.72, u)) : lerp(0.42, 1.05, smooth(0.72, 1, u)));
    for (let k = 0; k <= round; k += 1) {
      const a = (k / round) * Math.PI * 2;
      const flat = u > 0.72 ? lerp(1, 0.1, smooth(0.72, 0.9, u)) : 1;
      pos.push(u * long, Math.sin(a) * wide, Math.cos(a) * wide * flat);
      uv.push(u * 3, (k / round) * 2);
      const belly = Math.sin(a) < -0.45;
      c.copy(belly || u < 0.07 ? pale : main);
      if (!belly && u > 0.24 && u < 0.76 && (i + (k % 2)) % 2 === 0) c.lerp(pale, 0.42);
      if (u > 0.1 && u < 0.2 && Math.abs(Math.sin(a) - 0.3) < 0.36) c.copy(dark);
      col.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < along; i += 1) for (let k = 0; k < round; k += 1) {
    const a = i * (round + 1) + k;
    index.push(a, a + round + 1, a + 1, a + 1, a + round + 1, a + round + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export interface Town {
  /** Everyone out walking looks round and waves. */
  hail(): void;
  /** A firework has opened: they stop, turn and lift their arms. */
  cheer(): void;
  reset(): void;
  update(dt: number, time: number, night: number, rain: number, show: boolean, ferry: { readonly x: number; readonly z: number }): void;
}

export function makeTown(kit: Kit, scene: THREE.Scene, surfaces: Surfaces): Town {
  const rand = makeRng(818);
  const both = surfaces.cloth.clone();
  both.side = THREE.DoubleSide;
  const streamers: Streamer[] = [];
  for (const side of [-1, 1]) {
    const [x, z] = walkAt(side * POLE);
    const g = heightAt(x, z);
    [[0x2c3a52, 3.4], [0xc8453a, 2.8], [0x3a7a8a, 2.2]].forEach(([colour, long], i) => {
      const shape = carp(side > 0 && i === 2 ? 0xe0a83a : colour, long);
      const mesh = new THREE.Mesh(shape, both);
      mesh.castShadow = true;
      mesh.position.set(x, g + POLE_HIGH - 0.5 - i * 1.05, z);
      scene.add(mesh);
      streamers.push({ mesh, rest: new Float32Array(shape.getAttribute('position').array), phase: rand() * 9, x, y: 0, z, long });
    });
  }

  // ---- people out for a walk ---------------------------------------------------
  const STEPS = 60;
  const SPAN = 33;
  const path = Array.from({ length: STEPS + 1 }, (_v, i) => walkAt(lerp(-SPAN, SPAN, i / STEPS)));
  const coats = [0x7a3f4a, 0x35607a, 0xb8823a, 0x4a6a4a, 0x8a5a7a, 0x3a4664, 0xa85a3c];
  const hats = ['none', 'straw', 'bun', 'cap', 'none', 'bun', 'straw'] as const;
  const walkers = coats.slice(0, kit.quality === 'low' ? 4 : 7).map((coat, i) => {
    const figure = makeFigure(surfaces, { name: 'Neighbour'.slice(0, 4 + i), coat, sash: [0xe8dcc0, 0xd8b86a, 0xe8a0a0][i % 3], hat: hats[i], small: i === 4, aboard: [''] });
    // Too small and too many to be worth a place in the mirror of the water.
    figure.group.traverse((o) => { o.layers.set(1); o.castShadow = false; });
    scene.add(figure.group);
    return { figure, at: rand() * STEPS, way: i % 2 ? 1 : -1, pace: 0.55 + rand() * 0.4, rest: rand() * 8, side: (rand() - 0.5) * 1.6, turn: 0, wave: 0, dry: 0, walking: 0, x: 0, y: 0, z: 0 };
  });
  let hailed = 0;
  let cheered = 0;

  return {
    hail() { hailed = 2.8; },
    cheer() { cheered = 1.6; },
    reset() { hailed = 0; cheered = 0; },
    update(dt, time, night, rain, show, ferry) {
      hailed = Math.max(0, hailed - dt);
      cheered = Math.max(0, cheered - dt);
      const breeze = 0.75 + 0.25 * Math.sin(time * 0.37) + rain * 0.2;
      for (const s of streamers) {
        const place = s.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
        const list = place.array as Float32Array;
        for (let i = 0; i < list.length; i += 3) {
          const u = s.rest[i] / s.long;
          const beat = Math.sin(time * 3.1 - u * 5.2 + s.phase);
          list[i] = s.rest[i] * lerp(0.78, 1, breeze);
          list[i + 1] = s.rest[i + 1] + (beat * 0.17 - (1.25 - breeze) * 1.6 * u) * u * (s.long / 2.8);
          list[i + 2] = s.rest[i + 2] + Math.cos(time * 2.3 - u * 4.1 + s.phase) * 0.26 * u;
        }
        place.needsUpdate = true;
        s.mesh.rotation.y = -0.5 + Math.sin(time * 0.21 + s.phase * 0.1) * 0.35;
      }
      walkers.forEach((w, i) => {
        // They walk a while, stand a while, and turn back at the end of the front.
        w.rest -= dt;
        const looking = show || hailed > 0;
        const going = !looking && w.rest < 0;
        if (w.rest < -9 - i * 2) w.rest = 2.5 + rand() * 5;
        w.walking += ((going ? 1 : 0) - w.walking) * ease(5, dt);
        w.at += w.way * w.pace * w.walking * dt * (STEPS / (SPAN * 2));
        if (w.at < 1) { w.at = 1; w.way = 1; }
        if (w.at > STEPS - 1) { w.at = STEPS - 1; w.way = -1; }
        const k = Math.floor(w.at);
        const [ax, az] = path[k];
        const [bx, bz] = path[Math.min(STEPS, k + 1)];
        const d = Math.hypot(ax, az) || 1;
        w.x = lerp(ax, bx, w.at - k) + (ax / d) * w.side;
        w.z = lerp(az, bz, w.at - k) + (az / d) * w.side;
        w.y = heightAt(w.x, w.z);
        const want = show ? Math.atan2(RAFT.x - w.x, RAFT.z - w.z) : going ? Math.atan2((bx - ax) * w.way, (bz - az) * w.way) : Math.atan2(ferry.x - w.x, ferry.z - w.z);
        w.turn += turnTo(w.turn, want) * ease(4, dt);
        const near = Math.hypot(ferry.x - w.x, ferry.z - w.z) < 26 && !going;
        const lifted = hailed > 0 || (cheered > 0 && show) ? 1 : near && !show ? clamp(Math.sin(time * 0.7 + i * 2) * 3, 0, 1) : 0;
        w.wave += (lifted - w.wave) * ease(6, dt);
        w.dry += (smooth(0.15, 0.4, rain) - w.dry) * ease(4, dt);
        w.figure.shelter(w.dry);
        w.figure.group.position.set(w.x, w.y, w.z);
        w.figure.group.rotation.y = w.turn;
        w.figure.pose(time + i, w.wave, w.walking, 0.1 + night * 0.9);
      });
    },
  };
}
