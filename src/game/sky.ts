// The evening itself: the sky from late afternoon to night, the sun that sets in
// the harbour mouth, the moon that follows, and the light both throw on the bay.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, lerp, smooth } from './maths';

interface Hour {
  at: number;
  zenith: number; horizon: number; glow: number; fog: number; water: number;
  light: number; power: number; ambient: number;
}

// The palette of the evening. `at` is the time of day from 0 (late afternoon) to 1 (night).
const HOURS: Hour[] = [
  { at: 0.0, zenith: 0x4f8fc4, horizon: 0xf0d6a4, glow: 0xffd27c, fog: 0xd6c4a2, water: 0x1f6470, light: 0xffdca4, power: 3.6, ambient: 1.35 },
  { at: 0.22, zenith: 0x4a78b4, horizon: 0xf2b274, glow: 0xffb052, fog: 0xcf9f7c, water: 0x1f5866, light: 0xffc27a, power: 3.2, ambient: 1.25 },
  { at: 0.4, zenith: 0x3c4a8c, horizon: 0xff8a58, glow: 0xff6a34, fog: 0xc47c70, water: 0x243f5c, light: 0xff8f52, power: 2, ambient: 1.1 },
  { at: 0.52, zenith: 0x232a62, horizon: 0xb8607c, glow: 0xe05a50, fog: 0x64486e, water: 0x182c4c, light: 0xc87a86, power: 0.35, ambient: 1 },
  { at: 0.66, zenith: 0x10183e, horizon: 0x3c4478, glow: 0x6a4070, fog: 0x283058, water: 0x0e1c38, light: 0x9fb4ff, power: 1.35, ambient: 1 },
  { at: 1.0, zenith: 0x0a1030, horizon: 0x232c5a, glow: 0x2a2c58, fog: 0x1a2248, water: 0x0a162e, light: 0xa8bcff, power: 1.9, ambient: 1.3 },
];

const vertexShader = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const fragmentShader = /* glsl */ `
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow; uniform vec3 uFog; uniform vec3 uSun; uniform vec3 uMoon;
uniform float uNight; uniform float uTime; uniform float uDisc; uniform float uRain; uniform float uBow;
varying vec3 vDir;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec3 d = normalize(vDir);
  float up = clamp(d.y, 0.0, 1.0);
  vec3 sky = mix(uHorizon, uZenith, 1.0 - pow(1.0 - up, 3.2));
  float toSun = clamp(dot(d, uSun), 0.0, 1.0);
  float low = pow(1.0 - up, 6.0);
  sky += uGlow * (pow(toSun, 7.0) * 0.24 * low + pow(toSun, 120.0) * 0.32) * (1.0 - uNight * 0.9);
  // Long, thin clouds that catch the colour of the sun from below.
  vec2 c = d.xz / (up + 0.16) * vec2(0.75, 2.1) + vec2(uTime * 0.006, 0.0);
  float n = vnoise(c) * 0.5 + vnoise(c * 2.1 + 4.0) * 0.27 + vnoise(c * 4.3) * 0.15 + vnoise(c * 8.7) * 0.08;
  float cloud = smoothstep(0.5 - uRain * 0.3, 0.8 - uRain * 0.28, n) * smoothstep(0.015, 0.16, up) * (1.0 - smoothstep(0.55, 0.95, up));
  vec3 lit = mix(uHorizon * 1.05 + uGlow * pow(toSun, 3.0) * 0.5, uZenith * 1.7 + 0.01, uNight);
  sky = mix(sky, lit, cloud * mix(0.62, 0.3, uNight));
  sky = mix(sky, vec3(dot(sky, vec3(0.3, 0.5, 0.2))) * vec3(0.8, 0.86, 0.95), uRain * 0.42);
  // The rainbow after the shower, where a rainbow stands: 42 degrees about the point opposite the sun.
  if (uBow > 0.01 && d.y > 0.0) {
    float t = (degrees(acos(clamp(-dot(d, uSun), -1.0, 1.0))) - 39.6) / 3.6;
    float band = smoothstep(0.0, 0.16, t) * (1.0 - smoothstep(0.84, 1.0, t));
    vec3 hues = vec3(smoothstep(0.42, 0.78, t) + 0.3 * (1.0 - smoothstep(0.0, 0.3, t)), smoothstep(0.16, 0.46, t) * (1.0 - smoothstep(0.66, 0.94, t)), 1.0 - smoothstep(0.24, 0.58, t));
    sky += hues * band * uBow * 0.3 * smoothstep(0.0, 0.05, d.y) + vec3(0.05) * uBow * (1.0 - smoothstep(-6.0, 0.4, t));
  }
  // Stars, each in a cell of its own, twinkling slowly.
  if (uNight > 0.01 && d.y > 0.0) {
    // Drawn on three faces about the eye, so that none is stretched near the horizon.
    vec3 a = abs(d);
    vec2 face = a.y > a.x && a.y > a.z ? d.xz / a.y : a.x > a.z ? d.yz / a.x + 5.0 : d.xy / a.z + 11.0;
    // The river of stars: a pale band across the sky with dark places in it.
    vec3 pole = normalize(vec3(0.5, 0.42, -0.76));
    float across = dot(d, pole);
    float veil = vnoise(d.xz * 5.0 + d.y * 3.0) * 0.6 + vnoise(d.zx * 12.0 + d.y * 7.0) * 0.4;
    float river = exp(-across * across * 26.0) * smoothstep(0.22, 0.75, veil);
    float clear = uNight * smoothstep(0.02, 0.28, d.y) * (1.0 - cloud);
    sky += vec3(0.30, 0.34, 0.56) * river * clear * 0.2;
    for (int layer = 0; layer < 2; layer += 1) {
      vec2 s = face * (layer == 0 ? 34.0 : 78.0) + float(layer) * 3.7;
      vec2 cell = floor(s);
      float h = hash(cell);
      vec2 off = vec2(hash(cell + 7.0), hash(cell + 13.0)) * 0.6 + 0.2;
      float r = length(fract(s) - off);
      float wide = layer == 0 ? 0.052 + 0.03 * hash(cell + 3.0) : 0.085;
      float star = smoothstep(wide, 0.0, r) * step(layer == 0 ? 0.86 : 0.9 - river * 0.45, h);
      star *= 0.62 + 0.38 * sin(uTime * (0.7 + hash(cell + 21.0) * 2.4) + h * 400.0);
      vec3 hue = mix(vec3(1.0, 0.86, 0.7), vec3(0.74, 0.85, 1.0), hash(cell + 5.0));
      sky += hue * star * clear * (layer == 0 ? 2.1 : 0.75);
    }
  }
  float sunEdge = smoothstep(0.99935, 0.9996, dot(d, uSun));
  sky += vec3(6.0, 3.6, 1.7) * sunEdge * uDisc * smoothstep(-0.01, 0.02, d.y);
  float m = min(dot(d, uMoon), 1.0);
  sky += vec3(0.95, 1.0, 1.15) * (smoothstep(0.99955, 0.99972, m) * 1.7 + pow(max(m, 0.0), 700.0) * 0.28 + pow(max(m, 0.0), 40.0) * 0.05) * uNight;
  // The bottom of the sky is the far haze, so the sea has no hard edge.
  sky = mix(uFog, sky, smoothstep(-0.02, 0.085, d.y));
  gl_FragColor = vec4(sky, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Sky {
  /** The one light that casts shadows: the sun, and later the moon. */
  sun: THREE.DirectionalLight;
  fog: THREE.FogExp2;
  waterColour: THREE.Color;
  horizon: THREE.Color;
  zenith: THREE.Color;
  lightDirection: THREE.Vector3;
  /** 0 by day, 1 at night. */
  readonly night: number;
  /** `day` is 0 to 1. The focus is where the shadows are drawn, the eye is where the sky is centred. */
  update(dt: number, day: number, focus: THREE.Vector3, eye: THREE.Vector3, rain: number, rainbow: number): void;
}

export function makeSky(kit: Kit, scene: THREE.Scene): Sky {
  const uniforms = {
    uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uFog: { value: new THREE.Color() },
    uSun: { value: new THREE.Vector3(0, 1, 0) }, uMoon: { value: new THREE.Vector3(0.62, 0.5, 0.35).normalize() },
    uNight: { value: 0 }, uTime: { value: 0 }, uDisc: { value: 1 },
    uRain: { value: 0 }, uBow: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, side: THREE.BackSide, depthWrite: false, fog: false });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), material);
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  scene.add(dome);

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  const mapSize = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(mapSize, mapSize);
  const reach = 46;
  sun.shadow.camera.left = -reach; sun.shadow.camera.right = reach;
  sun.shadow.camera.top = reach; sun.shadow.camera.bottom = -reach;
  sun.shadow.camera.near = 10; sun.shadow.camera.far = 260;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.06;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x3a4a3a, 0.6);
  scene.add(hemi);
  const fog = new THREE.FogExp2(0xffffff, 0.0036);
  scene.fog = fog;

  // What every lit surface reflects: this same sky, taken again every few seconds as it changes.
  const mirrorScene = new THREE.Scene();
  mirrorScene.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 12), material));
  const generator = new THREE.PMREMGenerator(kit.renderer);
  let taken: THREE.WebGLRenderTarget | null = null;
  let takenAt = -1;

  const a = new THREE.Color();
  const b = new THREE.Color();
  const mix = (out: THREE.Color, from: number, to: number, k: number) => out.copy(a.setHex(from)).lerp(b.setHex(to), k);
  const lightDirection = new THREE.Vector3();
  const waterColour = new THREE.Color();
  let night = 0;

  return {
    sun, fog, waterColour, lightDirection,
    horizon: uniforms.uHorizon.value,
    zenith: uniforms.uZenith.value,
    get night() { return night; },
    update(dt, day, focus, eye, rain, rainbow) {
      uniforms.uRain.value = rain;
      uniforms.uBow.value = rainbow;
      let i = 0;
      while (i < HOURS.length - 2 && HOURS[i + 1].at < day) i += 1;
      const from = HOURS[i];
      const to = HOURS[i + 1];
      const k = clamp((day - from.at) / (to.at - from.at), 0, 1);
      mix(uniforms.uZenith.value, from.zenith, to.zenith, k);
      mix(uniforms.uHorizon.value, from.horizon, to.horizon, k);
      mix(uniforms.uGlow.value, from.glow, to.glow, k);
      mix(uniforms.uFog.value, from.fog, to.fog, k);
      mix(waterColour, from.water, to.water, k);
      fog.color.copy(uniforms.uFog.value);
      night = smooth(0.48, 0.7, day);
      uniforms.uNight.value = night;
      uniforms.uTime.value += dt;
      const elevation = lerp(0.42, -0.12, smooth(-0.35, 0.62, day));
      const azimuth = lerp(-0.62, -0.16, day);
      uniforms.uSun.value.set(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), -Math.cos(azimuth) * Math.cos(elevation));
      uniforms.uDisc.value = 1 - smooth(0.5, 0.56, day);

      // The sun hands over to the moon while neither is strong.
      const moonlit = day > 0.55;
      lightDirection.copy(moonlit ? uniforms.uMoon.value : uniforms.uSun.value);
      if (!moonlit) lightDirection.y = Math.max(lightDirection.y, 0.07);
      lightDirection.normalize();
      mix(sun.color, from.light, to.light, k);
      const handover = moonlit ? smooth(0.55, 0.66, day) : 1 - smooth(0.46, 0.55, day);
      sun.intensity = lerp(from.power, to.power, k) * handover * (1 - rain * 0.5);
      sun.target.position.copy(focus);
      sun.position.copy(focus).addScaledVector(lightDirection, 130);
      hemi.color.copy(uniforms.uZenith.value).lerp(uniforms.uHorizon.value, 0.45);
      hemi.groundColor.copy(waterColour).multiplyScalar(0.6);
      hemi.intensity = lerp(from.ambient, to.ambient, k) * 1.25;
      dome.position.copy(eye);

      if (takenAt < 0 || Math.abs(day - takenAt) > 0.02) {
        takenAt = day;
        const next = generator.fromScene(mirrorScene, 0.03, 0.1, 100, { size: 64 });
        scene.environment = next.texture;
        scene.environmentIntensity = 0.52;
        taken?.dispose();
        taken = next;
      }
    },
  };
}
