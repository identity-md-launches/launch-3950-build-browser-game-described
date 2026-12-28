// What the game draws over the view itself: the names of the landings, who is
// waiting there, the way to turn for one that is out of sight, and what the hand
// can do now. All of it is placed from the room the kit reports.
import * as THREE from 'three';
import type { HudLayout, Kit, Rect } from '../platform/kit/types';
import type { Aim } from './aims';
import type { Hint } from './lessons';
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
  draw(dt: number, camera: THREE.PerspectiveCamera, marks: Mark[], hint: Hint | null, aims: readonly Aim[], device: 'keyboard' | 'touch' | 'gamepad'): void;
  clear(): void;
}

const FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const PAPER = '#fff3dc';
const INK = 'rgba(20, 18, 30, 0.82)';
const LAMP = '#ffb45c';
/** Behind the kit's own read-outs: lighter than a label, dark enough for small letters. */
const PLATE = 'rgba(20, 18, 30, 0.62)';
type Device = 'keyboard' | 'touch' | 'gamepad';
/** What is written on the key cap. A touch screen has the button itself, so there it needs none. */
const KEYS: Record<Hint['key'], { keyboard: string; gamepad: string }> = {
  move: { keyboard: 'W', gamepad: 'L' }, primary: { keyboard: 'F', gamepad: 'RT' }, secondary: { keyboard: 'G', gamepad: 'LT' }, use: { keyboard: 'E', gamepad: 'X' }, none: { keyboard: '', gamepad: '' },
};
const keyFor = (hint: Hint, device: Device): string => (device === 'keyboard' ? KEYS[hint.key].keyboard : device === 'gamepad' ? KEYS[hint.key].gamepad : '');

interface Box { l: number; t: number; r: number; b: number }
const meets = (a: Box, b: Box): boolean => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;

export function makeOverlay(kit: Kit): Overlay {
  const canvas = kit.hud.canvas;
  const c = context(canvas);
  const at = new THREE.Vector3();
  const shown = new Map<string, number>();
  let promptShown = 0;
  let last: Hint = { text: '', key: 'none' };
  let aimsShown = 0;

  /** A plate behind one of the kit's read-outs, so that its thin letters hold against a bright sky or sunlit water. */
  const plate = (box: Box, corners: number[]): void => {
    c.beginPath();
    c.roundRect(box.l, box.t, box.r - box.l, box.b - box.t, corners);
    c.fillStyle = PLATE;
    c.fill();
  };
  /** The room of a read-out with some air round it, kept inside the view. */
  const around = (rect: Rect, x: number, y: number, width: number, height: number): Box => ({
    l: Math.max(3, rect.left - x), t: Math.max(3, rect.top - y), r: Math.min(width - 3, rect.right + x), b: Math.min(height - 3, rect.bottom + y),
  });
  const plates = (layout: HudLayout): void => {
    const { objective, meters, counters, width, height } = layout;
    // The kit's own accent bar is the left edge of the first plate.
    if (objective) plate({ ...around(objective, 12, 6, width, height), l: objective.left }, [0, 10, 10, 0]);
    const low = meters ? around(meters, 10, layout.shape === 'wide' ? 7 : 4, width, height) : null;
    const count = counters ? around(counters, layout.shape === 'short' ? 7 : 12, layout.shape === 'short' ? 4 : 7, width, height) : null;
    if (low && count && meets(low, count)) plate({ l: Math.min(low.l, count.l), t: low.t, r: Math.max(low.r, count.r), b: count.b }, [12]);
    else {
      if (low) plate(low, [10]);
      if (count) plate(count, [12]);
    }
  };

  const pill = (box: Box, strong: boolean): void => {
    c.beginPath();
    c.roundRect(box.l, box.t, box.r - box.l, box.b - box.t, Math.min(14, (box.b - box.t) / 2));
    c.fillStyle = INK;
    c.fill();
    if (strong) { c.strokeStyle = LAMP; c.lineWidth = 1.5; c.stroke(); }
  };

  /** The aims of the evening, under the objective. A short view gets them in one line. Returns the room taken. */
  const drawAims = (room: Box, phone: boolean, aims: readonly Aim[]): Box => {
    const text = phone ? 12 : 13;
    const line = phone ? 18 : 21;
    const met = aims.filter((a) => a.met >= 0).length;
    const flash = aims.reduce((k, a) => Math.max(k, a.met >= 0 ? 1 - a.met / 2.6 : 0), 0);
    const count = (a: Aim): string => (a.met >= 0 || a.need === 1 ? '' : `${a.have}/${a.need}${a.unit}`);
    const long = room.b - room.t > aims.length * line + 108;
    // With little height, the list folds to the first aim still open.
    const rows = long ? aims : aims.filter((a) => a.met < 0 || a.met < 3).slice(0, 1);
    const title = `Aims ${met} of ${aims.length}`;
    c.textAlign = 'left';
    c.font = `600 ${text}px ${FONT}`;
    const titleWide = c.measureText(title).width;
    c.font = `500 ${text}px ${FONT}`;
    const widest = Math.max(...aims.map((a) => c.measureText(a.text).width));
    const counts = Math.max(...aims.map((a) => c.measureText(a.need === 1 ? '' : `${a.need}/${a.need}${a.unit}`).width));
    const wide = long ? widest + counts + 56 : titleWide + (rows[0] ? c.measureText(rows[0].text).width + counts + 66 : 24);
    const box: Box = { l: room.l, t: room.t, r: Math.min(room.r, room.l + wide), b: room.t + (long ? line * (rows.length + 1) + 12 : line + 10) };
    c.globalAlpha = aimsShown;
    pill(box, flash > 0);
    c.fillStyle = PAPER;
    c.font = `600 ${text}px ${FONT}`;
    const first = box.t + (long ? 6 : 5) + line / 2 + 0.5;
    c.fillText(title, box.l + 12, first);
    rows.forEach((a, i) => {
      const y = long ? first + line * (i + 1) : first;
      const left = long ? box.l + 12 : box.l + 24 + titleWide;
      const glow = a.met >= 0 ? Math.max(0, 1 - a.met / 2.6) : 0;
      if (glow > 0) { c.fillStyle = `rgba(255, 180, 92, ${(glow * 0.34).toFixed(3)})`; c.beginPath(); c.roundRect(left - 6, y - line / 2, box.r - left, line, 6); c.fill(); }
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(left + 6, y - 0.5, 5.2 + glow * 1.6, 0, Math.PI * 2);
      if (a.met >= 0) {
        c.fillStyle = LAMP;
        c.fill();
        c.beginPath();
        c.moveTo(left + 3.4, y - 0.4);
        c.lineTo(left + 5.4, y + 1.7);
        c.lineTo(left + 8.8, y - 2.6);
        c.strokeStyle = '#1c1420';
        c.stroke();
      } else {
        c.strokeStyle = 'rgba(255, 243, 220, 0.7)';
        c.stroke();
        // Part of the way there, the ring fills round.
        if (a.have > 0) { c.beginPath(); c.arc(left + 6, y - 0.5, 5.2, -Math.PI / 2, -Math.PI / 2 + (a.have / a.need) * Math.PI * 2); c.strokeStyle = LAMP; c.lineWidth = 2.4; c.stroke(); }
      }
      c.font = `500 ${text}px ${FONT}`;
      c.fillStyle = a.met >= 0 ? LAMP : PAPER;
      c.fillText(a.text, left + 18, y, box.r - left - 24);
      c.textAlign = 'right';
      c.fillText(count(a), box.r - 11, y);
      c.textAlign = 'left';
    });
    c.globalAlpha = 1;
    return box;
  };

  return {
    clear() { c.clearRect(0, 0, canvas.width, canvas.height); shown.clear(); promptShown = 0; aimsShown = 0; },
    draw(dt, camera, marks, hint, aims, device) {
      const layout = kit.hud.layout();
      const phone = layout.shape !== 'wide';
      const margin = phone ? 10 : 18;
      const room: Box = { l: layout.free.left + margin, t: layout.free.top + margin, r: layout.free.right - margin, b: layout.free.bottom - margin };
      c.clearRect(0, 0, canvas.width, canvas.height);
      c.globalAlpha = 1;
      plates(layout);
      if (room.r - room.l < 90 || room.b - room.t < 40) return;
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      const size = phone ? 14 : 15;
      const placed: Box[] = [];
      aimsShown += (1 - aimsShown) * Math.min(1, dt * 4);
      placed.push(drawAims(room, phone, aims));
      c.textAlign = 'center';

      // The prompt comes first: it sits low in the middle, and the names keep off it.
      if (hint) last = hint;
      promptShown += ((hint ? 1 : 0) - promptShown) * Math.min(1, dt * 9);
      if (promptShown > 0.03) {
        const key = keyFor(last, device);
        c.font = `600 ${size}px ${FONT}`;
        const keyWide = key ? 30 : 0;
        const wide = Math.min(room.r - room.l, c.measureText(last.text).width + 28 + keyWide);
        const mid = (room.l + room.r) / 2;
        const box: Box = { l: mid - wide / 2, r: mid + wide / 2, t: room.b - 36, b: room.b };
        c.globalAlpha = promptShown;
        pill(box, true);
        if (key) {
          c.beginPath();
          c.roundRect(box.l + 8, box.t + 7, key.length > 1 ? 26 : 22, 22, 6);
          c.fillStyle = LAMP;
          c.fill();
          c.fillStyle = '#1c1420';
          c.fillText(key, box.l + (key.length > 1 ? 21 : 19), box.t + 18.5);
        }
        c.fillStyle = PAPER;
        c.fillText(last.text, box.l + keyWide + (wide - keyWide) / 2, box.t + 18.5, wide - keyWide - 16);
        if (hint) placed.push(box);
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
