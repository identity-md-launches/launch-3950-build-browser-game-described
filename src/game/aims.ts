// The small aims of an evening, the hour on the clock, and the words that sum it up.
// Every aim is optional: nothing waits for one, and nothing is taken away for missing it.
import { clamp } from './maths';

/** What the player has done this evening. */
export interface Deeds {
  carried: number;
  oranges: 'grove' | 'aboard' | 'market';
  keeper: 'asleep' | 'called' | 'himself';
  /** Wishes set afloat. */
  floated: number;
  /** Times the lanternfish have leapt round the ferry. */
  danced: number;
  /** Seconds of fireworks seen from the middle of the bay. */
  watched: number;
  /** Lanterns lit by the player, or by those the player carried. */
  lit: number;
}

export interface Aim {
  id: string;
  /** Short enough for a phone: "Carry 5 people". */
  text: string;
  /** Said when it is met. */
  done: string;
  need: number;
  /** Written after the count when it is not a plain number of things: " s" for seconds. */
  unit: string;
  have: number;
  /** Seconds since it was met, or -1. */
  met: number;
}

interface Rule { id: string; text: string; done: string; need: number; unit?: string; count(d: Deeds): number }

const RULES: Rule[] = [
  { id: 'carry', text: 'Carry 5 people', done: 'Five people home by water. The bay feels smaller tonight.', need: 5, count: (d) => d.carried },
  { id: 'oranges', text: 'Oranges to the quay', done: 'The oranges are ashore. The quay folds you three wishes in thanks.', need: 1, count: (d) => (d.oranges === 'market' ? 1 : 0) },
  { id: 'keeper', text: 'Wake the keeper', done: 'The lighthouse is burning because you rang.', need: 1, count: (d) => (d.keeper === 'called' ? 1 : 0) },
  { id: 'wishes', text: 'Float 4 wishes', done: 'Four wishes afloat, and a garden round each.', need: 4, count: (d) => d.floated },
  { id: 'fish', text: 'Drift among the fish', done: 'The lanternfish know your ferry now.', need: 1, count: (d) => d.danced },
  { id: 'fireworks', text: 'Watch the fireworks', done: 'You had the best seat in the bay.', need: 20, unit: ' s', count: (d) => Math.floor(d.watched) },
];

export interface Aims {
  readonly list: readonly Aim[];
  readonly met: number;
  /** Evenings take turns: one asks for wishes, the next for the lanternfish. */
  begin(evening: number): void;
  /** Returns an aim on the frame it is met. */
  update(dt: number, deeds: Deeds): Aim | null;
}

export function makeAims(): Aims {
  let rules: Rule[] = [];
  let list: Aim[] = [];
  const aims: Aims = {
    get list() { return list; },
    get met() { return list.filter((a) => a.met >= 0).length; },
    begin(evening) {
      const leave = evening % 2 === 0 ? 'fish' : 'wishes';
      rules = RULES.filter((r) => r.id !== leave);
      list = rules.map((r) => ({ id: r.id, text: r.text, done: r.done, need: r.need, unit: r.unit ?? '', have: 0, met: -1 }));
    },
    update(dt, deeds) {
      let fresh: Aim | null = null;
      list.forEach((a, i) => {
        a.have = Math.min(a.need, rules[i].count(deeds));
        if (a.met >= 0) a.met += dt;
        else if (a.have >= a.need && !fresh) { a.met = 0; fresh = a; }
      });
      return fresh;
    },
  };
  aims.begin(0);
  return aims;
}

/** The time on the harbour clock, in steps of five minutes: half past four when the day begins, ten at night when it ends. */
export function clockFace(day: number): string {
  const minutes = Math.floor((16.5 * 60 + clamp(day, 0, 1.1) * 330) / 5) * 5;
  const hour = Math.floor(minutes / 60);
  return `${hour > 12 ? hour - 12 : hour}:${String(minutes % 60).padStart(2, '0')} pm`;
}

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

/** The end screen: a sentence about the evening, and six lines of what the player did. */
export function sumUp(d: Deeds, aims: Aims, lanterns: number, flowers: number): { reason: string; results: Array<{ label: string; value: string }> } {
  const quiet = d.carried + d.lit + d.floated + d.danced === 0;
  const garden = `${count(flowers, 'lily is', 'lilies are')} open where you left your wishes`;
  const best = d.danced > 0 && d.floated > 0 ? `${garden}, and the fish know your ferry.`
    : d.floated > 0 ? `${garden}.`
      : d.keeper === 'called' ? 'The keeper is awake, and the beam goes round.'
        : 'The ferry can rest until tomorrow.';
  return {
    reason: quiet ? 'You let the evening go by, and the harbour lit itself around you.' : `All ${lanterns} lanterns are burning. ${best}`,
    results: [
      { label: 'Aims met', value: `${aims.met} of ${aims.list.length}` },
      { label: 'People carried', value: String(d.carried) },
      { label: 'Wishes floated', value: String(d.floated) },
      { label: 'Lanterns lit', value: `${d.lit} of ${lanterns}` },
      { label: 'Fish dances', value: String(d.danced) },
      { label: 'Fireworks seen', value: `${Math.floor(d.watched)} s` },
    ],
  };
}
