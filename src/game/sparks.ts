// Points of light: the flame that flies to a lantern, the fireworks, and the fireflies.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { GROVE, RAFT, SHRINE, heightAt } from './places';

const vertexShader = /* glsl */ `
attribute vec3 tint; attribute float size;
uniform float uScale;
varying vec3 vTint;
void main() {
  vTint = tint;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(size * uScale * projectionMatrix[1][1] / -mv.z, 1.0, 64.0);
}`;
const fragmentShader = /* glsl */ `
uniform sampler2D uSpot;
varying vec3 vTint;
void main() {
  gl_FragColor = vec4(vTint * texture2D(uSpot, gl_PointCoord).a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Sparks {
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, colour: THREE.Color, life: number, size: number, fall: number, drag: number): void;
  update(dt: number, viewHeight: number): void;
  clear(): void;
}

export function makeSparks(scene: THREE.Scene, spot: THREE.Texture, count: number): Sparks {
  const position = new Float32Array(count * 3);
  const tint = new Float32Array(count * 3);
  const size = new Float32Array(count);
  const velocity = new Float32Array(count * 3);
  const colour = new Float32Array(count * 3);
  const life = new Float32Array(count);
  const span = new Float32Array(count).fill(1);
  const fall = new Float32Array(count);
  const drag = new Float32Array(count);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3));
  g.setAttribute('tint', new THREE.BufferAttribute(tint, 3));
  g.setAttribute('size', new THREE.BufferAttribute(size, 1));
  const uniforms = { uSpot: { value: spot }, uScale: { value: 400 } };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const points = new THREE.Points(g, material);
  points.frustumCulled = false;
  points.renderOrder = 5;
  scene.add(points);
  let next = 0;
  return {
    add(x, y, z, vx, vy, vz, c, lasts, big, falls, drags) {
      const i = next;
      next = (next + 1) % count;
      position[i * 3] = x; position[i * 3 + 1] = y; position[i * 3 + 2] = z;
      velocity[i * 3] = vx; velocity[i * 3 + 1] = vy; velocity[i * 3 + 2] = vz;
      colour[i * 3] = c.r; colour[i * 3 + 1] = c.g; colour[i * 3 + 2] = c.b;
      life[i] = lasts; span[i] = lasts; size[i] = big; fall[i] = falls; drag[i] = drags;
    },
    update(dt, viewHeight) {
      uniforms.uScale.value = viewHeight * 0.5;
      for (let i = 0; i < count; i += 1) {
        if (life[i] <= 0) { if (size[i] !== 0) { size[i] = 0; tint[i * 3] = 0; tint[i * 3 + 1] = 0; tint[i * 3 + 2] = 0; position[i * 3 + 1] = -50; } continue; }
        life[i] -= dt;
        const k = Math.max(0, life[i] / span[i]);
        const slow = Math.exp(-drag[i] * dt);
        velocity[i * 3] *= slow;
        velocity[i * 3 + 1] = velocity[i * 3 + 1] * slow - fall[i] * dt;
        velocity[i * 3 + 2] *= slow;
        position[i * 3] += velocity[i * 3] * dt;
        position[i * 3 + 1] += velocity[i * 3 + 1] * dt;
        position[i * 3 + 2] += velocity[i * 3 + 2] * dt;
        const glow = k > 0.75 ? 1 : (k / 0.75) ** 1.6 * (k < 0.35 ? 0.65 + Math.random() * 0.7 : 1);
        tint[i * 3] = colour[i * 3] * glow; tint[i * 3 + 1] = colour[i * 3 + 1] * glow; tint[i * 3 + 2] = colour[i * 3 + 2] * glow;
      }
      g.getAttribute('position').needsUpdate = true;
      g.getAttribute('tint').needsUpdate = true;
      g.getAttribute('size').needsUpdate = true;
    },
    clear() { life.fill(0); },
  };
}

const COLOURS = [0xffb84a, 0xff6a5a, 0x8fd0ff, 0xb79aff, 0x9affb0, 0xffe0a0, 0xff9ac8];

export interface Fireworks {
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
  const amount = kit.quality === 'low' ? 80 : kit.quality === 'medium' ? 150 : 220;

  const burst = (s: Shell): void => {
    c.setHex(COLOURS[Math.floor(Math.random() * COLOURS.length)]).multiplyScalar(4.2);
    second.setHex(COLOURS[Math.floor(Math.random() * COLOURS.length)]).multiplyScalar(4.2);
    const willow = s.kind === 1;
    const ring = s.kind === 2;
    if (willow) c.setHex(0xffc46a).multiplyScalar(3.4);
    const force = willow ? 19 : ring ? 28 : 25 + Math.random() * 9;
    // A ring opens at a slant, so it reads as a hoop and not as a line.
    const tilt = ring ? (Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 0.7) : 0;
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const v = ring ? (Math.random() - 0.5) * 0.12 : Math.random() * 2 - 1;
      const flat = Math.sqrt(1 - v * v);
      const f = force * (willow ? 0.5 + Math.random() * 0.5 : i % 3 === 0 ? 0.55 : 0.94 + Math.random() * 0.1);
      const back = Math.sin(a) * flat;
      sparks.add(s.x, s.y, s.z, Math.cos(a) * flat * f, (v * ct - back * st) * f + 1.5, (v * st + back * ct) * f, i % 3 === 0 ? second : c, willow ? 3 + Math.random() * 1.6 : 1.7 + Math.random() * 0.9, willow ? 0.8 : 1, willow ? 3.6 : 3.2, willow ? 0.75 : 1);
    }
    light.color.copy(c);
    light.position.set(s.x, s.y, s.z);
    flash = 1;
    heard('burst', willow ? 0.7 : 1);
  };

  return {
    clear() { shells = []; wait = 0.5; flash = 0; light.intensity = 0; },
    update(dt, strength) {
      if (strength > 0) {
        wait -= dt;
        if (wait <= 0) {
          const many = strength > 0.85 ? 3 : Math.random() < strength * 0.5 ? 2 : 1;
          for (let i = 0; i < many; i += 1) {
            const vy = 27 + Math.random() * 7;
            shells.push({ x: RAFT.x + (Math.random() - 0.5) * 3, y: 1.5, z: RAFT.z, vx: (Math.random() - 0.5) * 13, vy, vz: (Math.random() - 0.35) * 7, fuse: 1.75 + Math.random() * 0.35, kind: Math.floor(Math.random() * 4) });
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
      flash *= Math.exp(-2.4 * dt);
      light.intensity = flash * (kit.reducedMotion ? 60 : 420);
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
