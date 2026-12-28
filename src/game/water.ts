// The bay. The harbour is drawn a second time from below the surface and laid on
// the water, broken by ripples, so every lantern has a long reflection.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Sky } from './sky';
import type { Surfaces } from './surfaces';
import { clamp } from './maths';
import { heightAt } from './places';

const SHORE_SPAN = 300;

const vertexShader = /* glsl */ `
uniform float uTime; uniform mat4 uMirror;
varying vec3 vWorld; varying vec4 vScreen; varying vec2 vSlope;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  float a = w.x * 0.21 + w.z * 0.08 + uTime * 0.9;
  float b = -w.x * 0.11 + w.z * 0.26 + uTime * 1.15;
  float c = w.x * 0.4 - w.z * 0.33 + uTime * 1.7;
  float near = 1.0 - smoothstep(150.0, 250.0, length(w.xz));
  w.y += (0.12 * sin(a) + 0.09 * sin(b) + 0.05 * sin(c)) * near;
  vSlope = vec2(0.0252 * cos(a) - 0.0099 * cos(b) + 0.02 * cos(c), 0.0096 * cos(a) + 0.0234 * cos(b) - 0.0165 * cos(c)) * near;
  vWorld = w.xyz;
  vScreen = uMirror * vec4(w.x, 0.0, w.z, 1.0);
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const fragmentShader = /* glsl */ `
uniform float uTime; uniform float uReflect; uniform float uNight;
uniform vec3 uDeep; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uFog; uniform vec3 uLight; uniform vec3 uLightDir;
uniform float uFogDensity; uniform float uRain; uniform vec3 uShow; uniform vec3 uShowAt;
uniform sampler2D uRipples; uniform sampler2D uShore; uniform sampler2D uPicture;
varying vec3 vWorld; varying vec4 vScreen; varying vec2 vSlope;
/** One ring in each cell, opening where a drop has just fallen. */
float drops(vec2 p, float t) {
  vec2 c = floor(p);
  float h = fract(sin(dot(c, vec2(12.98, 78.23))) * 43758.5);
  float age = fract(t + h);
  float turn = fract(h * 7.7 + floor(t + h) * 0.37);
  vec2 o = vec2(fract(h * 17.3 + turn), fract(h * 91.7 + turn * 3.1)) * 0.4 + 0.3;
  float d = length(fract(p) - o);
  return smoothstep(0.055, 0.0, abs(d - age * 0.29)) * (1.0 - age) * step(0.5, turn);
}
void main() {
  vec3 toEye = cameraPosition - vWorld;
  float far = length(toEye);
  vec3 v = toEye / far;
  vec2 p = vWorld.xz;
  vec3 r1 = texture2D(uRipples, p * 0.045 + vec2(uTime * 0.010, uTime * 0.006)).xyz;
  vec3 r2 = texture2D(uRipples, p.yx * 0.11 + vec2(-uTime * 0.014, uTime * 0.017)).xyz;
  vec3 r3 = texture2D(uRipples, p * 0.31 + vec2(uTime * 0.03, -uTime * 0.026)).xyz;
  vec2 slope = (r1.xy - 0.5) * 0.30 + (r2.yx - 0.5) * 0.26 + (r3.xy - 0.5) * 0.17;
  slope *= mix(1.0, 0.42, smoothstep(25.0, 170.0, far));
  vec3 n = normalize(vec3(-slope.x - vSlope.x * 1.6, 1.0, -slope.y - vSlope.y * 1.6));

  float facing = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = 0.03 + 0.97 * pow(1.0 - facing, 4.2);
  vec3 bounce = reflect(-v, n);
  vec3 mirror = mix(uHorizon, uZenith, 1.0 - pow(1.0 - clamp(bounce.y, 0.0, 1.0), 3.0));
  if (uReflect > 0.5) {
    vec2 uv = vScreen.xy / vScreen.w;
    vec2 bend = vec2(n.x, n.z) * 0.16 / (1.0 + far * 0.012);
    vec3 s0 = texture2D(uPicture, clamp(uv + bend * vec2(0.55, 1.0), 0.002, 0.998)).rgb;
    vec3 s1 = texture2D(uPicture, clamp(uv + bend * vec2(-0.3, 2.1), 0.002, 0.998)).rgb;
    vec3 s2 = texture2D(uPicture, clamp(uv + bend * vec2(0.8, -1.5), 0.002, 0.998)).rgb;
    mirror = s0 * 0.5 + s1 * 0.27 + s2 * 0.23;
    // A point with no colour in the picture must not reach the glow pass.
    if (!(mirror.r >= 0.0 && mirror.g >= 0.0 && mirror.b >= 0.0 && mirror.r + mirror.g + mirror.b < 900.0)) mirror = uHorizon;
  }

  // The bed shows through where it is shallow, and the edge of the land breaks white.
  vec2 at = p / ${SHORE_SPAN.toFixed(1)} + 0.5;
  float inside = step(0.0, at.x) * step(at.x, 1.0) * step(0.0, at.y) * step(at.y, 1.0);
  float bed = texture2D(uShore, at).r * inside;
  float shallow = smoothstep(0.35, 0.95, bed);
  float daylight = 1.0 - uNight * 0.82;
  vec3 body = mix(uDeep, uDeep * vec3(1.25, 1.5, 1.32) + vec3(0.035, 0.055, 0.04) * daylight, shallow);
  body *= 0.75 + 0.5 * r1.z;
  vec3 colour = mix(body, mirror, clamp(fresnel, 0.0, 0.94));

  float glint = pow(max(dot(bounce, uLightDir), 0.0), 240.0);
  colour += uLight * glint * 0.9;
  // A shell bursting over the bay lays its colour on every wave that leans that way.
  if (uShow.r + uShow.g + uShow.b > 0.004) {
    vec3 toShow = normalize(uShowAt - vWorld);
    vec3 rough = normalize(vec3(n.x * 1.7, 1.0, n.z * 1.7));
    vec3 off = reflect(-v, rough);
    float lined = max(dot(normalize(vec3(off.x, 0.0, off.z)), normalize(vec3(toShow.x, 0.0, toShow.z))), 0.0);
    colour += uShow * (pow(lined, 34.0) * smoothstep(0.12, 0.55, off.y) * (0.25 + r3.z) * 0.8 + pow(max(dot(off, toShow), 0.0), 9.0) * 0.35);
  }
  float lap = smoothstep(0.76, 0.99, bed + (r2.z - 0.5) * 0.24 + sin(uTime * 0.7 + p.x * 0.12 + p.y * 0.1) * 0.025) * inside;
  colour = mix(colour, (uHorizon * 0.7 + 0.18) * daylight, lap * 0.55 * smoothstep(0.3, 0.62, r3.z));

  if (uRain > 0.01) {
    float rings = drops(p * 0.95, uTime * 1.25) + drops(p * 1.5 + 7.3, uTime * 1.55);
    colour += (uHorizon * 0.5 + 0.12) * rings * uRain * 0.5 * (1.0 - smoothstep(14.0, 62.0, far));
  }

  float haze = 1.0 - exp(-uFogDensity * uFogDensity * far * far);
  gl_FragColor = vec4(mix(colour, uFog, haze), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Water {
  /** Seconds since the harbour was made. Everything afloat rides the swell by this clock. */
  readonly time: number;
  /** `show` is the light of a firework, if one is burning. */
  update(dt: number, rain: number, show: THREE.PointLight): void;
  /** Draws the reflection. Call before the scene itself is drawn. */
  reflect(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera): void;
}

export function makeWater(kit: Kit, scene: THREE.Scene, sky: Sky, surfaces: Surfaces): Water {
  const N = 320;
  const bed = new Uint8Array(N * N);
  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      const h = heightAt(((x + 0.5) / N - 0.5) * SHORE_SPAN, ((y + 0.5) / N - 0.5) * SHORE_SPAN);
      bed[y * N + x] = clamp((h + 4) / 4.2, 0, 1) * 255;
    }
  }
  const shore = new THREE.DataTexture(bed, N, N, THREE.RedFormat);
  shore.magFilter = THREE.LinearFilter;
  shore.minFilter = THREE.LinearFilter;
  shore.unpackAlignment = 1;
  shore.needsUpdate = true;

  const picture = new THREE.WebGLRenderTarget(512, 288, { type: THREE.HalfFloatType });
  const uniforms = {
    uTime: { value: 0 }, uReflect: { value: 0 }, uNight: { value: 0 },
    uMirror: { value: new THREE.Matrix4() },
    uDeep: { value: sky.waterColour }, uHorizon: { value: sky.horizon }, uZenith: { value: sky.zenith }, uFog: { value: sky.fog.color },
    uLight: { value: new THREE.Color() }, uLightDir: { value: sky.lightDirection }, uFogDensity: { value: sky.fog.density }, uRain: { value: 0 }, uShow: { value: new THREE.Color(0) }, uShowAt: { value: new THREE.Vector3(0, 40, -112) },
    uRipples: { value: surfaces.ripples }, uShore: { value: shore }, uPicture: { value: picture.texture },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader });
  const plane = new THREE.PlaneGeometry(520, 520, 150, 150);
  plane.rotateX(-Math.PI / 2);
  const surface = new THREE.Mesh(plane, material);
  surface.frustumCulled = false;
  // Beyond the bay the sea runs flat to the haze.
  const outer = new THREE.RingGeometry(250, 1100, 64, 1);
  outer.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(outer, material);
  sea.position.y = -0.04;
  sea.frustumCulled = false;
  scene.add(surface, sea);

  const below = new THREE.PerspectiveCamera();
  const size = new THREE.Vector2();
  const forward = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const clip = new THREE.Vector4();
  const corner = new THREE.Vector4();
  const level = new THREE.Plane();
  const up = new THREE.Vector3(0, 1, 0);

  return {
    get time() { return uniforms.uTime.value; },
    update(dt, rain, show) {
      uniforms.uShow.value.copy(show.color).multiplyScalar(show.intensity * 0.0021);
      uniforms.uShowAt.value.copy(show.position);
      uniforms.uTime.value += dt;
      uniforms.uRain.value = rain;
      uniforms.uFogDensity.value = sky.fog.density;
      uniforms.uNight.value = sky.night;
      uniforms.uLight.value.copy(sky.sun.color).multiplyScalar(sky.sun.intensity * 0.75);
    },
    reflect(renderer, camera) {
      const on = kit.quality !== 'low';
      uniforms.uReflect.value = on ? 1 : 0;
      renderer.shadowMap.autoUpdate = true;
      if (!on) return;
      renderer.getDrawingBufferSize(size);
      const share = kit.quality === 'high' ? 0.5 : 0.36;
      const w = Math.max(64, Math.floor(size.x * share));
      const h = Math.max(64, Math.floor(size.y * share));
      if (picture.width !== w || picture.height !== h) picture.setSize(w, h);

      // The same eye, as far below the water as the player's is above it: a point on
      // the water shows whatever that lower eye sees through the same point.
      camera.updateMatrixWorld();
      camera.getWorldDirection(forward);
      below.position.set(camera.position.x, -camera.position.y, camera.position.z);
      below.lookAt(aim.set(camera.position.x + forward.x, -(camera.position.y + forward.y), camera.position.z + forward.z));
      below.near = camera.near;
      below.far = camera.far;
      below.updateMatrixWorld();
      below.projectionMatrix.copy(camera.projectionMatrix);
      uniforms.uMirror.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
      uniforms.uMirror.value.multiply(below.projectionMatrix).multiply(below.matrixWorldInverse);

      // Cut away everything under the surface (Lengyel's oblique near plane).
      level.setFromNormalAndCoplanarPoint(up, aim.set(0, 0.02, 0)).applyMatrix4(below.matrixWorldInverse);
      clip.set(level.normal.x, level.normal.y, level.normal.z, level.constant);
      const m = below.projectionMatrix.elements;
      corner.set((Math.sign(clip.x) + m[8]) / m[0], (Math.sign(clip.y) + m[9]) / m[5], -1, (1 + m[10]) / m[14]);
      clip.multiplyScalar(2 / clip.dot(corner));
      m[2] = clip.x; m[6] = clip.y; m[10] = clip.z + 1; m[14] = clip.w;

      surface.visible = false;
      sea.visible = false;
      renderer.setRenderTarget(picture);
      renderer.clear();
      renderer.render(scene, below);
      renderer.setRenderTarget(null);
      // The shadows drawn for this picture serve the view itself: they need not be drawn twice in a frame.
      renderer.shadowMap.autoUpdate = false;
      surface.visible = true;
      sea.visible = true;
    },
  };
}
