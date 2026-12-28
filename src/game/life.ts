// Small living things: gulls that go in at dusk, rings on the water, and the sky
// lanterns that rise when the last lantern is lit.
import * as THREE from 'three';
import { Joiner } from './joiner';
import { clamp, makeRng, smooth } from './maths';
import { JETTIES, swell } from './places';
import type { Surfaces } from './surfaces';

export interface Life {
  /** A ring that opens on the water: a fish, an oar, or the sound of the bell. */
  ripple(x: number, z: number, size: number, bright: number): void;
  /** Sends the gulls up. */
  startle(): void;
  /** Lets go of the sky lanterns. */
  release(): void;
  update(dt: number, time: number, night: number): void;
  reset(): void;
}

export function makeLife(scene: THREE.Scene, surfaces: Surfaces): Life {
  const rand = makeRng(404);
  // ---- gulls ---------------------------------------------------------------
  const body = new Joiner(1);
  body.ball(0.16, 0xf6f4ee, { sz: 2.4 }, 10).ball(0.11, 0xf6f4ee, { y: 0.05, z: 0.38 }, 8).post(0, 0.04, 0.16, 0xe8a030, { y: 0.03, z: 0.55, rx: Math.PI / 2 }, 6).box(0.18, 0.02, 0.24, 0xd8d6d0, { z: -0.44 });
  const wing = new Joiner(1);
  wing.box(0.62, 0.025, 0.26, 0xe4e4e0, { x: 0.38 }).box(0.5, 0.02, 0.17, 0x8f959c, { x: 0.9, z: -0.05, ry: 0.22 });
  const bodyShape = body.geometry();
  const wingShape = wing.geometry();
  const gulls = Array.from({ length: 7 }, (_v, i) => {
    const g = new THREE.Group();
    const wings = [new THREE.Group(), new THREE.Group()];
    g.add(new THREE.Mesh(bodyShape, surfaces.cloth));
    wings.forEach((w, k) => {
      w.add(new THREE.Mesh(wingShape, surfaces.cloth));
      const hinge = new THREE.Group();
      hinge.rotation.y = k ? Math.PI : 0;
      hinge.add(w);
      g.add(hinge);
    });
    scene.add(g);
    return { g, wings, r: 24 + rand() * 46, h: 9 + rand() * 13, speed: (0.1 + rand() * 0.07) * (i % 2 ? 1 : -1), phase: rand() * 7, cx: (rand() - 0.5) * 60, cz: (rand() - 0.5) * 60 };
  });
  let alarm = 0;

  // ---- rings on the water -----------------------------------------------------
  const ringShape = new THREE.RingGeometry(0.88, 1, 56, 2);
  // Clear at both edges, so a wide ring is a swell of light and not a drawn line.
  const ringAt = ringShape.getAttribute('position');
  const ringFade = new Float32Array(ringAt.count * 4).fill(1);
  for (let i = 0; i < ringAt.count; i += 1) ringFade[i * 4 + 3] = Math.abs(Math.hypot(ringAt.getX(i), ringAt.getY(i)) - 0.94) < 0.03 ? 1 : 0;
  ringShape.setAttribute('color', new THREE.BufferAttribute(ringFade, 4));
  ringShape.rotateX(-Math.PI / 2);
  const rings = Array.from({ length: 28 }, () => {
    const look = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, transparent: true, opacity: 0, depthWrite: false });
    const mesh = new THREE.Mesh(ringShape, look);
    mesh.visible = false;
    mesh.renderOrder = 2;
    scene.add(mesh);
    return { mesh, look, age: 9, size: 1, bright: 1 };
  });
  let nextRing = 0;
  let nextFish = 3;

  // ---- sky lanterns --------------------------------------------------------------
  const COUNT = 46;
  const paper = surfaces.paper.clone();
  paper.color.set(0xffd0a0);
  paper.emissive.set(0xff8a30);
  paper.emissiveIntensity = 2;
  const sky = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.3, 0.95, 12), paper, COUNT);
  sky.frustumCulled = false;
  sky.visible = false;
  scene.add(sky);
  const seeds = Array.from({ length: COUNT }, (_v, i) => {
    const j = JETTIES[i % 4];
    return { x: j.endX + j.outX * 4 + (rand() - 0.5) * 34, z: j.endZ + j.outZ * 4 + (rand() - 0.5) * 34, wait: rand() * 5, rise: 1.7 + rand() * 1.5, sway: rand() * 6 };
  });
  let released = -1;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const at = new THREE.Vector3();

  const life: Life = {
    ripple(x, z, size, bright) {
      const r = rings[nextRing];
      nextRing = (nextRing + 1) % rings.length;
      r.mesh.position.set(x, 0, z);
      r.age = 0; r.size = size; r.bright = bright;
      r.mesh.visible = true;
    },
    startle() { alarm = 1; },
    release() { if (released < 0) released = 0; },
    reset() { released = -1; sky.visible = false; alarm = 0; },
    update(dt, time, night) {
      alarm = Math.max(0, alarm - dt * 0.3);
      const inFor = smooth(0.25, 0.75, night);
      for (const b of gulls) {
        b.g.visible = inFor < 1;
        if (!b.g.visible) continue;
        b.phase += dt * b.speed * (1 + alarm);
        const x = b.cx + Math.cos(b.phase) * b.r;
        const z = b.cz + Math.sin(b.phase) * b.r;
        b.g.position.set(x + inFor * 90, b.h + Math.sin(time * 0.4 + b.phase * 3) * 1.6 + alarm * 3 + inFor * 26, z + inFor * 70);
        b.g.rotation.set(0, Math.atan2(-Math.sin(b.phase) * Math.sign(b.speed), Math.cos(b.phase) * Math.sign(b.speed)), 0);
        b.g.rotateZ(Math.sign(b.speed) * -0.28);
        // They glide, and beat their wings now and then.
        const beat = clamp(Math.sin(time * 0.5 + b.h) * 2, 0, 1);
        const flap = Math.sin(time * 9 + b.h) * 0.5 * Math.max(beat, alarm) + 0.12;
        b.wings[0].rotation.z = flap;
        b.wings[1].rotation.z = flap;
      }
      nextFish -= dt;
      if (nextFish <= 0) {
        nextFish = 1.6 + rand() * 3;
        const a = rand() * Math.PI * 2;
        const r = 12 + rand() * 62;
        life.ripple(Math.cos(a) * r, Math.sin(a) * r, 2.6, 0.35);
      }
      for (const r of rings) {
        if (!r.mesh.visible) continue;
        r.age += dt;
        const k = r.age / (1.2 + r.size * 0.09);
        if (k >= 1) { r.mesh.visible = false; continue; }
        const wide = r.size * (1 - (1 - k) ** 2) + 0.2;
        r.mesh.scale.set(wide, 1, wide);
        r.mesh.position.y = swell(r.mesh.position.x, r.mesh.position.z, time) + 0.16;
        r.look.opacity = (1 - k) ** 1.5 * r.bright * (1 - night * 0.45);
      }
      if (released >= 0) {
        released += dt;
        sky.visible = true;
        seeds.forEach((d, i) => {
          const t = Math.max(0, released - d.wait);
          at.set(d.x + Math.sin(t * 0.3 + d.sway) * 2 + t * 0.35, t <= 0 ? -20 : 2.4 + t * d.rise, d.z - t * 0.5 + Math.cos(t * 0.24 + d.sway) * 2);
          m.compose(at, q.identity(), s.setScalar(clamp(t * 0.8, 0.01, 1.15)));
          sky.setMatrixAt(i, m);
        });
        sky.instanceMatrix.needsUpdate = true;
      }
    },
  };
  return life;
}
