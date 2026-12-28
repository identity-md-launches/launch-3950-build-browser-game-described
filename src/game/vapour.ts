// Smoke from the chimneys and mist on the water: soft pictures that always face the
// eye. All of them are one mesh, and their drifting is worked out where they are drawn.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { makeRng } from './maths';
import { heightAt } from './places';
import type { Surfaces } from './surfaces';

const vertexShader = /* glsl */ `
attribute vec4 root; attribute float kind;
uniform float uTime; uniform float uSmoke; uniform float uMist;
varying vec2 vUv; varying float vFade; varying float vFar;
void main() {
  vUv = uv;
  vec3 at = root.xyz;
  vec2 size;
  float turn = root.w * 6.283;
  if (kind < 0.5) {
    // A puff leaves the chimney small, leans with the breeze, widens and thins away.
    float age = fract(uTime * 0.052 + root.w);
    at += vec3(age * age * 7.0 + sin(uTime * 0.4 + root.w * 9.0) * 0.3 * age, age * 8.5, age * age * 4.0);
    size = vec2(0.45 + age * 2.9);
    vFade = smoothstep(0.0, 0.12, age) * (1.0 - age) * uSmoke;
    turn += age * 1.2;
  } else {
    // A bank of mist lies low and long and slides with the tide.
    at.x += sin(uTime * 0.03 + root.w * 20.0) * 9.0;
    at.z += cos(uTime * 0.024 + root.w * 13.0) * 7.0;
    size = vec2(26.0 + root.w * 16.0, 2.3 + root.w * 1.1);
    vFade = uMist * (0.7 + 0.3 * sin(uTime * 0.11 + root.w * 30.0));
    turn = 0.0;
  }
  vec4 mv = viewMatrix * vec4(at, 1.0);
  vec2 corner = position.xy;
  corner = vec2(corner.x * cos(turn) - corner.y * sin(turn), corner.x * sin(turn) + corner.y * cos(turn)) * size;
  mv.xy += corner;
  vFar = -mv.z;
  // Never a wall across the eye.
  vFade *= smoothstep(kind < 0.5 ? 2.0 : 12.0, kind < 0.5 ? 8.0 : 40.0, vFar);
  gl_Position = projectionMatrix * mv;
}`;
const fragmentShader = /* glsl */ `
uniform sampler2D uPuff; uniform vec3 uColour; uniform vec3 uFog; uniform float uFogDensity;
varying vec2 vUv; varying float vFade; varying float vFar;
void main() {
  float a = texture2D(uPuff, vUv).a * vFade;
  if (a < 0.004) discard;
  float haze = 1.0 - exp(-uFogDensity * uFogDensity * vFar * vFar);
  gl_FragColor = vec4(mix(uColour, uFog, haze), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Vapour {
  /** `colour` is the light on it, `mist` how much lies on the water, 0 to 1. */
  update(time: number, colour: THREE.Color, fog: THREE.FogExp2, mist: number, rain: number, night: number): void;
}

export function makeVapour(kit: Kit, scene: THREE.Scene, surfaces: Surfaces, chimneys: readonly THREE.Vector3[]): Vapour {
  const rand = makeRng(707);
  const roots: number[] = [];
  const kinds: number[] = [];
  const each = kit.quality === 'low' ? 7 : 12;
  for (const c of chimneys) for (let i = 0; i < each; i += 1) { roots.push(c.x, c.y, c.z, (i + rand() * 0.5) / each); kinds.push(0); }
  const banks = kit.quality === 'low' ? 8 : 18;
  while (kinds.length < chimneys.length * each + banks) {
    const a = rand() * Math.PI * 2;
    const r = 40 + rand() * 90;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (heightAt(x, z) > 0.4) continue;
    // Its foot has thinned to nothing where it meets the water, so no line shows.
    roots.push(x, 2.5, z, rand());
    kinds.push(1);
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('root', new THREE.InstancedBufferAttribute(new Float32Array(roots), 4));
  g.setAttribute('kind', new THREE.InstancedBufferAttribute(new Float32Array(kinds), 1));
  g.instanceCount = kinds.length;
  const uniforms = {
    uTime: { value: 0 }, uSmoke: { value: 0 }, uMist: { value: 0 }, uPuff: { value: surfaces.puff },
    uColour: { value: new THREE.Color() }, uFog: { value: new THREE.Color() }, uFogDensity: { value: 0 },
  };
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  mesh.layers.set(1);
  scene.add(mesh);
  return {
    update(time, colour, fog, mist, rain, night) {
      uniforms.uTime.value = time;
      uniforms.uSmoke.value = (0.5 - rain * 0.2) * (1 - night * 0.35);
      uniforms.uMist.value = mist * 0.5;
      uniforms.uColour.value.copy(colour).lerp(fog.color, 0.35).multiplyScalar(1.12);
      uniforms.uFog.value.copy(fog.color);
      uniforms.uFogDensity.value = fog.density;
    },
  };
}
