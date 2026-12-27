// Puts many small shapes together into one mesh, so that a house, a jetty or a
// ferry of fifty parts is one thing to draw. Each part keeps its own colour, and
// the grain is laid over it at true size whatever the part's shape.
import * as THREE from 'three';

export interface Placing { x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; sx?: number; sy?: number; sz?: number }

export class Joiner {
  private positions: number[] = [];
  private normals: number[] = [];
  private uvs: number[] = [];
  private colours: number[] = [];
  private base = new THREE.Matrix4();
  private readonly local = new THREE.Matrix4();
  private readonly euler = new THREE.Euler();
  private readonly turn = new THREE.Quaternion();
  private readonly tint = new THREE.Color();

  /** `scale` is how many times the picture repeats in one unit. 0 keeps the shape's own mapping. */
  constructor(private readonly scale = 0.5) {}

  /** Where the parts that follow are measured from. */
  at(x: number, y: number, z: number, ry = 0): this {
    this.base.makeRotationY(ry).setPosition(x, y, z);
    return this;
  }

  add(shape: THREE.BufferGeometry, colour: THREE.ColorRepresentation, p: Placing = {}): this {
    const part = shape.index ? shape.toNonIndexed() : shape.clone();
    this.euler.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0);
    this.turn.setFromEuler(this.euler);
    this.local.compose(new THREE.Vector3(p.x ?? 0, p.y ?? 0, p.z ?? 0), this.turn, new THREE.Vector3(p.sx ?? 1, p.sy ?? 1, p.sz ?? 1));
    part.applyMatrix4(this.local);
    const pos = part.getAttribute('position');
    const nor = part.getAttribute('normal');
    const uv = part.getAttribute('uv');
    const own = part.getAttribute('color');
    // Mapped before it is put in place, so the planks of a turned house still run along its walls.
    for (let i = 0; i < pos.count; i += 1) {
      if (this.scale === 0) this.uvs.push(uv.getX(i), uv.getY(i));
      else {
        const face = i - (i % 3);
        const nx = Math.abs(nor.getX(face));
        const ny = Math.abs(nor.getY(face));
        const nz = Math.abs(nor.getZ(face));
        const x = pos.getX(i) * this.scale;
        const y = pos.getY(i) * this.scale;
        const z = pos.getZ(i) * this.scale;
        if (ny > nx && ny > nz) this.uvs.push(x, z); else if (nx > nz) this.uvs.push(z, y); else this.uvs.push(x, y);
      }
    }
    part.applyMatrix4(this.base);
    this.tint.set(colour);
    for (let i = 0; i < pos.count; i += 1) {
      this.positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      this.normals.push(nor.getX(i), nor.getY(i), nor.getZ(i));
      if (own) this.colours.push(this.tint.r * own.getX(i), this.tint.g * own.getY(i), this.tint.b * own.getZ(i));
      else this.colours.push(this.tint.r, this.tint.g, this.tint.b);
    }
    part.dispose();
    return this;
  }

  box(w: number, h: number, d: number, colour: THREE.ColorRepresentation, p: Placing = {}): this {
    return this.add(new THREE.BoxGeometry(w, h, d), colour, p);
  }

  /** A round post between two heights, or a cone when the ends differ. */
  post(rTop: number, rBase: number, h: number, colour: THREE.ColorRepresentation, p: Placing = {}, sides = 10): this {
    return this.add(new THREE.CylinderGeometry(rTop, rBase, h, sides), colour, p);
  }

  ball(r: number, colour: THREE.ColorRepresentation, p: Placing = {}, detail = 12): this {
    return this.add(new THREE.SphereGeometry(r, detail, Math.max(6, Math.round(detail * 0.7))), colour, p);
  }

  geometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.colours, 3));
    return g;
  }

  mesh(material: THREE.Material, casts = true): THREE.Mesh {
    const m = new THREE.Mesh(this.geometry(), material);
    m.castShadow = casts;
    m.receiveShadow = true;
    return m;
  }
}

/** A roof: eaves at y 0, a level ridge along x, hipped ends. */
export function hipRoof(w: number, d: number, h: number, ridge: number): THREE.BufferGeometry {
  const a = [-w / 2, 0, -d / 2];
  const b = [w / 2, 0, -d / 2];
  const c = [w / 2, 0, d / 2];
  const e = [-w / 2, 0, d / 2];
  const r0 = [-ridge / 2, h, 0];
  const r1 = [ridge / 2, h, 0];
  const tris = [e, c, r1, e, r1, r0, b, a, r0, b, r0, r1, c, b, r1, a, e, r0, a, b, c, a, c, e];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(tris.length * 2), 2));
  g.computeVertexNormals();
  return g;
}
