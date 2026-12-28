// Shapes that are not boxes or posts: ground, leaves, trees and houses.
import * as THREE from 'three';
import { Joiner, hipRoof } from './joiner';
import { makeRng, noise, smooth } from './maths';
import { heightAt } from './places';

/** Ground drawn from the same rule the ferry floats by, on a grid of rings about a centre. */
export function groundPatch(cx: number, cz: number, inner: number, outer: number, rings: number, spokes: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const uv: number[] = [];
  const col: number[] = [];
  const index: number[] = [];
  const wet = new THREE.Color(0x5b5a4a);
  const sand = new THREE.Color(0xc9ae7e);
  const grass = new THREE.Color(0x6f8a45);
  const woods = new THREE.Color(0x3f5f3a);
  const rock = new THREE.Color(0x7d7a74);
  const c = new THREE.Color();
  for (let r = 0; r <= rings; r += 1) {
    const k = r / rings;
    const radius = inner + (outer - inner) * (k * k * 0.75 + k * 0.25);
    for (let s = 0; s <= spokes; s += 1) {
      const a = (s / spokes) * Math.PI * 2;
      const x = cx + Math.cos(a) * radius;
      const z = cz + Math.sin(a) * radius;
      const h = heightAt(x, z);
      pos.push(x, h, z);
      uv.push(x * 0.14, z * 0.14);
      const steep = Math.hypot(heightAt(x + 1, z) - h, heightAt(x, z + 1) - h);
      const patch = noise(x * 0.07, z * 0.07);
      c.copy(wet).lerp(sand, smooth(-0.4, 0.5, h));
      c.lerp(grass, smooth(1.2, 1.9, h + (patch - 0.5) * 0.8));
      c.lerp(woods, smooth(6, 20, h + patch * 6));
      c.lerp(rock, smooth(0.55, 1.05, steep));
      col.push(c.r, c.g, c.b);
    }
  }
  for (let r = 0; r < rings; r += 1) {
    for (let s = 0; s < spokes; s += 1) {
      const i = r * (spokes + 1) + s;
      index.push(i, i + 1, i + spokes + 1, i + 1, i + spokes + 2, i + spokes + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** A clump of leaves, or a boulder: a ball pushed in and out so no two sides match, darker underneath. Leaves take the light softly, stone in facets. */
export function clump(radius: number, seed: number, detail = 2, leafy = false): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(radius, detail);
  const p = g.getAttribute('position');
  const colours = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 1) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const push = 0.78 + 0.5 * noise(x * 1.9 / radius + seed, y * 1.9 / radius + z * 1.3 / radius + seed * 3);
    p.setXYZ(i, x * push, y * push * 0.86, z * push);
    const shade = 0.6 + 0.4 * smooth(-0.7, 0.8, y / radius) + (push - 1) * 0.5;
    colours[i * 3] = shade; colours[i * 3 + 1] = shade; colours[i * 3 + 2] = shade;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  g.computeVertexNormals();
  if (leafy) {
    const n = g.getAttribute('normal');
    const flat = new THREE.Vector3();
    const out = new THREE.Vector3();
    for (let i = 0; i < p.count; i += 1) {
      out.set(p.getX(i), p.getY(i), p.getZ(i)).normalize();
      flat.set(n.getX(i), n.getY(i), n.getZ(i)).lerp(out, 0.82).normalize();
      n.setXYZ(i, flat.x, flat.y, flat.z);
    }
  }
  return g;
}

/** Flat cushions of needles on a leaning trunk, as pines grow by the sea. */
export function pineTree(detail = 1): THREE.BufferGeometry {
  const j = new Joiner(0.5);
  j.post(0.1, 0.24, 3.2, 0x5a4230, { y: 1.6 }, 6);
  const tiers: Array<[number, number, number, number]> = [[1.7, 2.1, 0.3, 0.1], [1.35, 3.05, -0.4, 0.3], [1.05, 3.9, 0.25, -0.3], [0.65, 4.6, 0, 0]];
  tiers.forEach(([r, y, x, z], i) => { j.add(clump(r, 3 + i * 5, detail, true), 0x39603f, { x, y, z, sy: 0.5, ry: i }); });
  return j.geometry();
}

export function orangeTree(): THREE.BufferGeometry {
  const j = new Joiner(0.5);
  j.post(0.12, 0.2, 1.4, 0x6a4c34, { y: 0.7 }, 6);
  j.add(clump(1.45, 8, 2, true), 0x4c7a34, { y: 2.2 });
  const rand = makeRng(5);
  for (let i = 0; i < 15; i += 1) {
    const a = rand() * Math.PI * 2;
    const e = rand() * 1.5 - 0.6;
    j.add(new THREE.IcosahedronGeometry(0.17), 0xff8a1c, { x: Math.cos(a) * Math.cos(e) * 1.42, y: 2.2 + Math.sin(e) * 1.2, z: Math.sin(a) * Math.cos(e) * 1.42 });
  }
  return j.geometry();
}

/** One joiner for each material, shared by everything that is built on the shore. */
export interface Yard { wood: Joiner; plaster: Joiner; roof: Joiner; stone: Joiner; rock: Joiner; cloth: Joiner; pane: Joiner }

const WALLS = [0xe9dcc4, 0xdcc9a8, 0xc9d2c8, 0xe2c6b0, 0xd8d6cc];
const ROOFS = [0x4a5a6e, 0x5a5560, 0x3f5560, 0x6a4c48];

/** A timber house with paper windows. Its front, +z of its own, is turned by `face`. Returns the top of its chimney. */
export function house(y: Yard, x: number, z: number, face: number, w: number, d: number, floors: number, pick: () => number, ground = heightAt(x, z)): THREE.Vector3 {
  const g = ground - 0.15;
  for (const j of [y.wood, y.plaster, y.roof, y.stone, y.cloth, y.pane]) j.at(x, g, z, face);
  const wall = WALLS[Math.floor(pick() * WALLS.length)];
  const tiles = ROOFS[Math.floor(pick() * ROOFS.length)];
  const timber = 0x5c412c;
  y.stone.box(w + 0.4, 1.3, d + 0.4, 0x9a948a, { y: -0.2 });
  for (let f = 0; f < floors; f += 1) {
    const fw = w - f * 0.9;
    const fd = d - f * 0.9;
    const base = 0.45 + f * 2.75;
    y.plaster.box(fw, 2.4, fd, wall, { y: base + 1.2 });
    for (const cx of [-1, 1]) for (const cz of [-1, 1]) y.wood.box(0.2, 2.4, 0.2, timber, { x: (cx * fw) / 2, y: base + 1.2, z: (cz * fd) / 2 });
    y.wood.box(fw + 0.16, 0.16, fd + 0.16, timber, { y: base + 0.08 }).box(fw + 0.16, 0.18, fd + 0.16, timber, { y: base + 2.36 });
    const count = Math.max(2, Math.round(fw / 1.7));
    const door = f === 0 ? Math.floor(pick() * count) : -1;
    for (let i = 0; i < count; i += 1) {
      const px = ((i + 0.5) / count - 0.5) * fw * 0.94;
      if (i === door) {
        y.pane.box(1, 1.8, 0.06, 0xffffff, { x: px, y: base + 0.98, z: fd / 2 + 0.03 });
        y.cloth.box(1.15, 0.62, 0.05, pick() > 0.5 ? 0x2f4f7a : 0xa83c32, { x: px, y: base + 1.72, z: fd / 2 + 0.12 });
      } else y.pane.box(1, 1.05, 0.06, 0xffffff, { x: px, y: base + 1.3, z: fd / 2 + 0.03 });
    }
    for (const side of [-1, 1]) y.pane.box(0.06, 0.95, 1, 0xffffff, { x: side * (fw / 2 + 0.03), y: base + 1.35, z: 0 });
    // Eaves over each floor, and the full roof on the last.
    const last = f === floors - 1;
    y.roof.add(hipRoof(fw + 1.7, fd + 1.7, last ? 1.7 : 0.55, last ? fw * 0.55 : fw * 0.9), tiles, { y: base + 2.4 });
    if (last) y.wood.box(fw * 0.58, 0.2, 0.26, 0x39302a, { y: base + 4.12 });
  }
  const top = 0.45 + (floors - 1) * 2.75 + 4.5;
  const cx = (w - (floors - 1) * 0.9) * 0.24;
  const cz = -d * 0.14;
  y.stone.box(0.62, 1.9, 0.62, 0x8f877c, { x: cx, y: top - 0.95, z: cz }).box(0.78, 0.16, 0.78, 0x6f685f, { x: cx, y: top, z: cz });
  return new THREE.Vector3(x + Math.cos(face) * cx + Math.sin(face) * cz, g + top, z - Math.sin(face) * cx + Math.cos(face) * cz);
}

/** A round tree in full leaf, pale so that each one can be given its own season. */
export function broadTree(detail = 1): THREE.BufferGeometry {
  const j = new Joiner(0.5);
  j.post(0.1, 0.24, 2.2, 0x8a6a4c, { y: 1.1 }, 6).post(0.05, 0.1, 1.3, 0x8a6a4c, { x: 0.45, y: 2.2, rz: -0.7 }, 5);
  const crowns: Array<[number, number, number, number]> = [[1.35, 3.1, 0.1, 0], [1, 2.75, 1.05, 0.35], [0.95, 2.9, -0.85, -0.5], [0.8, 4, 0.15, 0.25]];
  crowns.forEach(([r, y, x, z], i) => { j.add(clump(r, 21 + i * 7, detail, true), 0xd8dcc0, { x, y, z, ry: i * 1.3 }); });
  return j.geometry();
}

/** A tuft of grass; tall and thin it is a reed. Some carry a few small flowers. */
export function tuft(flowers: boolean): THREE.BufferGeometry {
  const j = new Joiner(0.6);
  const rand = makeRng(flowers ? 71 : 70);
  for (let i = 0; i < 7; i += 1) {
    const a = (i / 7) * Math.PI * 2 + rand() * 0.6;
    const lean = 0.16 + rand() * 0.42;
    const h = 0.55 + rand() * 0.5;
    j.add(new THREE.ConeGeometry(0.055, h, 3, 1, true), i % 3 ? 0xb4c878 : 0x9ab060, { x: Math.sin(a) * (0.08 + lean * h * 0.5), y: h * 0.46, z: Math.cos(a) * (0.08 + lean * h * 0.5), rx: Math.cos(a) * lean, rz: -Math.sin(a) * lean });
  }
  if (flowers) for (let i = 0; i < 4; i += 1) j.add(new THREE.OctahedronGeometry(0.075), i % 2 ? 0xfff4e0 : 0xffc6d2, { x: (rand() - 0.5) * 0.7, y: 0.6 + rand() * 0.35, z: (rand() - 0.5) * 0.7 });
  return j.geometry();
}
