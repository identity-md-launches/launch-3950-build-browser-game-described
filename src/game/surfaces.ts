// Every surface in the harbour. The pictures are painted here in code when the
// game starts: pale detail that the colour of each part tints, with a matching
// height picture so that light catches the grain, the joints and the weave.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, makeRng, tileField } from './maths';

// Three's relief shading divides by the size of a triangle on the screen. Seen edge on, that is nothing, the
// normal comes out as no number at all, and the glow pass would spread that one point over the whole picture.
// Where it happens the plain normal is used instead.
const reliefShading = THREE.ShaderChunk.bumpmap_pars_fragment;
THREE.ShaderChunk.bumpmap_pars_fragment = reliefShading.replace(
  'return normalize( abs( fDet ) * surf_norm - vGrad );',
  'vec3 bent = abs( fDet ) * surf_norm - vGrad; float bentSize = dot( bent, bent ); return bentSize > 1e-24 && bentSize < 1e24 ? bent / sqrt( bentSize ) : surf_norm;',
);

export const context = (canvas: HTMLCanvasElement): CanvasRenderingContext2D => canvas.getContext('2d') as CanvasRenderingContext2D;

function wrap(canvas: HTMLCanvasElement, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

interface Relief { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

/** Paints a colour picture and a height picture from one rule: shade and height, both 0 to 1, at each point. */
function relief(kit: Kit, size: number, rule: (x: number, y: number, i: number, out: { shade: number; height: number; warm: number }) => void): Relief {
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const cc = context(colour);
  const hc = context(height);
  const ci = cc.createImageData(size, size);
  const hi = hc.createImageData(size, size);
  const at = { shade: 1, height: 0.5, warm: 0 };
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      at.shade = 1; at.height = 0.5; at.warm = 0;
      rule(x / size, y / size, i, at);
      ci.data[i * 4] = clamp(at.shade + at.warm, 0, 1) * 255;
      ci.data[i * 4 + 1] = clamp(at.shade, 0, 1) * 255;
      ci.data[i * 4 + 2] = clamp(at.shade - at.warm, 0, 1) * 255;
      ci.data[i * 4 + 3] = 255;
      const h = clamp(at.height, 0, 1) * 255;
      hi.data[i * 4] = h; hi.data[i * 4 + 1] = h; hi.data[i * 4 + 2] = h; hi.data[i * 4 + 3] = 255;
    }
  }
  cc.putImageData(ci, 0, 0);
  hc.putImageData(hi, 0, 0);
  return { map: wrap(colour, true), bump: wrap(height, false) };
}

export interface Surfaces {
  wood: THREE.MeshStandardMaterial;
  plaster: THREE.MeshStandardMaterial;
  roof: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  /** Weathered rock, for boulders: no joints, only cracks. */
  rock: THREE.MeshStandardMaterial;
  leaf: THREE.MeshStandardMaterial;
  cloth: THREE.MeshStandardMaterial;
  ground: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  /** Window panes. Their glow follows the evening. */
  pane: THREE.MeshStandardMaterial;
  /** The paper of a lantern, to be cloned once for each lantern. */
  paper: THREE.MeshStandardMaterial;
  /** A soft round spot, for sparks, stars of fireworks and fireflies. */
  spot: THREE.CanvasTexture;
  /** A ragged puff, for smoke and mist. */
  puff: THREE.CanvasTexture;
  /** Moves the leaves. Call once a step. */
  breathe(time: number): void;
  /** Broken foam, for the wake. */
  foam: THREE.CanvasTexture;
  /** Ripples as slopes, for the water. */
  ripples: THREE.DataTexture;
}

export function makeSurfaces(kit: Kit): Surfaces {
  const S = 256;
  const grain = tileField(S, 3, 48, 3, 11);
  const blotch = tileField(S, 4, 4, 5, 12);
  const fine = tileField(S, 32, 32, 3, 13);
  const rand = makeRng(14);
  const plankShade = Array.from({ length: 8 }, () => 0.8 + rand() * 0.2);

  const wood = relief(kit, S, (x, y, i, out) => {
    const row = Math.floor(y * 8);
    const inRow = y * 8 - row;
    const joint = Math.min(inRow, 1 - inRow) < 0.045;
    const butt = Math.abs(((x + row * 0.37) % 1) - 0.5) < 0.006;
    out.shade = plankShade[row] * (0.72 + grain[i] * 0.42) * (joint || butt ? 0.45 : 1);
    out.height = joint || butt ? 0 : 0.6 + grain[i] * 0.4;
    out.warm = 0.025;
  });
  const plaster = relief(kit, S, (_x, _y, i, out) => {
    out.shade = 0.8 + blotch[i] * 0.24 + (fine[i] - 0.5) * 0.12;
    out.height = blotch[i] * 0.5 + fine[i] * 0.5;
  });
  const roof = relief(kit, S, (x, y, i, out) => {
    const row = y * 8;
    const down = row - Math.floor(row);
    const across = Math.abs(((x * 8 + (Math.floor(row) % 2) * 0.5) % 1) - 0.5) * 2;
    const curve = Math.sqrt(Math.max(0, 1 - across * across));
    out.shade = 0.5 + curve * 0.32 + blotch[i] * 0.2 - (down > 0.88 ? 0.3 : 0);
    out.height = curve * 0.6 + (1 - down) * 0.4;
  });
  const stone = relief(kit, S, (x, y, i, out) => {
    const row = Math.floor(y * 5);
    const inRow = y * 5 - row;
    const col = (x * 4 + (row % 2) * 0.5) % 1;
    const edge = Math.min(inRow, 1 - inRow, Math.min(col, 1 - col) * 1.2);
    const joint = edge < 0.05 + fine[i] * 0.04;
    out.shade = (0.66 + blotch[i] * 0.4 + (fine[i] - 0.5) * 0.24) * (joint ? 0.55 : 1);
    out.height = joint ? 0.1 : 0.55 + blotch[i] * 0.45;
  });
  const rock = relief(kit, S, (_x, _y, i, out) => {
    const crack = clamp(1 - Math.abs(blotch[i] - 0.52) * 26, 0, 1) * clamp((grain[i] - 0.3) * 3, 0, 1);
    out.shade = (0.62 + grain[i] * 0.22 + fine[i] * 0.24) * (1 - crack * 0.42);
    out.height = (0.35 + fine[i] * 0.35 + grain[i] * 0.3) * (1 - crack * 0.8);
    out.warm = (blotch[i] - 0.5) * 0.09;
  });
  const leaf = relief(kit, S, (_x, _y, i, out) => {
    const f = clamp((fine[i] - 0.3) * 2.2, 0, 1);
    out.shade = 0.5 + f * 0.5;
    out.height = f;
    out.warm = (blotch[i] - 0.5) * 0.12;
  });
  const cloth = relief(kit, S, (x, y, i, out) => {
    const weave = Math.sin(x * Math.PI * 64) * Math.sin(y * Math.PI * 64);
    out.shade = 0.88 + weave * 0.07 + (blotch[i] - 0.5) * 0.14;
    out.height = 0.5 + weave * 0.4;
  });
  const ground = relief(kit, S, (_x, _y, i, out) => {
    out.shade = 0.62 + blotch[i] * 0.3 + (fine[i] - 0.5) * 0.45;
    out.height = blotch[i] * 0.4 + fine[i] * 0.6;
    out.warm = (blotch[i] - 0.5) * 0.08;
  });

  const lit = (r: Relief, roughness: number, bumpScale: number, metalness = 0): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ map: r.map, bumpMap: r.bump, bumpScale, roughness, metalness, vertexColors: true });

  // Window panes: warm paper behind a wooden lattice.
  const paneCanvas = kit.canvas2d(64, 64);
  const pc = context(paneCanvas);
  pc.fillStyle = '#ffd89a';
  pc.fillRect(0, 0, 64, 64);
  const paneFade = pc.createLinearGradient(0, 0, 0, 64);
  paneFade.addColorStop(0, 'rgba(120, 60, 20, 0)');
  paneFade.addColorStop(1, 'rgba(120, 60, 20, 0.5)');
  pc.fillStyle = paneFade;
  pc.fillRect(0, 0, 64, 64);
  pc.fillStyle = '#1a0f08';
  for (let k = 0; k <= 3; k += 1) { pc.fillRect(k * 20.6, 0, 3, 64); pc.fillRect(0, k * 20.6, 64, 3); }
  const paneMap = wrap(paneCanvas, true);

  // Lantern paper: ribs of split bamboo with the light strongest in the belly.
  const paperCanvas = kit.canvas2d(128, 128);
  const lc = context(paperCanvas);
  const belly = lc.createLinearGradient(0, 0, 0, 128);
  belly.addColorStop(0, '#a89884');
  belly.addColorStop(0.45, '#ffffff');
  belly.addColorStop(0.62, '#ffffff');
  belly.addColorStop(1, '#b8a68e');
  lc.fillStyle = belly;
  lc.fillRect(0, 0, 128, 128);
  for (let k = 0; k < 12; k += 1) {
    lc.fillStyle = 'rgba(90, 50, 24, 0.42)';
    lc.fillRect(0, k * 10.7 + 2, 128, 1.6);
  }
  const paperMap = wrap(paperCanvas, true);

  const spotCanvas = kit.canvas2d(64, 64);
  const sc = context(spotCanvas);
  const round = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
  round.addColorStop(0, 'rgba(255, 255, 255, 1)');
  round.addColorStop(0.25, 'rgba(255, 255, 255, 0.65)');
  round.addColorStop(1, 'rgba(255, 255, 255, 0)');
  sc.fillStyle = round;
  sc.fillRect(0, 0, 64, 64);

  const foamCanvas = kit.canvas2d(S, S);
  const fc = context(foamCanvas);
  const fi = fc.createImageData(S, S);
  const bubbles = tileField(S, 14, 14, 3, 21);
  for (let i = 0; i < S * S; i += 1) {
    const edge = Math.abs((i % S) / S - 0.5) * 2;
    const a = clamp((bubbles[i] - 0.42 + edge * 0.16) * 4.5, 0, 1) * (1 - edge ** 6);
    fi.data[i * 4] = 255; fi.data[i * 4 + 1] = 255; fi.data[i * 4 + 2] = 255; fi.data[i * 4 + 3] = a * 255;
  }
  fc.putImageData(fi, 0, 0);

  const puffCanvas = kit.canvas2d(128, 128);
  const uc = context(puffCanvas);
  const ui = uc.createImageData(128, 128);
  const wisps = tileField(128, 4, 4, 4, 41);
  for (let i = 0; i < 128 * 128; i += 1) {
    const d = Math.hypot((i % 128) / 64 - 1, Math.floor(i / 128) / 64 - 1);
    ui.data[i * 4] = 255; ui.data[i * 4 + 1] = 255; ui.data[i * 4 + 2] = 255;
    ui.data[i * 4 + 3] = clamp((1 - d) * 1.25, 0, 1) ** 1.5 * clamp((wisps[i] - 0.22) * 1.9, 0, 1) * 255;
  }
  uc.putImageData(ui, 0, 0);

  const waves = tileField(S, 6, 6, 4, 31);
  const slopes = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const i = y * S + x;
      const dx = waves[y * S + ((x + 1) % S)] - waves[y * S + ((x + S - 1) % S)];
      const dy = waves[((y + 1) % S) * S + x] - waves[((y + S - 1) % S) * S + x];
      slopes[i * 4] = clamp(0.5 + dx * 6, 0, 1) * 255;
      slopes[i * 4 + 1] = clamp(0.5 + dy * 6, 0, 1) * 255;
      slopes[i * 4 + 2] = waves[i] * 255;
      slopes[i * 4 + 3] = 255;
    }
  }
  const ripples = new THREE.DataTexture(slopes, S, S);
  ripples.wrapS = THREE.RepeatWrapping;
  ripples.wrapT = THREE.RepeatWrapping;
  ripples.magFilter = THREE.LinearFilter;
  ripples.minFilter = THREE.LinearMipmapLinearFilter;
  ripples.generateMipmaps = true;
  ripples.anisotropy = 8;
  ripples.needsUpdate = true;

  const groundLook = lit(ground, 0.96, 0.14);

  // A breeze: whatever is made of leaves leans and shivers, more the higher it stands above its root.
  const wind = { value: 0 };
  const leafLook = lit(leaf, 0.85, 0.09);
  leafLook.onBeforeCompile = (shader) => {
    shader.uniforms.uWind = wind;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uWind;').replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        float gust = sin(uWind * 0.9 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.05);
        float lift = max(position.y, 0.0);
        transformed.x += (gust * 0.022 + sin(uWind * 2.7 + instanceMatrix[3].x + position.y) * 0.009) * lift;
        transformed.z += (gust * 0.013 + cos(uWind * 2.3 + instanceMatrix[3].z + position.y * 1.3) * 0.009) * lift;
      #endif`);
  };
  return {
    breathe(time) { wind.value = time; },
    rock: lit(rock, 0.82, 0.11),
    puff: wrap(puffCanvas, true),
    wood: lit(wood, 0.72, 0.022),
    plaster: lit(plaster, 0.9, 0.02),
    roof: lit(roof, 0.55, 0.07),
    stone: lit(stone, 0.88, 0.05),
    leaf: leafLook,
    cloth: lit(cloth, 0.92, 0.005),
    ground: groundLook,
    brass: new THREE.MeshStandardMaterial({ color: 0xd9a441, map: plaster.map, bumpMap: plaster.bump, bumpScale: 0.004, metalness: 0.95, roughness: 0.26 }),
    pane: new THREE.MeshStandardMaterial({ color: 0x8a7a66, map: paneMap, bumpMap: paneMap, bumpScale: 0.02, emissive: 0xffa54a, emissiveMap: paneMap, emissiveIntensity: 0, roughness: 0.4 }),
    paper: new THREE.MeshStandardMaterial({ map: paperMap, bumpMap: paperMap, bumpScale: 0.02, emissiveMap: paperMap, emissiveIntensity: 0, roughness: 0.8 }),
    spot: wrap(spotCanvas, true),
    foam: wrap(foamCanvas, true),
    ripples,
  };
}
