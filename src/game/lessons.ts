// How the first crossing teaches: one thing at a time, said beside the key that does
// it, only when it would work, and gone the moment it is done. Nothing waits for it.
import type { InputState } from '../platform/kit/types';

export interface Hint {
  text: string;
  /** Which key to draw beside it. */
  key: 'move' | 'primary' | 'secondary' | 'use' | 'none';
}

/** What a lesson needs to know about this moment. */
export interface Moment {
  clock: number;
  moored: boolean;
  /** Someone is stepping on or off. */
  busy: boolean;
  /** Still at the jetty the evening began at. */
  fresh: boolean;
  speed: number;
  bells: number;
  floated: number;
  wishes: number;
  /** In the water of a jetty, under way. */
  arriving: boolean;
  /** Times the ferry has tied up since it first left. */
  landings: number;
  /** Someone ashore is near enough to hear. */
  inEarshot: boolean;
}

type LessonId = 'off' | 'steer' | 'tie' | 'bell' | 'wish';

export interface Lessons {
  begin(evening: number): void;
  hint(dt: number, now: Moment, input: InputState): Hint | null;
}

const PATIENCE = 16;

export function makeLessons(): Lessons {
  /** Seconds each lesson may still be shown. 0 once it is learned. */
  const left = new Map<LessonId, number>();
  let steered = 0;
  return {
    begin(evening) {
      steered = 0;
      // Someone who has spent two evenings here knows the ferry.
      for (const id of ['off', 'steer', 'tie', 'bell', 'wish'] as const) left.set(id, evening < 2 ? PATIENCE : 0);
    },
    hint(dt, now, input) {
      steered += Math.abs(input.move.x) * dt * (now.moored ? 0 : 1);
      if (!now.fresh) left.set('off', 0);
      if (steered > 1.2) left.set('steer', 0);
      if (now.landings > 0) left.set('tie', 0);
      if (now.bells > 0) left.set('bell', 0);
      if (now.floated > 0) left.set('wish', 0);
      const show = (id: LessonId, when: boolean, hint: Hint): Hint | null => {
        const rest = left.get(id) ?? 0;
        if (!when || rest <= 0) return null;
        left.set(id, rest - dt);
        return hint;
      };
      const touch = input.device === 'touch';
      return show('off', now.fresh && !now.busy && now.clock > 5.5, { text: touch ? 'Drag up on the left side to cast off' : 'Hold forward to cast off', key: 'move' })
        ?? show('tie', now.arriving && now.speed > 1, { text: 'Let go and she ties up by herself', key: 'none' })
        ?? show('steer', !now.moored && now.speed > 2, { text: touch ? 'Drag left or right to steer' : 'Steer with left and right', key: 'none' })
        ?? show('bell', !now.moored && now.inEarshot, { text: 'Ring the bell to say hello', key: 'primary' })
        ?? show('wish', !now.moored && !now.arriving && now.wishes > 0 && now.landings > 0, { text: 'Float a wish on the water', key: 'secondary' });
    },
  };
}
