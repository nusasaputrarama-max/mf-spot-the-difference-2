// audio.js — tiny WebAudio chimes, synthesized live; no sound files, no network.
let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = "sine", gain = 0.16) {
  if (muted || !ensureCtx()) return;
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function playFound(combo = 0) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8)); // rises with each find
  tone(base, 0, 0.16);
  tone(base * 1.5, 0.07, 0.22);
}

export function playMiss() {
  tone(150, 0, 0.18, "square", 0.06);
  tone(118, 0.05, 0.2, "square", 0.05);
}

export function playHint() {
  tone(880, 0, 0.12, "triangle");
  tone(1174, 0.1, 0.16, "triangle");
}

export function playWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.32, "triangle", 0.18));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}
export function isMuted() { return muted; }
