// What the game draws over the view itself: the names of the landings, who is
// waiting there, the way to turn for one that is out of sight, and what the hand
// can do now. All of it is placed from the room the kit reports.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { context } from './surfaces';

export interface Mark {
  id: string;
  x: number; y: number; z: number;
  text: string;
  /** Said under the name: "2 waving", "Hana gets off here". */
  note: string;
  /** Marks that matter now are bright, come first, and are pointed to when out of sight. */
  now: boolean;
}

export interface Overlay {
  draw(dt: number, camera: THREE.PerspectiveCamera, marks: Mark[], prompt: string, device: 'keyboard' | 'touch' | 'gamepad'): void;
  clear(): void;
}

const FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const PAPER = '#fff3dc';
const INK = 'rgba(20, 18, 30, 0.82)';
const LAMP = '#ffb45c';

interface Box { l: number; t: number; r: number; b: number }
const meets = (a: Box, b: Box): boolean => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;

export function makeOverlay(kit: Kit): Overlay {
  const canvas = kit.hud.canvas;
  const c = context(canvas);
  const at = new THREE.Vector3();
  const shown = new Map<string, number>();
  let promptShown = 0;
  let promptText = '';

  const pill = (box: Box, strong: boolean): void => {
    c.beginPath();
    c.roundRect(box.l, box.t, box.r - box.l, box.b - box.t, Math.min(14, (box.b - box.t) / 2));
    c.fillStyle = INK;
    c.fill();
    if (strong) { c.strokeStyle = LAMP; c.lineWidth = 1.5; c.stroke(); }
  };

  return {
    clear() { c.clearRect(0, 0, canvas.width, canvas.height); shown.clear(); promptShown = 0; },
    draw(dt, camera, marks, prompt, device) {
      const layout = kit.hud.layout();
      const phone = layout.shape !== 'wide';
      const margin = phone ? 10 : 18;
      const room: Box = { l: layout.free.left + margin, t: layout.free.top + margin, r: layout.free.right - margin, b: layout.free.bottom - margin };
      c.clearRect(0, 0, canvas.width, canvas.height);
      if (room.r - room.l < 90 || room.b - room.t < 40) return;
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      const size = phone ? 14 : 15;
      const placed: Box[] = [];

      // The prompt comes first: it sits low in the middle, and the names keep off it.
      if (prompt) promptText = prompt;
      promptShown += ((prompt ? 1 : 0) - promptShown) * Math.min(1, dt * 9);
      if (promptShown > 0.03) {
        const key = device === 'keyboard' ? 'E' : device === 'gamepad' ? 'X' : '';
        c.font = `600 ${size}px ${FONT}`;
        const keyWide = key ? 30 : 0;
        const wide = Math.min(room.r - room.l, c.measureText(promptText).width + 28 + keyWide);
        const mid = (room.l + room.r) / 2;
        const box: Box = { l: mid - wide / 2, r: mid + wide / 2, t: room.b - 36, b: room.b };
        c.globalAlpha = promptShown;
        pill(box, true);
        if (key) {
          c.beginPath();
          c.roundRect(box.l + 9, box.t + 7, 22, 22, 6);
          c.fillStyle = LAMP;
          c.fill();
          c.fillStyle = '#1c1420';
          c.fillText(key, box.l + 20, box.t + 18.5);
        }
        c.fillStyle = PAPER;
        c.fillText(promptText, box.l + keyWide + (wide - keyWide) / 2, box.t + 18.5, wide - keyWide - 16);
        if (prompt) placed.push(box);
      }

      const ordered = [...marks].sort((a, b) => Number(b.now) - Number(a.now) || camera.position.distanceToSquared(at.set(a.x, a.y, a.z)) - camera.position.distanceToSquared(at.set(b.x, b.y, b.z)));
      for (const m of ordered) {
        at.set(m.x, m.y, m.z).project(camera);
        const behind = at.z > 1;
        let x = (at.x * 0.5 + 0.5) * layout.width;
        let y = (0.5 - at.y * 0.5) * layout.height;
        const seen = !behind && x > room.l + 20 && x < room.r - 20 && y > room.t - 40 && y < room.b;
        let alpha = m.now ? 1 : 0.92;
        if (!seen && !m.now) alpha = 0;
        const was = shown.get(m.id) ?? 0;
        const next = was + (alpha - was) * Math.min(1, dt * 6);
        shown.set(m.id, next);
        if (next < 0.04) continue;

        c.font = `600 ${size}px ${FONT}`;
        const nameWide = c.measureText(m.text).width;
        c.font = `500 ${size - 2}px ${FONT}`;
        const noteWide = m.note ? c.measureText(m.note).width : 0;
        const pad = 12;
        const arrow = seen ? 0 : 20;
        const w = Math.max(nameWide, noteWide) + pad * 2 + arrow;
        const hgt = m.note ? size * 2 + 14 : size + 14;
        let side = 0;
        if (!seen) {
          // Out of sight: it waits at the side to turn toward.
          side = behind ? (at.x > 0 ? -1 : 1) : x < layout.width / 2 ? -1 : 1;
          x = side < 0 ? room.l + w / 2 : room.r - w / 2;
          y = room.t + (room.b - room.t) * 0.42;
        }
        x = Math.min(room.r - w / 2, Math.max(room.l + w / 2, x));
        y = Math.min(room.b - hgt / 2, Math.max(room.t + hgt / 2, y));
        const box: Box = { l: x - w / 2, r: x + w / 2, t: y - hgt / 2, b: y + hgt / 2 };
        let tries = 0;
        while (tries < 5 && placed.some((p) => meets(p, box))) {
          const hit = placed.find((p) => meets(p, box));
          if (!hit) break;
          const move = hit.b + 6 - box.t;
          box.t += move; box.b += move;
          tries += 1;
        }
        if (box.b > room.b || placed.some((p) => meets(p, box)) || w > room.r - room.l) continue;
        placed.push(box);
        c.globalAlpha = next;
        pill(box, m.now);
        const cx = (box.l + box.r) / 2 - (side * arrow) / 2;
        c.fillStyle = PAPER;
        c.font = `600 ${size}px ${FONT}`;
        c.fillText(m.text, cx, box.t + 7 + size / 2 + 0.5);
        if (m.note) {
          c.fillStyle = m.now ? LAMP : PAPER;
          c.font = `500 ${size - 2}px ${FONT}`;
          c.fillText(m.note, cx, box.t + 7 + size * 1.5 + 2.5);
        }
        if (side !== 0) {
          const ax = side < 0 ? box.l + 13 : box.r - 13;
          const ay = (box.t + box.b) / 2;
          c.beginPath();
          c.moveTo(ax + side * 5, ay);
          c.lineTo(ax - side * 4, ay - 7);
          c.lineTo(ax - side * 4, ay + 7);
          c.closePath();
          c.fillStyle = LAMP;
          c.fill();
        } else {
          c.beginPath();
          c.moveTo(cx - 5, box.b - 0.5);
          c.lineTo(cx + 5, box.b - 0.5);
          c.lineTo(cx, box.b + 6);
          c.closePath();
          c.fillStyle = INK;
          c.fill();
        }
      }
      c.globalAlpha = 1;
    },
  };
}
