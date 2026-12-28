// The night boats: three small skiffs that lie at their moorings by day and row out
// at dusk with a lamp on a pole. Each answers the ferry's bell with a small one.
import * as THREE from 'three';
import type { Ferry } from './ferry';
import { Joiner } from './joiner';
import { ease, smooth, turnTo } from './maths';
import { makeFigure } from './people';
import { POSTS, swell } from './places';
import type { Surfaces } from './surfaces';

export interface NightBoats {
  /** The one that answers a bell rung here, if any. It lifts its lamp. */
  answer(x: number, z: number): { x: number; z: number } | null;
  reset(): void;
  update(dt: number, time: number, day: number, night: number, ferry: Ferry): void;
}

/** Moorings, as an angle about the bay, chosen so that each has clear water all the way out. */
const HOMES = [{ angle: 2.23, coat: 0x5a6e52, hat: 'straw' as const }, { angle: 1.01, coat: 0x7a4a3c, hat: 'cap' as const }, { angle: 3.42, coat: 0x3f5a7a, hat: 'straw' as const }];
const HOME_RADIUS = 88;
const ROUND = 45;

export function makeNightBoats(scene: THREE.Scene, surfaces: Surfaces): NightBoats {
  const hull = new Joiner(0.5);
  hull.add(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0x6f5238, { y: 0.5, sx: 0.95, sy: 0.8, sz: 2.9 });
  hull.add(new THREE.CircleGeometry(1, 20), 0x9a7650, { y: 0.3, rx: -Math.PI / 2, sx: 0.88, sy: 2.7 });
  hull.add(new THREE.TorusGeometry(1, 0.06, 6, 30), 0xe8dcc0, { y: 0.5, rx: Math.PI / 2, sx: 0.95, sy: 2.9 });
  hull.box(1.6, 0.1, 0.4, 0x7a5a3c, { y: 0.52, z: -0.7 }).box(1.4, 0.1, 0.4, 0x7a5a3c, { y: 0.52, z: 1.1 });
  hull.post(0.04, 0.05, 2.6, 0x5a4230, { y: 1.5, z: 2.1, rx: 0.3 }, 7);
  hull.post(0.42, 0.42, 0.34, 0xb98a55, { y: 0.5, z: 0.35 }, 12);
  const shape = hull.geometry();
  const oarShape = new Joiner(0.5).post(0.035, 0.035, 2.7, 0xa07a50, { rz: Math.PI / 2, x: 1.2 }, 6).box(0.6, 0.05, 0.22, 0xa07a50, { x: 2.7 }).geometry();

  const boats = HOMES.map((h) => {
    const group = new THREE.Group();
    group.rotation.order = 'YXZ';
    const body = new THREE.Mesh(shape, surfaces.wood);
    body.castShadow = true;
    body.receiveShadow = true;
    const fisher = makeFigure(surfaces, { name: 'Fisher', coat: h.coat, sash: 0xe8dcc0, hat: h.hat, aboard: [''] });
    fisher.group.position.set(0, 0.36, -0.95);
    const paper = surfaces.paper.clone();
    paper.color.set(0xffe0b0);
    paper.emissive.set(0xff9a3c);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 10), paper);
    lamp.position.set(0, 2.6, 2.6);
    const oars = [1, -1].map((side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.85, 0.62, -0.2);
      const oar = new THREE.Mesh(oarShape, surfaces.wood);
      oar.rotation.y = side > 0 ? 0 : Math.PI;
      pivot.add(oar);
      group.add(pivot);
      return { pivot, side };
    });
    group.add(body, fisher.group, lamp);
    scene.add(group);
    const post = { x: 0, z: 0, r: 2.1 };
    POSTS.push(post);
    return { home: h.angle, group, fisher, paper, oars, post, angle: h.angle, radius: HOME_RADIUS, turn: h.angle, wave: 0, bob: 0, rowed: 0, moving: 0 };
  });
  const place = (b: (typeof boats)[number]): void => { b.post.x = Math.cos(b.angle) * b.radius; b.post.z = Math.sin(b.angle) * b.radius; };

  return {
    answer(x, z) {
      const heard = boats.filter((b) => Math.hypot(b.post.x - x, b.post.z - z) < 34).sort((a, b) => Math.hypot(a.post.x - x, a.post.z - z) - Math.hypot(b.post.x - x, b.post.z - z))[0];
      if (!heard) return null;
      heard.wave = 3;
      return heard.post;
    },
    reset() { for (const b of boats) { b.angle = b.home; b.radius = HOME_RADIUS; b.turn = b.home; b.wave = 0; b.moving = 0; place(b); } },
    update(dt, time, day, night, ferry) {
      for (const b of boats) {
        const wasX = Math.cos(b.angle) * b.radius;
        const wasZ = Math.sin(b.angle) * b.radius;
        // They give way: a boat stops rowing while the ferry is close, and nobody is ever run down.
        const near = Math.hypot(ferry.x - wasX, ferry.z - wasZ);
        const go = day > 0.5 ? smooth(6, 13, near) : 0;
        b.moving += (go - b.moving) * ease(1.6, dt);
        if (b.radius > ROUND) b.radius = Math.max(ROUND, b.radius - 1.7 * b.moving * dt);
        else b.angle += (1.35 / ROUND) * b.moving * dt;
        place(b);
        const sailing = Math.hypot(b.post.x - wasX, b.post.z - wasZ) > 0.0005;
        const want = sailing ? Math.atan2(b.post.x - wasX, b.post.z - wasZ) : b.turn;
        b.turn += turnTo(b.turn, want) * ease(1.2, dt);
        b.wave = Math.max(0, b.wave - dt);
        const { x, z } = b.post;
        const y = swell(x, z, time);
        b.group.position.set(x, y - 0.06, z);
        b.group.rotation.set(-(swell(x, z + 1.5, time) - y) * 0.5, b.turn, Math.sin(time * 0.9 + b.home) * 0.04);
        b.rowed += dt * 1.9 * b.moving;
        for (const { pivot, side } of b.oars) pivot.rotation.set(0, side * Math.sin(b.rowed) * 0.45, side * (-0.2 + Math.cos(b.rowed) * 0.14));
        b.fisher.pose(time, b.wave > 0 ? 1 : 0, 0, night);
        b.paper.emissiveIntensity = (0.15 + night * 1.7) * (b.wave > 0 ? 1.7 : 1);
      }
    },
  };
}
