// Every sound in the harbour, made here from oscillators and noise: water, a slow
// chord, plucked notes that follow the evening, gulls and crickets, the engine, the
// bell and its answer, and the fireworks.
import type { Kit } from '../platform/kit/types';

export interface SoundState { speed: number; night: number; quiet: boolean; rain: number }

export interface Sound {
  update(dt: number, state: SoundState): void;
  bell(): void;
  /** The lighthouse answers, low and far. */
  horn(): void;
  light(step: number): void;
  step(): void;
  arrive(): void;
  castOff(): void;
  carried(): void;
  /** A wish is set down: paper, water, and two notes that rise. */
  wish(): void;
  /** The lanternfish leap. */
  dance(): void;
  splash(): void;
  /** A soft wooden knock. */
  bump(force: number): void;
  /** The ferry's own lantern flares. */
  flare(): void;
  /** A night boat's small bell. */
  ting(): void;
  /** One of the evening's aims is met. */
  aim(): void;
  rise(): void;
  burst(size: number): void;
  finish(): void;
}

const note = (n: number): number => 146.83 * Math.pow(2, n / 12);
// D, E, G, A, B: a scale with no wrong notes.
const SCALE = [0, 2, 5, 7, 9, 12, 14, 17, 19, 21, 24];
const CHORDS = [[-12, -5, 2, 5], [-15, -3, 2, 9], [-7, 0, 5, 9], [-5, 2, 7, 14]];

export function makeSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  dry.connect(out);
  const seconds = 3.2;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let c = 0; c < 2; c += 1) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2.8);
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.34;
  room.connect(wet).connect(out);

  const hiss = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const hissData = hiss.getChannelData(0);
  for (let i = 0; i < hissData.length; i += 1) hissData[i] = Math.random() * 2 - 1;
  const noise = (loop: boolean): AudioBufferSourceNode => {
    const n = ctx.createBufferSource();
    n.buffer = hiss;
    n.loop = loop;
    n.start(ctx.currentTime, Math.random() * 2);
    return n;
  };
  const bed = (type: BiquadFilterType, frequency: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    noise(true).connect(filter).connect(gain).connect(dry);
    return { gain, filter };
  };
  const water = bed('lowpass', 460, 0.4);
  const lapping = bed('bandpass', 900, 0.9);
  const wash = bed('bandpass', 1500, 0.4);
  const breeze = bed('bandpass', 330, 0.6);
  const rainfall = bed('highpass', 2600, 0.3);
  const patter = bed('bandpass', 1250, 0.7);

  // The engine: a soft, slow thump, felt more than heard.
  const engine = ctx.createOscillator();
  engine.type = 'triangle';
  engine.frequency.value = 44;
  const engineGain = ctx.createGain();
  engineGain.gain.value = 0;
  const chug = ctx.createGain();
  chug.gain.value = 0.5;
  const beat = ctx.createOscillator();
  beat.type = 'sine';
  beat.frequency.value = 4;
  const beatDepth = ctx.createGain();
  beatDepth.gain.value = 0.5;
  beat.connect(beatDepth).connect(chug.gain);
  engine.connect(chug).connect(engineGain).connect(dry);
  engine.start();
  beat.start();

  // Four held voices under everything.
  const pad = ctx.createGain();
  pad.gain.value = 0;
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 700;
  padFilter.connect(pad);
  pad.connect(dry);
  pad.connect(room);
  const voices = CHORDS[0].map((n) => [-4, 4].map((cents) => {
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = note(n);
    o.detune.value = cents;
    const g = ctx.createGain();
    g.gain.value = 0.12;
    o.connect(g).connect(padFilter);
    o.start();
    return o;
  }));

  /** One struck tone that rings down. */
  const tone = (frequency: number, at: number, level: number, length: number, type: OscillatorType = 'sine', echo = 0.6, attack = 0.004): void => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = frequency;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(level, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    const send = ctx.createGain();
    send.gain.value = echo;
    o.connect(g);
    g.connect(dry);
    g.connect(send).connect(room);
    o.start(at);
    o.stop(at + length + 0.05);
  };
  /** One burst of noise through a filter that slides. */
  const puff = (from: number, to: number, at: number, level: number, length: number, type: BiquadFilterType = 'bandpass', echo = 0.5, attack = 0.01): void => {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(from, at);
    f.frequency.exponentialRampToValueAtTime(to, at + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(level, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    const n = noise(false);
    n.connect(f).connect(g);
    g.connect(dry);
    const send = ctx.createGain();
    send.gain.value = echo;
    g.connect(send).connect(room);
    n.stop(at + length + 0.05);
  };
  const pluck = (n: number, at: number, level: number): void => {
    const f = note(n);
    tone(f, at, level, 1.9, 'triangle', 0.9);
    tone(f * 2.004, at, level * 0.35, 0.9, 'sine', 0.7);
    tone(f * 3.01, at, level * 0.12, 0.35, 'sine', 0.4);
  };

  let clock = 0;
  let chord = 0;
  let chordLeft = 0;
  let nextNote = 1.5;
  let place = 5;
  let nextCall = 4;
  let nextCricket = 1;
  const glide = (p: AudioParam, v: number, time = 0.4): void => { p.setTargetAtTime(v, ctx.currentTime, time); };

  return {
    update(dt, s) {
      clock += dt;
      const now = ctx.currentTime;
      const swellNow = 0.5 + 0.5 * Math.sin(clock * 0.75) * Math.sin(clock * 0.31 + 1);
      glide(water.gain.gain, 0.09 + swellNow * 0.04);
      glide(lapping.gain.gain, 0.008 + swellNow * 0.02);
      glide(lapping.filter.frequency, 700 + swellNow * 600);
      glide(wash.gain.gain, Math.min(1, s.speed / 10) * 0.055);
      glide(breeze.gain.gain, 0.035 + 0.02 * Math.sin(clock * 0.17));
      glide(rainfall.gain.gain, s.rain * 0.026, 0.8);
      glide(patter.gain.gain, s.rain * (0.03 + swellNow * 0.02), 0.8);
      glide(engineGain.gain, 0.05 + Math.min(1, s.speed / 9) * 0.13, 0.3);
      glide(engine.frequency, 42 + s.speed * 1.5, 0.3);
      glide(beat.frequency, 3.2 + s.speed * 0.55, 0.3);
      glide(pad.gain, s.quiet ? 0.06 : 0.17, 1.5);
      glide(padFilter.frequency, 950 - s.night * 380, 1);

      chordLeft -= dt;
      if (chordLeft <= 0) {
        chordLeft = 9.5;
        chord = (chord + 1) % CHORDS.length;
        voices.forEach((pair, i) => { for (const o of pair) glide(o.frequency, note(CHORDS[chord][i]), 0.9); });
      }
      nextNote -= dt;
      if (nextNote <= 0) {
        // A line that wanders by small steps, with rests, and slows as the night comes on.
        place = Math.min(SCALE.length - 1, Math.max(1, place + Math.floor(Math.random() * 5) - 2));
        const level = s.quiet ? 0.03 : 0.075;
        pluck(SCALE[place], now + 0.02, level);
        if (Math.random() < 0.28) pluck(SCALE[Math.max(0, place - 2)], now + 0.22, level * 0.7);
        nextNote = (Math.random() < 0.22 ? 2.6 : Math.random() < 0.5 ? 0.62 : 1.24) * (1 + s.night * 0.35);
      }
      nextCall -= dt;
      if (nextCall <= 0) {
        nextCall = 7 + Math.random() * 11;
        if (s.night < 0.4) {
          for (let i = 0; i < 2 + Math.floor(Math.random() * 2); i += 1) {
            const at = now + i * 0.34;
            const o = ctx.createOscillator();
            o.type = 'sawtooth';
            o.frequency.setValueAtTime(1050 + Math.random() * 120, at);
            o.frequency.exponentialRampToValueAtTime(720, at + 0.26);
            const f = ctx.createBiquadFilter();
            f.type = 'bandpass';
            f.frequency.value = 1500;
            f.Q.value = 2.5;
            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, at);
            g.gain.exponentialRampToValueAtTime(0.013, at + 0.05);
            g.gain.exponentialRampToValueAtTime(0.0001, at + 0.28);
            o.connect(f).connect(g).connect(room);
            o.start(at);
            o.stop(at + 0.3);
          }
        }
      }
      nextCricket -= dt;
      if (nextCricket <= 0) {
        nextCricket = 0.9 + Math.random() * 1.3;
        if (s.night > 0.45 && !s.quiet) for (let i = 0; i < 3; i += 1) tone(4150 + Math.random() * 90, now + i * 0.065, 0.005 * s.night, 0.05, 'sine', 0.5, 0.012);
      }
    },
    bell() {
      const now = ctx.currentTime;
      const parts: Array<[number, number, number]> = [[1, 0.2, 4.2], [2.02, 0.13, 3], [2.74, 0.09, 2.3], [4.1, 0.05, 1.5], [5.43, 0.035, 0.9], [0.5, 0.06, 4.6]];
      for (const [ratio, level, length] of parts) tone(587 * ratio, now, level, length, 'sine', 0.8, 0.003);
      puff(5200, 2600, now, 0.05, 0.05);
    },
    horn() {
      const now = ctx.currentTime + 0.9;
      for (const [f, level] of [[98, 0.17], [147, 0.1], [196.6, 0.05]]) tone(f, now, level, 3.1, 'triangle', 1, 0.45);
    },
    light(step) {
      const now = ctx.currentTime;
      puff(500, 2400, now, 0.05, 0.5, 'bandpass', 0.6, 0.12);
      const n = SCALE[4 + (step % 6)];
      tone(note(n + 12), now + 0.5, 0.085, 2.1, 'sine', 1);
      tone(note(n + 19), now + 0.6, 0.045, 1.8, 'sine', 1);
    },
    step() {
      const now = ctx.currentTime;
      for (let i = 0; i < 3; i += 1) { puff(260, 120, now + i * 0.24, 0.2, 0.09, 'lowpass', 0.25); tone(118 - i * 7, now + i * 0.24, 0.08, 0.11, 'sine', 0.2); }
    },
    arrive() {
      const now = ctx.currentTime;
      puff(300, 90, now, 0.32, 0.3, 'lowpass', 0.4);
      pluck(5, now + 0.12, 0.09);
      pluck(12, now + 0.3, 0.08);
    },
    castOff() {
      const now = ctx.currentTime;
      puff(900, 300, now, 0.07, 0.4);
      pluck(7, now, 0.055);
    },
    carried() {
      const now = ctx.currentTime;
      [0, 5, 9, 14].forEach((n, i) => pluck(n + 5, now + i * 0.11, 0.075));
    },
    wish() {
      const now = ctx.currentTime;
      puff(3400, 1800, now, 0.03, 0.09, 'bandpass', 0.3);
      puff(700, 260, now + 0.3, 0.08, 0.22, 'lowpass', 0.5);
      pluck(12, now + 0.34, 0.075);
      pluck(19, now + 0.54, 0.06);
    },
    dance() {
      const now = ctx.currentTime;
      [12, 14, 17, 19, 21, 24].forEach((n, i) => tone(note(n + 12), now + i * 0.13, 0.05, 1.3, 'sine', 1));
      for (let i = 0; i < 6; i += 1) puff(1400, 420, now + 0.3 + i * 0.32 + Math.random() * 0.15, 0.03, 0.12, 'bandpass', 0.6);
    },
    splash() { puff(1500, 500, ctx.currentTime, 0.018, 0.12, 'bandpass', 0.6); },
    bump(force) {
      const now = ctx.currentTime;
      const level = Math.min(0.3, 0.07 + force * 0.04);
      puff(240, 80, now, level, 0.2, 'lowpass', 0.4);
      tone(92, now, level * 0.6, 0.16, 'sine', 0.3);
    },
    flare() {
      const now = ctx.currentTime;
      puff(420, 1500, now, 0.05, 0.45, 'bandpass', 0.6, 0.1);
      pluck(9, now + 0.05, 0.05);
    },
    ting() {
      const now = ctx.currentTime + 0.55;
      for (const [f, level, length] of [[1244, 0.07, 1.9], [2520, 0.03, 1.1], [3410, 0.015, 0.7]]) tone(f, now, level, length, 'sine', 0.9, 0.003);
    },
    aim() {
      const now = ctx.currentTime + 0.15;
      [5, 9, 12, 17].forEach((n, i) => tone(note(n + 12), now + i * 0.1, 0.06, 1.8, 'triangle', 1));
    },
    rise() {
      puff(700, 2300, ctx.currentTime, 0.022, 1.5, 'bandpass', 0.9, 0.5);
    },
    burst(size) {
      // Light comes first; the sound crosses the bay after it.
      const now = ctx.currentTime + 0.22;
      puff(420, 48, now, 0.5 * size, 1.1, 'lowpass', 0.9, 0.006);
      tone(58, now, 0.26 * size, 0.6, 'sine', 0.8);
      for (let i = 0; i < 9; i += 1) puff(3200, 1900, now + 0.35 + Math.random() * 1.1, 0.02 * size, 0.045, 'bandpass', 0.8);
    },
    finish() {
      const now = ctx.currentTime;
      [0, 5, 9, 12, 17, 21, 24].forEach((n, i) => pluck(n, now + i * 0.24, 0.1));
      for (const n of [-12, 0, 5, 9]) tone(note(n), now + 0.2, 0.07, 6, 'triangle', 1, 1.2);
    },
  };
}
