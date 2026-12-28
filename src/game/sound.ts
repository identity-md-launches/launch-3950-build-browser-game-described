// Every sound in the harbour, made here from oscillators and noise: water, a slow
// chord and a tune that thins out as the evening goes, gulls, cicadas and crickets, the
// murmur of the market and the chimes at the shrine, the engine, the bell and its answer,
// voices, and the fireworks.
import type { Kit } from '../platform/kit/types';

export interface SoundState {
  speed: number; night: number; quiet: boolean; rain: number;
  /** The time of day, 0 to 1. */
  day: number;
  /** How near the ferry is to each of these, 0 to 1. */
  market: number; shrine: number; rock: number;
}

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
  /** Someone speaks: a few soft syllables, in a voice of their own. */
  voice(who: number): void;
  /** People ashore, glad of a firework. */
  crowd(size: number): void;
  /** The rainbow comes out. */
  bow(): void;
}

const note = (n: number): number => 146.83 * Math.pow(2, n / 12);
// D, E, G, A, B: a scale with no wrong notes.
const SCALE = [0, 2, 5, 7, 9, 12, 14, 17, 19, 21, 24];
/** The tune: one phrase of sixteen beats over each chord, as pairs of beat and note. */
const PHRASES: Array<Array<[number, number]>> = [
  [[0, 7], [2, 9], [3, 7], [4, 5], [8, 2], [10, 5], [12, 0]],
  [[0, 5], [2, 2], [4, -3], [8, 0], [9, 2], [12, 5]],
  [[0, 9], [2, 12], [4, 9], [6, 7], [8, 5], [12, 12], [14, 14]],
  [[0, 7], [3, 9], [4, 7], [8, 2], [11, 5], [12, 7]],
];
const BEATS = 16;
const CHORDS = [[-12, -5, 2, 5], [-15, -3, 2, 9], [-7, 0, 5, 9], [-5, 2, 7, 14]];

export function makeSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  // Everything passes one gentle limiter, so that three shells at once are loud and never harsh.
  const bus = ctx.createDynamicsCompressor();
  bus.threshold.value = -15;
  bus.knee.value = 10;
  bus.ratio.value = 7;
  bus.attack.value = 0.003;
  bus.release.value = 0.24;
  const level = ctx.createGain();
  level.gain.value = 0.92;
  bus.connect(level).connect(out);
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  dry.connect(bus);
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
  room.connect(wet).connect(bus);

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
  // The market from across the water: three bands of talk that rise and fall on their own.
  const talk = [330, 560, 910].map((f) => bed('bandpass', f, 3.2));
  const surf = bed('lowpass', 260, 0.5);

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
  let beatsIn = -2;
  let beatPart = 0;
  let resting = false;
  let round = 0;
  let nextChime = 2;
  let nextCicada = 3;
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

      talk.forEach(({ gain }, i) => {
        const chatter = Math.max(0, Math.sin(clock * (2.1 + i * 0.7)) * Math.sin(clock * (0.83 + i * 0.31) + i * 2)) * 0.7 + 0.3;
        glide(gain.gain, s.quiet ? 0 : s.market * chatter * (0.05 - i * 0.011) * (1 - s.rain * 0.5), 0.12);
      });
      glide(surf.gain.gain, s.rock * (0.08 + 0.1 * Math.max(0, Math.sin(clock * 0.62)) ** 2), 0.5);

      // The tune, one beat at a time. It slows as the night comes on, leaves notes out, and rests one phrase in four.
      beatPart += dt / (0.58 * (1 + s.night * 0.3));
      if (beatPart >= 1) {
        beatPart -= 1;
        beatsIn += 1;
        if (beatsIn >= BEATS || beatsIn === 0) {
          if (beatsIn >= BEATS) { chord = (chord + 1) % CHORDS.length; round += 1; }
          beatsIn = 0;
          voices.forEach((pair, i) => { for (const o of pair) glide(o.frequency, note(CHORDS[chord][i]), 0.9); });
          resting = round > 3 && round % 4 !== 0 && Math.random() < 0.34;
          pluck(CHORDS[chord][0] + 12, now + 0.02, s.quiet ? 0.02 : 0.05);
        }
        const level = s.quiet ? 0.024 : 0.075;
        // By night it is a small music box, an octave up; by day a plucked string.
        const box = s.night > 0.6;
        for (const [beat, n] of PHRASES[chord]) {
          if (beat !== beatsIn || resting || (beat > 0 && Math.random() < 0.14 + s.night * 0.14)) continue;
          const at = now + 0.02 + Math.random() * 0.025;
          if (box) { tone(note(n + 12), at, level * 0.75, 2.6, 'sine', 1.1); tone(note(n + 24) * 1.003, at, level * 0.24, 1.2, 'sine', 1); } else pluck(n, at, level);
        }
        // Between the phrases, broken chords, very softly.
        if (resting && beatsIn % 2 === 0) pluck(CHORDS[chord][(beatsIn / 2) % 4] + 12, now + 0.02, level * 0.42);
      }
      nextChime -= dt;
      if (nextChime <= 0) {
        nextChime = 2.5 + Math.random() * 6;
        if (s.shrine > 0.1 && !s.quiet) for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i += 1) tone(note(SCALE[5 + Math.floor(Math.random() * 6)] + 24), now + i * (0.09 + Math.random() * 0.2), 0.014 * s.shrine, 2.4, 'sine', 1.2, 0.002);
      }
      nextCicada -= dt;
      if (nextCicada <= 0) {
        nextCicada = 5 + Math.random() * 6;
        // Evening cicadas in the pines: a falling trill, only while the sun goes down.
        if (s.day > 0.28 && s.day < 0.56 && s.rain < 0.2) {
          const base = 3500 + Math.random() * 300;
          for (let i = 0; i < 22; i += 1) tone(base - i * 14, now + i * 0.082 + (i * i) * 0.0011, 0.0085 * Math.sin(((i + 1) / 23) * Math.PI) ** 0.6 * (0.7 + s.shrine * 0.8), 0.075, 'sine', 0.9, 0.018);
        }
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
      puff(500, 2400, now, 0.12, 0.5, 'bandpass', 0.6, 0.12);
      const n = SCALE[4 + (step % 6)];
      tone(note(n + 12), now + 0.5, 0.15, 2.1, 'sine', 1);
      tone(note(n + 19), now + 0.6, 0.08, 1.8, 'sine', 1);
    },
    step() {
      const now = ctx.currentTime;
      for (let i = 0; i < 3; i += 1) { puff(260, 120, now + i * 0.24, 0.2, 0.09, 'lowpass', 0.25); tone(118 - i * 7, now + i * 0.24, 0.08, 0.11, 'sine', 0.2); }
    },
    arrive() {
      const now = ctx.currentTime;
      puff(300, 90, now, 0.32, 0.3, 'lowpass', 0.4);
      pluck(5, now + 0.12, 0.15);
      pluck(12, now + 0.3, 0.13);
    },
    castOff() {
      const now = ctx.currentTime;
      puff(900, 300, now, 0.2, 0.4);
      pluck(7, now, 0.12);
    },
    carried() {
      const now = ctx.currentTime;
      [0, 5, 9, 14].forEach((n, i) => pluck(n + 5, now + i * 0.11, 0.12));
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
      [12, 14, 17, 19, 21, 24].forEach((n, i) => tone(note(n + 12), now + i * 0.13, 0.034, 1.3, 'sine', 0.8));
      for (let i = 0; i < 6; i += 1) puff(1400, 420, now + 0.3 + i * 0.32 + Math.random() * 0.15, 0.09, 0.12, 'bandpass', 0.6);
    },
    splash() { puff(1500, 500, ctx.currentTime, 0.2, 0.14, 'bandpass', 0.6); },
    bump(force) {
      const now = ctx.currentTime;
      const level = Math.min(0.55, 0.16 + force * 0.08);
      puff(240, 80, now, level, 0.2, 'lowpass', 0.4);
      tone(92, now, level * 0.6, 0.16, 'sine', 0.3);
    },
    flare() {
      const now = ctx.currentTime;
      puff(420, 1500, now, 0.16, 0.45, 'bandpass', 0.6, 0.1);
      pluck(9, now + 0.05, 0.12);
    },
    ting() {
      const now = ctx.currentTime + 0.55;
      for (const [f, level, length] of [[1244, 0.11, 1.9], [2520, 0.045, 1.1], [3410, 0.02, 0.7]]) tone(f, now, level, length, 'sine', 0.9, 0.003);
    },
    aim() {
      const now = ctx.currentTime + 0.15;
      [5, 9, 12, 17].forEach((n, i) => tone(note(n + 12), now + i * 0.1, 0.11, 1.8, 'triangle', 1));
    },
    rise() {
      puff(700, 2300, ctx.currentTime, 0.26, 1.5, 'bandpass', 0.9, 0.5);
    },
    burst(size) {
      // Light comes first; the sound crosses the bay after it.
      const now = ctx.currentTime + 0.22;
      puff(420, 48, now, 0.5 * size, 1.1, 'lowpass', 0.9, 0.006);
      tone(58, now, 0.26 * size, 0.6, 'sine', 0.8);
      for (let i = 0; i < 9; i += 1) puff(3200, 1900, now + 0.35 + Math.random() * 1.1, 0.16 * size, 0.05, 'bandpass', 0.8);
    },
    voice(who) {
      const now = ctx.currentTime + 0.05;
      const pitch = 135 + ((who * 47) % 13) * 13;
      const count = 3 + (who % 3);
      const body = ctx.createBiquadFilter();
      body.type = 'bandpass';
      body.Q.value = 1.6;
      const level = ctx.createGain();
      level.gain.value = 3.4;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      o.frequency.setValueAtTime(pitch, now);
      let at = now;
      for (let i = 0; i < count; i += 1) {
        const long = 0.1 + Math.random() * 0.09;
        const lift = 1 + (Math.random() - 0.45) * 0.22 - (i === count - 1 ? 0.12 : 0);
        o.frequency.linearRampToValueAtTime(pitch * lift, at + long * 0.5);
        body.frequency.setValueAtTime(420 + Math.random() * 620, at);
        body.frequency.linearRampToValueAtTime(420 + Math.random() * 620, at + long);
        g.gain.linearRampToValueAtTime(0.085, at + 0.03);
        g.gain.linearRampToValueAtTime(0.004, at + long);
        at += long + 0.035;
      }
      g.gain.linearRampToValueAtTime(0.0001, at + 0.05);
      o.connect(body).connect(g).connect(level);
      level.connect(dry);
      level.connect(room);
      o.start(now);
      o.stop(at + 0.1);
    },
    crowd(size) {
      const now = ctx.currentTime + 0.5;
      puff(520, 380, now, 0.09 * size, 1.7, 'bandpass', 1, 0.45);
      puff(980, 700, now + 0.08, 0.05 * size, 1.4, 'bandpass', 1, 0.4);
      for (let i = 0; i < 5; i += 1) tone(180 + Math.random() * 190, now + Math.random() * 0.3, 0.011 * size, 1.2 + Math.random() * 0.5, 'triangle', 1, 0.35);
    },
    bow() {
      const now = ctx.currentTime + 0.1;
      [0, 5, 7, 9, 12, 14, 17, 21].forEach((n, i) => tone(note(n + 12), now + i * 0.17, 0.055, 2.6, 'sine', 1.2, 0.05));
    },
    finish() {
      const now = ctx.currentTime;
      [0, 5, 9, 12, 17, 21, 24].forEach((n, i) => pluck(n, now + i * 0.24, 0.1));
      for (const n of [-12, 0, 5, 9]) tone(note(n), now + 0.2, 0.07, 6, 'triangle', 1, 1.2);
    },
  };
}
