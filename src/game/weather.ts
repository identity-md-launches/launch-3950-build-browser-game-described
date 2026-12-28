// The weather of the evening: a short sun shower while the light is still gold, the
// rainbow after it, clear air for the fireworks, and a thin mist when it is late.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, lerp, makeRng, smooth } from './maths';

const RAIN_FROM = 0.2;
const RAIN_TO = 0.355;

/** How hard it rains, 0 to 1. */
export const rainAt = (day: number): number => smooth(RAIN_FROM, RAIN_FROM + 0.045, day) * (1 - smooth(RAIN_TO - 0.05, RAIN_TO, day));
/** How clear the rainbow is, 0 to 1. */
export const rainbowAt = (day: number): number => smooth(0.255, 0.33, day) * (1 - smooth(0.41, 0.475, day));
/** How thick the air is. */
export const hazeAt = (day: number): number => lerp(0.0036, 0.003, smooth(0, 0.14, day)) + rainAt(day) * 0.0019 + smooth(0.88, 1, day) * 0.0015;

/** How much mist lies on the water, 0 to 1: some in the first light haze, a little at dusk, more when it is late. */
export const mistAt = (day: number): number => Math.max(0.5 * (1 - smooth(0, 0.16, day)), rainAt(day) * 0.5, 0.42 * smooth(0.44, 0.56, day), smooth(0.86, 1, day) * 0.8);

const vertexShader = /* glsl */ `
attribute float end;
uniform float uTime; uniform vec3 uEye;
varying float vFade;
const vec3 BOX = vec3(44.0, 22.0, 44.0);
void main() {
  vec3 fall = vec3(1.6, -19.0, 0.9);
  vec3 p = position * BOX + fall * uTime * (0.85 + position.x * 0.3);
  p = mod(p - uEye, BOX) - BOX * 0.5 + uEye;
  p.y = p.y + 6.0;
  float away = length(p.xz - uEye.xz);
  p -= fall * 0.026 * end;
  vFade = smoothstep(1.5, 5.0, away) * (1.0 - smoothstep(15.0, 22.0, away)) * step(0.05, p.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const fragmentShader = /* glsl */ `
uniform vec3 uColour; uniform float uRain;
varying float vFade;
void main() {
  gl_FragColor = vec4(uColour, vFade * uRain * 0.34);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** The falling drops. They follow the eye, so a few thousand fill the whole bay. */
export function makeRain(kit: Kit, scene: THREE.Scene, light: THREE.Color): (dt: number, rain: number, eye: THREE.Vector3) => void {
  const count = kit.quality === 'low' ? 600 : 1700;
  const rand = makeRng(61);
  const position = new Float32Array(count * 6);
  const end = new Float32Array(count * 2);
  for (let i = 0; i < count; i += 1) {
    const x = rand();
    const y = rand();
    const z = rand();
    position.set([x, y, z, x, y, z], i * 6);
    end[i * 2 + 1] = 1;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3));
  g.setAttribute('end', new THREE.BufferAttribute(end, 1));
  const uniforms = { uTime: { value: 0 }, uEye: { value: new THREE.Vector3() }, uRain: { value: 0 }, uColour: { value: new THREE.Color() } };
  const drops = new THREE.LineSegments(g, new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false }));
  drops.frustumCulled = false;
  drops.renderOrder = 6;
  scene.add(drops);
  const white = new THREE.Color(0xffffff);
  return (dt, rain, eye) => {
    drops.visible = rain > 0.01;
    if (!drops.visible) return;
    uniforms.uTime.value += dt;
    uniforms.uRain.value = clamp(rain, 0, 1);
    uniforms.uEye.value.copy(eye);
    uniforms.uColour.value.copy(light).lerp(white, 0.45);
  };
}
