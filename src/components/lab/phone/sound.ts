/**
 * The phone's sound, made in the browser (no audio files): a beat under the
 * videos, a chime for each ping, a pop for each reward. Browsers allow sound
 * only after the person taps something, so `enable` must run inside a tap.
 * Also the buzz: short vibrations, on phones that support them.
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let beat: number | null = null;
let step = 0;

export function enable(): boolean {
  if (typeof window === "undefined") return false;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.35;
    master.connect(ctx.destination);
  }
  void ctx.resume();
  return true;
}

export const enabled = () => !!ctx && ctx.state === "running";

function tone(freq: number, dur: number, type: OscillatorType, vol: number, when = 0, slideTo?: number) {
  if (!ctx || !master) return;
  const t = ctx.currentTime + when;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noise(dur: number, vol: number) {
  if (!ctx || !master) return;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  const g = ctx.createGain();
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 6000;
  g.gain.value = vol;
  src.buffer = buf;
  src.connect(hp).connect(g).connect(master);
  src.start();
}

const bass = [55, 55, 65.4, 49];

/** A simple four-on-the-floor loop at about 120 beats a minute. */
export function startBeat() {
  if (!ctx || beat !== null) return;
  beat = window.setInterval(() => {
    const s = step++ % 16;
    if (s % 4 === 0) tone(140, 0.18, "sine", 0.9, 0, 45); // kick
    if (s % 2 === 1) noise(0.04, 0.25); // hat
    if (s % 8 === 4) noise(0.12, 0.35); // snare-ish
    if (s % 4 === 2) tone(bass[Math.floor(step / 16) % bass.length], 0.2, "triangle", 0.35);
  }, 125);
}

export function stopBeat() {
  if (beat !== null) window.clearInterval(beat);
  beat = null;
}

/** Two bright notes, like an alert. */
export function chime() {
  tone(1318.5, 0.18, "sine", 0.35);
  tone(1760, 0.3, "sine", 0.3, 0.09);
}

/** A soft, rewarding pop. */
export function pop() {
  tone(520, 0.12, "sine", 0.5, 0, 1040);
}

/** Three rising notes for a surprise. */
export function sparkle() {
  [784, 988, 1318.5].forEach((f, i) => tone(f, 0.16, "triangle", 0.3, i * 0.07));
}

/** A buzz, where phones support it. */
export function buzz(pattern: number | number[]) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(pattern);
}
