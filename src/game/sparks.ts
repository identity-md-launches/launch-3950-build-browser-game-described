// Points of light: the flame that flies to a lantern, the fireworks, and the fireflies.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { ease } from './maths';
import { GROVE, RAFT, SHRINE, heightAt } from './places';

const vertexShader = /* glsl */ `
attribute vec3 place; attribute vec3 flight; attribute vec3 tint; attribute float size;
varying vec3 vTint; varying vec3 vSpot;
void main() {
  // A spark is drawn from where it is back to where it was a moment ago.
  vec3 head = (viewMatrix * vec4(place, 1.0)).xyz;
  vec3 tail = (viewMatrix * vec4(place - flight, 1.0)).xyz;
  float wide = max(size * 0.5, -head.z * 0.0019) * step(0.0001, size);
  vec2 run = head.xy - tail.xy;
  float far = length(run);
  vec2 along = far > 0.001 ? run / far : vec2(1.0, 0.0);
  vec2 side = vec2(-along.y, along.x);
  vec3 at = mix(tail, head, step(0.0, position.y));
  at.xy += along * position.y * wide + side * position.x * wide;
  vTint = tint * (size > 0.0 ? 1.0 : 0.0);
  vSpot = vec3(position.x, position.y > 0.0 ? 1.0 + far / max(wide, 0.0001) : -1.0, far / max(wide, 0.0001));
  gl_Position = projectionMatrix * vec4(at, 1.0);
}`;
const fragmentShader = /* glsl */ `
varying vec3 vTint; varying vec3 vSpot;
void main() {
  // Round at both ends, brightest at the head.
  float past = vSpot.y > vSpot.z ? vSpot.y - vSpot.z : min(vSpot.y, 0.0);
  float d = clamp(1.0 - length(vec2(vSpot.x, past)), 0.0, 1.0);
  float along = vSpot.z > 0.01 ? clamp(vSpot.y / vSpot.z, 0.0, 1.0) : 1.0;
  float trail = mix(1.0, along * along, clamp(vSpot.z * 0.4, 0.0, 1.0));
  gl_FragColor = vec4(vTint * d * d * (0.4 + d) * trail, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Sparks {
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, colour: THREE.Color, life: number, size: number, fall: number, drag: number): void;
  update(dt: number): void;
  clear(): void;
}

/** How long a streak is, in seconds of its own flight, and at most in sizes of the spark. */
const STREAK = 0.24;
const LONGEST = 11;

export function makeSparks(scene: THREE.Scene, count: number): Sparks {
  const position = new Float32Array(count * 3);
  const tint = new Float32Array(count * 3);
  const size = new Float32Array(count);
  const velocity = new Float32Array(count * 3);
  const colour = new Float32Array(count * 3);
  const life = new Float32Array(count);
  const span = new Float32Array(count).fill(1);
  const fall = new Float32Array(count);
  const drag = new Float32Array(count);
  const flight = new Float32Array(count * 3);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const lists = [new THREE.InstancedBufferAttribute(position, 3), new THREE.InstancedBufferAttribute(flight, 3), new THREE.InstancedBufferAttribute(tint, 3), new THREE.InstancedBufferAttribute(size, 1)];
  ['place', 'flight', 'tint', 'size'].forEach((name, i) => { g.setAttribute(name, lists[i]); });
  g.instanceCount = count;
  const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const streaks = new THREE.Mesh(g, material);
  streaks.frustumCulled = false;
  streaks.renderOrder = 5;
  scene.add(streaks);
  let alive = false;
  let next = 0;
  return {
    add(x, y, z, vx, vy, vz, c, lasts, big, falls, drags) {
      const i = next;
      alive = true;
      next = (next + 1) % count;
      position[i * 3] = x; position[i * 3 + 1] = y; position[i * 3 + 2] = z;
      velocity[i * 3] = vx; velocity[i * 3 + 1] = vy; velocity[i * 3 + 2] = vz;
      colour[i * 3] = c.r; colour[i * 3 + 1] = c.g; colour[i * 3 + 2] = c.b;
      life[i] = lasts; span[i] = lasts; size[i] = big; fall[i] = falls; drag[i] = drags;
    },
    update(dt) {
      if (!alive) { streaks.visible = false; return; }
      streaks.visible = true;
      alive = false;
      for (let i = 0; i < count; i += 1) {
        if (life[i] <= 0) { if (size[i] !== 0) { size[i] = 0; tint[i * 3] = 0; tint[i * 3 + 1] = 0; tint[i * 3 + 2] = 0; position[i * 3 + 1] = -50; } continue; }
        alive = true;
        life[i] -= dt;
        const k = Math.max(0, life[i] / span[i]);
        const slow = Math.exp(-drag[i] * dt);
        velocity[i * 3] *= slow;
        velocity[i * 3 + 1] = velocity[i * 3 + 1] * slow - fall[i] * dt;
        velocity[i * 3 + 2] *= slow;
        position[i * 3] += velocity[i * 3] * dt;
        position[i * 3 + 1] += velocity[i * 3 + 1] * dt;
        position[i * 3 + 2] += velocity[i * 3 + 2] * dt;
        // The tail follows the flight a little late, so it still trails when the spark has slowed.
        const pace = Math.hypot(velocity[i * 3], velocity[i * 3 + 1], velocity[i * 3 + 2]);
        const long = Math.min(STREAK, (size[i] * LONGEST) / Math.max(pace, 0.01), (span[i] - life[i]) * 0.8);
        const follow = ease(4.5, dt);
        for (let k3 = i * 3; k3 < i * 3 + 3; k3 += 1) flight[k3] += (velocity[k3] * long - flight[k3]) * (span[i] - life[i] < 0.3 ? 1 : follow);
        // A shell opens dim, where all its stars still crowd together, and brightens as they part.
        const part = span[i] > 1.5 ? 0.3 + 0.7 * Math.min(1, (span[i] - life[i]) / 0.5) : 1;
        const glow = part * (k > 0.75 ? 1 : (k / 0.75) ** 1.6 * (k < 0.35 ? 0.65 + Math.random() * 0.7 : 1));
        tint[i * 3] = colour[i * 3] * glow; tint[i * 3 + 1] = colour[i * 3 + 1] * glow; tint[i * 3 + 2] = colour[i * 3 + 2] * glow;
      }
      for (const list of lists) list.needsUpdate = true;
    },
    clear() { life.fill(0); alive = true; },
  };
}

const COLOURS = [0xffb84a, 0xff6a5a, 0x8fd0ff, 0xb79aff, 0x9affb0, 0xffe0a0, 0xff9ac8];

export interface Fireworks {
  /** The light of the last shell, dying down. The water takes its colour from it. */
  readonly light: THREE.PointLight;
  /** `strength` 0 is quiet; 1 is the last flourish. */
  update(dt: number, strength: number): void;
  clear(): void;
}

export function makeFireworks(kit: Kit, scene: THREE.Scene, sparks: Sparks, heard: (what: 'rise' | 'burst', size: number) => void): Fireworks {
  interface Shell { x: number; y: number; z: number; vx: number; vy: number; vz: number; fuse: number; kind: number }
  let shells: Shell[] = [];
  let wait = 0;
  let flash = 0;
  const light = new THREE.PointLight(0xffffff, 0, 420, 1.1);
  light.position.set(RAFT.x, 50, RAFT.z);
  scene.add(light);
  const c = new THREE.Color();
  const second = new THREE.Color();
  const amount = kit.quality === 'low' ? 90 : kit.quality === 'medium' ? 190 : 280;

  /** Places where a shell will crackle a moment after it has opened. */
  let crackles: Array<{ x: number; y: number; z: number; wait: number; far: number; left: number }> = [];
  const white = new THREE.Color(0xfff0d0).multiplyScalar(5);

  const burst = (s: Shell): void => {
    c.setHex(COLOURS[Math.floor(Math.random() * COLOURS.length)]).multiplyScalar(3.1);
    second.setHex(COLOURS[Math.floor(Math.random() * COLOURS.length)]).multiplyScalar(3.1);
    const willow = s.kind === 1;
    const ring = s.kind === 2;
    const palm = s.kind === 3;
    if (willow || palm) c.setHex(0xffc46a).multiplyScalar(2.7);
    if (palm) second.copy(c);
    const force = willow ? 24 : ring ? 36 : palm ? 34 : 34 + Math.random() * 10;
    // A ring opens at a slant, so it reads as a hoop and not as a line.
    const tilt = ring ? (Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 0.7) : 0;
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < amount; i += 1) {
      // Even spacing over the ball, a little shaken, so the shell opens as a flower. A palm has few, thick arms.
      const arm = palm ? i % 11 : i;
      const of = palm ? 11 : amount;
      const v = ring ? (Math.random() - 0.5) * 0.1 : 1 - (2 * (arm + 0.5)) / of + (palm ? 0 : (Math.random() - 0.5) * 0.06);
      const a = ring ? Math.random() * Math.PI * 2 : arm * golden + (palm ? 0.05 : 0.12) * (Math.random() - 0.5);
      const flat = Math.sqrt(Math.max(0, 1 - v * v));
      const inner = !willow && !ring && !palm && i % 3 === 0;
      const f = force * (willow ? 0.5 + Math.random() * 0.5 : palm ? 0.45 + 0.55 * (i / amount) : inner ? 0.5 : 0.95 + Math.random() * 0.08);
      const back = Math.sin(a) * flat;
      const lasts = willow ? 3.2 + Math.random() * 1.7 : palm ? 2 + Math.random() * 0.8 : 1.9 + Math.random() * 0.9;
      sparks.add(s.x, s.y, s.z, Math.cos(a) * flat * f, (v * ct - back * st) * f + 1.5, (v * st + back * ct) * f, inner ? second : c, lasts, willow ? 0.6 : palm ? 0.95 : 0.72, willow ? 3.8 : 3.4, willow ? 0.8 : 1.05);
    }
    if (s.kind >= 3) crackles.push({ x: s.x, y: s.y - 3, z: s.z, wait: 0.95, far: force * 0.72, left: amount * 0.6 });
    // Mostly white by the time it has crossed the bay, with a little of the shell's colour.
    light.color.copy(c).multiplyScalar(0.22).lerp(white, 0.1);
    light.position.set(s.x, s.y, s.z);
    flash = 1;
    heard('burst', willow ? 0.7 : 1);
  };

  const crackle = (dt: number): void => {
    for (const k of crackles) {
      k.wait -= dt;
      if (k.wait > 0) continue;
      const now = Math.min(k.left, Math.ceil(amount * dt * 1.3));
      k.left -= now;
      for (let i = 0; i < now; i += 1) {
        const v = Math.random() * 2 - 1;
        const a = Math.random() * Math.PI * 2;
        const f = k.far * (0.5 + Math.random() * 0.5);
        const flat = Math.sqrt(1 - v * v);
        sparks.add(k.x + Math.cos(a) * flat * f, k.y + v * f, k.z + Math.sin(a) * flat * f, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, white, 0.16 + Math.random() * 0.16, 0.6, 0, 2);
      }
    }
    crackles = crackles.filter((k) => k.left > 0);
  };

  return {
    light,
    clear() { shells = []; crackles = []; wait = 0.5; flash = 0; light.intensity = 0; },
    update(dt, strength) {
      if (strength > 0) {
        wait -= dt;
        if (wait <= 0) {
          const many = strength > 0.85 ? 3 : Math.random() < strength * 0.5 ? 2 : 1;
          for (let i = 0; i < many; i += 1) {
            const vy = 30 + Math.random() * 7;
            shells.push({ x: RAFT.x + (Math.random() - 0.5) * 3, y: 1.5, z: RAFT.z, vx: (Math.random() - 0.5) * 13, vy, vz: (Math.random() - 0.35) * 7, fuse: 1.75 + Math.random() * 0.35, kind: Math.floor(Math.random() * 6) });
          }
          heard('rise', 1);
          wait = 2.1 - strength * 1.2 + Math.random() * 0.8;
        }
      }
      c.setHex(0xffc890).multiplyScalar(1.3);
      for (const s of shells) {
        s.fuse -= dt;
        s.vy -= 8 * dt;
        s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
        sparks.add(s.x, s.y, s.z, (Math.random() - 0.5) * 0.8, -2, (Math.random() - 0.5) * 0.8, c, 0.8, 0.6, 2, 1);
        if (s.fuse <= 0) burst(s);
      }
      shells = shells.filter((s) => s.fuse > 0);
      crackle(dt);
      flash *= Math.exp(-2.4 * dt);
      light.intensity = flash * (kit.reducedMotion ? 40 : 210);
    },
  };
}

/** Fireflies over the grass by the shrine and the grove, once it is dark. */
export function makeFireflies(scene: THREE.Scene, spot: THREE.Texture): (time: number, night: number) => void {
  const count = 90;
  const home = new Float32Array(count * 3);
  const g = new THREE.BufferGeometry();
  const at = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const j = i % 2 ? SHRINE : GROVE;
    const along = (Math.random() - 0.5) * 44;
    const back = 2 + Math.random() * 15;
    const x = j.shoreX + j.outX * back - j.outZ * along;
    const z = j.shoreZ + j.outZ * back + j.outX * along;
    home[i * 3] = x; home[i * 3 + 1] = Math.max(0.3, heightAt(x, z)) + 0.6 + Math.random() * 1.8; home[i * 3 + 2] = z;
  }
  g.setAttribute('position', new THREE.BufferAttribute(at, 3));
  const look = new THREE.PointsMaterial({ map: spot, color: 0xd8ff7a, size: 0.34, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const points = new THREE.Points(g, look);
  points.frustumCulled = false;
  scene.add(points);
  return (time, night) => {
    points.visible = night > 0.3;
    look.opacity = (night - 0.3) * 1.2;
    if (!points.visible) return;
    for (let i = 0; i < count; i += 1) {
      const blink = Math.sin(time * 1.4 + i * 2.7) > -0.2 ? 0 : -40;
      at[i * 3] = home[i * 3] + Math.sin(time * 0.5 + i) * 1.3;
      at[i * 3 + 1] = home[i * 3 + 1] + Math.sin(time * 0.8 + i * 1.7) * 0.5 + blink;
      at[i * 3 + 2] = home[i * 3 + 2] + Math.cos(time * 0.43 + i * 2.1) * 1.3;
    }
    g.getAttribute('position').needsUpdate = true;
  };
}
