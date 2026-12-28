// Where everything is: the shape of the bay, the four jetties and the floating
// lanterns. The land, the water, the ferry and the people all read this file, so
// what is drawn and what the ferry touches are the same shape.
import { clamp, fbm, lerp, smooth, turnTo } from './maths';

export type PlaceId = 'quay' | 'grove' | 'shrine' | 'light';

export interface Jetty {
  id: PlaceId;
  /** As it is written on the signs: "Market Quay". */
  title: string;
  /** Unit vector from the middle of the bay toward the shore. */
  outX: number;
  outZ: number;
  /** The end over the water, where passengers wait. */
  endX: number;
  endZ: number;
  /** Where the planks meet the land. */
  shoreX: number;
  shoreZ: number;
  /** Where the ferry lies when it is tied up, across the end. */
  berthX: number;
  berthZ: number;
}

export const DECK_Y = 1.15;
export const JETTY_LENGTH = 15;
export const ROCK = { x: 54, z: -86 };
export const ISLET = { x: -42, z: -46 };
/** Where the fireworks go up: a raft out by the harbour mouth. */
export const RAFT = { x: -12, z: -112 };
/** Beyond this the tide leans on the ferry and brings it home. */
export const TIDE_EDGE = 116;

const MOUTH = -Math.PI / 2;

interface Mound { x: number; z: number; r: number; h: number }
const MOUNDS: Mound[] = [
  { x: ROCK.x, z: ROCK.z, r: 19, h: 3.6 },
  { x: ISLET.x, z: ISLET.z, r: 11, h: 1.9 },
  { x: -120, z: -330, r: 90, h: 34 },
  { x: 60, z: -380, r: 74, h: 24 },
];
export const FAR_ISLES = [MOUNDS[2], MOUNDS[3]];

const shoreRadius = (angle: number): number =>
  110 + 7 * Math.sin(3 * angle + 1) + 5 * Math.sin(5 * angle + 0.7) + 2 * Math.sin(11 * angle);

/** 1 in the harbour mouth, 0 where there is land behind the shore. */
export const mouth = (x: number, z: number): number => 1 - smooth(0.5, 0.86, Math.abs(turnTo(MOUTH, Math.atan2(z, x))));

/** Height of the ground above still water. Negative is the sea bed. */
export function heightAt(x: number, z: number): number {
  const distance = Math.hypot(x, z);
  const beyond = distance - shoreRadius(Math.atan2(z, x));
  let h = beyond < 0
    ? Math.max(-6, beyond * 0.3)
    : 1.5 * (1 - Math.exp(-beyond / 2.6)) + smooth(17, 130, beyond) * (12 + 46 * fbm(x * 0.013 + 7, z * 0.013 + 3)) + smooth(4, 30, beyond) * fbm(x * 0.09, z * 0.09) * 1.4;
  h = lerp(h, -6, mouth(x, z));
  for (const m of MOUNDS) {
    const k = 1 - ((x - m.x) ** 2 + (z - m.z) ** 2) / (m.r * m.r);
    if (k > 0) h = Math.max(h, -6 + (m.h + 6) * Math.pow(smooth(0, 1, k), 0.55) + (fbm(x * 0.22, z * 0.22) - 0.5) * Math.min(2.2, m.h * 0.35) * k + (m.h > 10 ? (fbm(x * 0.021 + 3, z * 0.021) - 0.55) * m.h * 1.5 * smooth(0, 0.6, k) : 0));
  }
  return h;
}

function makeJetty(id: PlaceId, title: string, angle: number): Jetty {
  const outX = Math.cos(angle);
  const outZ = Math.sin(angle);
  let r = 40;
  while (r < 150 && heightAt(outX * r, outZ * r) < 0.7) r += 0.25;
  const end = r - JETTY_LENGTH;
  return {
    id, title, outX, outZ,
    endX: outX * end, endZ: outZ * end,
    shoreX: outX * r, shoreZ: outZ * r,
    berthX: outX * (end - 3.3), berthZ: outZ * (end - 3.3),
  };
}

export const JETTIES: Jetty[] = [
  makeJetty('quay', 'Market Quay', Math.PI / 2),
  makeJetty('grove', 'Orange Grove', Math.PI - 0.12),
  makeJetty('shrine', 'Pine Shrine', 0.3),
  makeJetty('light', 'Lighthouse Rock', Math.atan2(ROCK.z, ROCK.x)),
];
export const QUAY = JETTIES[0];
export const GROVE = JETTIES[1];
export const SHRINE = JETTIES[2];
export const LIGHT = JETTIES[3];

/** The lanterns that float in the bay, in two loose rings with the middle left open. */
export const FLOATS: Array<{ x: number; z: number }> = [
  { x: 14, z: 58 }, { x: -22, z: 54 }, { x: -50, z: 36 }, { x: -62, z: 2 }, { x: -58, z: -34 }, { x: -22, z: -58 },
  { x: 12, z: -66 }, { x: 36, z: -52 }, { x: 58, z: -30 }, { x: 60, z: 2 }, { x: 46, z: 38 }, { x: 0, z: 34 },
];

/** Round things the ferry nudges against: moored boats, the gate in the water, the raft. */
export const POSTS: Array<{ x: number; z: number; r: number }> = [
  { x: RAFT.x, z: RAFT.z, r: 4 },
];

/** The swell, shared by the water, the ferry and everything afloat. The water shader repeats these three lines. */
export function swell(x: number, z: number, time: number): number {
  return 0.12 * Math.sin(x * 0.21 + z * 0.08 + time * 0.9)
    + 0.09 * Math.sin(-x * 0.11 + z * 0.26 + time * 1.15)
    + 0.05 * Math.sin(x * 0.4 - z * 0.33 + time * 1.7);
}

/**
 * Keeps a circle afloat: returns the push, in units, that takes it off the shore,
 * a jetty or a post. Written into `out`; both zero when nothing is touched.
 */
export function pushClear(x: number, z: number, radius: number, out: { x: number; z: number }): void {
  out.x = 0;
  out.z = 0;
  const ground = heightAt(x, z);
  if (ground > -0.95) {
    const e = 0.8;
    const gx = heightAt(x + e, z) - heightAt(x - e, z);
    const gz = heightAt(x, z + e) - heightAt(x, z - e);
    const g = Math.hypot(gx, gz) || 1;
    const by = Math.min(0.6, (ground + 0.95) * 1.6);
    out.x -= (gx / g) * by;
    out.z -= (gz / g) * by;
  }
  for (const j of JETTIES) {
    const along = clamp((x - j.endX) * j.outX + (z - j.endZ) * j.outZ, 0, JETTY_LENGTH);
    const dx = x - (j.endX + j.outX * along);
    const dz = z - (j.endZ + j.outZ * along);
    const d = Math.hypot(dx, dz) || 0.01;
    const gap = 1.35 + radius - d;
    if (gap > 0) { out.x += (dx / d) * gap; out.z += (dz / d) * gap; }
  }
  for (const p of POSTS) {
    const dx = x - p.x;
    const dz = z - p.z;
    const d = Math.hypot(dx, dz) || 0.01;
    const gap = p.r + radius - d;
    if (gap > 0) { out.x += (dx / d) * gap; out.z += (dz / d) * gap; }
  }
}
