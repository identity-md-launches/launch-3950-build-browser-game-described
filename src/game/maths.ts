// Small shared sums: easing, random numbers and noise. No state.

export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
export const smooth = (edge0: number, edge1: number, v: number): number => {
  const k = clamp((v - edge0) / (edge1 - edge0), 0, 1);
  return k * k * (3 - 2 * k);
};
/** How far to move toward a target this frame so that it feels the same at any frame rate. */
export const ease = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt);
/** The shortest way round from one heading to another. */
export const turnTo = (from: number, to: number): number => {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};

/** A repeatable random number generator, so the harbour is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hash = (x: number, y: number): number => {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};

/** Smooth value noise, 0 to 1. */
export function noise(x: number, y: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  let tx = x - x0;
  let ty = y - y0;
  tx = tx * tx * (3 - 2 * tx);
  ty = ty * ty * (3 - 2 * ty);
  return lerp(lerp(hash(x0, y0), hash(x0 + 1, y0), tx), lerp(hash(x0, y0 + 1), hash(x0 + 1, y0 + 1), tx), ty);
}

/** Four octaves of noise, 0 to 1. */
export const fbm = (x: number, y: number): number =>
  (noise(x, y) * 8 + noise(x * 2.03 + 9, y * 2.03) * 4 + noise(x * 4.1, y * 4.1 + 5) * 2 + noise(x * 8.3 + 3, y * 8.3)) / 15;

/** Tiling fractal noise, size x size values from 0 to 1. The two periods may differ, for grain. */
export function tileField(size: number, periodX: number, periodY: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let px = periodX;
  let py = periodY;
  for (let o = 0; o < octaves; o += 1) {
    const lattice = new Float32Array(px * py);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    for (let y = 0; y < size; y += 1) {
      const fy = (y / size) * py;
      const y0 = Math.floor(fy);
      const y1 = (y0 + 1) % py;
      const ty = smooth(0, 1, fy - y0);
      for (let x = 0; x < size; x += 1) {
        const fx = (x / size) * px;
        const x0 = Math.floor(fx);
        const x1 = (x0 + 1) % px;
        const tx = smooth(0, 1, fx - x0);
        out[y * size + x] += amp * lerp(lerp(lattice[y0 * px + x0], lattice[y0 * px + x1], tx), lerp(lattice[y1 * px + x0], lattice[y1 * px + x1], tx), ty);
      }
    }
    total += amp;
    amp *= 0.5;
    px *= 2;
    py *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}
