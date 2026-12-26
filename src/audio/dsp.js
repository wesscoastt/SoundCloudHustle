// Every sound in the game, as plain maths. One-shots are rendered once into Float32Arrays and
// reused by the live sequencer and by the full song renderer. Runs in Node too, so tests can listen.
export const SR = 44100;
const TAU = Math.PI * 2, { sin, exp, tanh, floor, min, max, abs, pow, random } = Math;
export const mtof = (m) => 440 * pow(2, (m - 69) / 12);
export function rng(seed) { let a = seed >>> 0 || 1; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const buf = (sec) => new Float32Array(floor(sec * SR));

// Topology-preserving state variable filter: stable when swept.
export class SVF {
  constructor(f = 1000, q = .7) { this.a = 0; this.b = 0; this.set(f, q); }
  set(f, q) { const g = Math.tan(Math.PI * min(f, SR * .45) / SR), k = 1 / q; this.k = k; this.a1 = 1 / (1 + g * (g + k)); this.a2 = g * this.a1; this.a3 = g * this.a2; }
  run(x) { const v3 = x - this.b, v1 = this.a1 * this.a + this.a2 * v3, v2 = this.b + this.a2 * this.a + this.a3 * v3; this.a = 2 * v1 - this.a; this.b = 2 * v2 - this.b; this.lp = v2; this.bp = v1; this.hp = x - this.k * v1 - v2; return v2; }
}
const saw = (p, dt) => { let v = 2 * p - 1; if (p < dt) { const t = p / dt; v -= t + t - t * t - 1; } else if (p > 1 - dt) { const t = (p - 1) / dt; v -= t * t + t + t + 1; } return v; };
const fadeOut = (o, ms = 8) => { const n = min(o.length, floor(ms * SR / 1000)); for (let i = 0; i < n; i++) o[o.length - 1 - i] *= i / n; return o; };
const norm = (o, to = .9) => { let m = 0; for (let i = 0; i < o.length; i++) m = max(m, abs(o[i])); if (m > 0) for (let i = 0; i < o.length; i++) o[i] *= to / m; return o; };

/* ---------- drums ---------- */
const DRUMS = {
  kick(r) { const o = buf(.42); let p = 0; const h = new SVF(3500, .7); for (let i = 0; i < o.length; i++) { const t = i / SR, f = 47 + 165 * exp(-t * 42) + 40 * exp(-t * 11); p += f / SR; h.run(r() * 2 - 1); o[i] = tanh(sin(TAU * p) * exp(-t * 8.5) * 2.1) + h.hp * exp(-t * 420) * .5; } return o; },
  dusty(r) { const o = buf(.3); let p = 0; const l = new SVF(2400, .7); for (let i = 0; i < o.length; i++) { const t = i / SR, f = 58 + 120 * exp(-t * 55); p += f / SR; o[i] = l.run(tanh(sin(TAU * p) * exp(-t * 13) * 3) + (r() * 2 - 1) * exp(-t * 150) * .5); } return o; },
  snare(r) { const o = buf(.26), b = new SVF(2100, .8), h = new SVF(900, .7); let p = 0; for (let i = 0; i < o.length; i++) { const t = i / SR, n = r() * 2 - 1; p += (178 + 90 * exp(-t * 60)) / SR; b.run(n); h.run(n); o[i] = tanh((sin(TAU * p) * exp(-t * 24) * .8 + (b.bp * .8 + h.hp * .55) * exp(-t * 17)) * 1.6); } return o; },
  crack(r) { const o = buf(.22), h = new SVF(1500, .9), l = new SVF(6500, .7); let p = 0; for (let i = 0; i < o.length; i++) { const t = i / SR, n = r() * 2 - 1; p += (205 + 60 * exp(-t * 80)) / SR; h.run(n); o[i] = l.run(tanh((sin(TAU * p) * exp(-t * 28) * 1.1 + h.hp * exp(-t * 21) * .8) * 2)); } return o; },
  clap(r) { const o = buf(.3), b = new SVF(1250, 1.4), h = new SVF(700, .7); for (let i = 0; i < o.length; i++) { const t = i / SR; let e = 0; for (const d of [0, .011, .023]) if (t >= d) e = max(e, exp(-(t - d) * 190)); if (t > .032) e = max(e, .75 * exp(-(t - .032) * 19)); b.run(r() * 2 - 1); h.run(b.bp); o[i] = tanh(h.hp * e * 3.4); } return o; },
  snap(r) { const o = buf(.14), b = new SVF(2300, 5); for (let i = 0; i < o.length; i++) { const t = i / SR; b.run(r() * 2 - 1); o[i] = b.bp * (exp(-t * 60) + (t > .009 ? .7 * exp(-(t - .009) * 70) : 0)); } return o; },
  hat(r) { return metal(r, .07, 75, 8200); }, tick(r) { return metal(r, .045, 120, 9600); }, open(r) { return metal(r, .36, 10, 7600); },
  shaker(r) { const o = buf(.09), h = new SVF(6200, 1); for (let i = 0; i < o.length; i++) { const t = i / SR; h.run(r() * 2 - 1); o[i] = h.hp * sin(Math.PI * min(1, t / .09)) * exp(-t * 12); } return o; },
  rim(r) { const o = buf(.07); for (let i = 0; i < o.length; i++) { const t = i / SR; o[i] = (sin(TAU * 1720 * t) + .6 * sin(TAU * 820 * t)) * exp(-t * 85) + (r() * 2 - 1) * exp(-t * 500) * .3; } return o; },
  crash(r) { const o = metal(r, 1.7, 2.3, 4800); for (let i = 0; i < o.length; i++) o[i] += (r() * 2 - 1) * .12 * exp(-i / SR * 3); return o; },
  scratch(r) { const o = buf(.24), b = new SVF(1200, 3); for (let i = 0; i < o.length; i++) { const t = i / SR, u = t / .24; b.set(500 + 2400 * abs(sin(u * Math.PI * 2)), 3.5); b.run(r() * 2 - 1); o[i] = b.bp * abs(sin(u * Math.PI * 2)) * .9; } return o; },
  riser(r) { const o = buf(1.6), b = new SVF(500, 2); for (let i = 0; i < o.length; i++) { const u = i / o.length; if (!(i & 15)) b.set(400 + 7000 * u * u, 2); b.run(r() * 2 - 1); o[i] = b.bp * u * u; } return o; },
};
function metal(r, len, dec, hpf) { const o = buf(len), h = new SVF(hpf, .8), F = [2050, 3076, 3690, 5230, 5400, 8000].map((f) => f * (1 + (r() - .5) * .02)), P = F.map(() => r()); for (let i = 0; i < o.length; i++) { const t = i / SR; let v = 0; for (let k = 0; k < 6; k++) { P[k] += F[k] / SR; if (P[k] >= 1) P[k] -= 1; v += P[k] < .5 ? 1 : -1; } h.run(v * .16 + (r() * 2 - 1) * .5); o[i] = h.hp * exp(-t * dec); } return o; }

/* ---------- pitched ---------- */
const PITCH = {
  // The 808. Saturated on purpose: phone speakers can't play the fundamental, only its harmonics.
  sub(m, d) { const o = buf(d + .12), f0 = mtof(m); let p = 0; const l = new SVF(1500, .7); for (let i = 0; i < o.length; i++) { const t = i / SR, f = f0 * (1 + 1.3 * exp(-t * 48)); p += f / SR; const e = exp(-t * 1.55) * (t > d ? exp(-(t - d) * 55) : 1), s = sin(TAU * p); o[i] = l.run(tanh((s + .13 * sin(TAU * p * 2) + .1 * sin(TAU * 3 * p)) * e * 2.4)) * min(1, t * 900); } return o; },
  upright(m, d) { const o = buf(min(d + .2, 1.2)), f = mtof(m); for (let i = 0; i < o.length; i++) { const t = i / SR; let v = 0; for (let k = 1; k < 6; k++) v += sin(TAU * f * k * t + k) * exp(-t * (2.6 + k * 2.4)) / pow(k, 1.1); o[i] = tanh(v * 1.5) * min(1, t * 260) * (t > d ? exp(-(t - d) * 26) : 1); } return o; },
  keys(m, d) { const o = buf(d + .5), f = mtof(m); for (let i = 0; i < o.length; i++) { const t = i / SR, e = exp(-t * 1.9) * (t > d ? exp(-(t - d) * 9) : 1), tine = .55 * exp(-t * 14) * sin(TAU * f * 14 * t); o[i] = (sin(TAU * f * t + (1.15 * exp(-t * 3.2) + .25) * sin(TAU * f * t) + tine * .5) + .14 * tine) * e * (1 + .12 * sin(TAU * 4.6 * t)) * min(1, t * 300); } return o; },
  bell(m, d) { const o = buf(d + 1), f = mtof(m); for (let i = 0; i < o.length; i++) { const t = i / SR; o[i] = (sin(TAU * f * t + 2.3 * exp(-t * 4) * sin(TAU * f * 3.51 * t)) * exp(-t * 3.4) + .35 * sin(TAU * f * 2.005 * t) * exp(-t * 5)) * min(1, t * 900); } return fadeOut(o, 40); },
  pluck(m, d) { const f = mtof(m), N = SR / f, n = floor(N), o = buf(min(d + .7, 1.7)), r = rng(m * 91), L = new Float32Array(n + 2); let y = 0; for (let i = 0; i < n; i++) { y += (r() * 2 - 1 - y) * .6; L[i] = y; } let q = 0, prev = 0; const fr = N - n; for (let i = 0; i < o.length; i++) { const a = L[q], b = L[(q + 1) % n], v = a * (1 - fr) + b * fr; const w = (v + prev) * .4982; prev = v; L[q] = w; q = (q + 1) % n; o[i] = v * (i / SR > d + .3 ? exp(-(i / SR - d - .3) * 12) : 1); } return norm(o, .8); },
  piano(m, d) { const o = buf(d + .45), f = mtof(m), B = 4e-4; for (let k = 1; k <= 9; k++) { const fk = f * k * Math.sqrt(1 + B * k * k), a = pow(k, -1.25), dc = 1 + k * .75 + f / 900; if (fk > 15000) break; for (let i = 0; i < o.length; i++) { const t = i / SR; o[i] += sin(TAU * fk * t) * a * (.7 * exp(-t * dc * 1.5) + .3 * exp(-t * dc * .45)); } } for (let i = 0; i < o.length; i++) { const t = i / SR; o[i] *= min(1, t * 420) * (t > d ? exp(-(t - d) * 14) : 1); } return o; },
  pad(m, d) { return saws(m, d, [-.09, .07, .0, .12], .22, .5, 520, 900, .6); },
  strings(m, d) { return saws(m, d, [-.07, .06, .02], .09, .3, 2300, 1300, .7); },
  choir(m, d) { const src = saws(m, d, [-.08, .08, .01], .16, .45, 7000, 0, .6), F = [[640, 7, 1], [1150, 8, .55], [2700, 9, .22]].map(([f, q, g]) => [new SVF(f, q), g]), o = new Float32Array(src.length); for (let i = 0; i < o.length; i++) { let v = 0; for (const [s, g] of F) { s.run(src[i]); v += s.bp * g; } o[i] = v * .55; } return norm(o, .7); },
  flute(m, d) { const o = buf(d + .14), f = mtof(m), r = rng(m), b = new SVF(f * 2, 2); let p = 0; for (let i = 0; i < o.length; i++) { const t = i / SR, vib = 1 + .006 * sin(TAU * 5.1 * t) * min(1, max(0, t - .15) * 5); p += f * vib / SR; b.run(r() * 2 - 1); o[i] = (sin(TAU * p) + .22 * sin(TAU * 2 * p) + .07 * sin(TAU * 3 * p) + b.bp * (.09 + .4 * exp(-t * 30))) * min(1, t * 22) * (t > d ? exp(-(t - d) * 28) : 1); } return fadeOut(o); },
  lead(m, d) { const o = buf(d + .1), f = mtof(m), l = new SVF(2600, 1.1); let p = 0, q = 0; for (let i = 0; i < o.length; i++) { const t = i / SR, v = 1 + .007 * sin(TAU * 5.6 * t) * min(1, t * 4); p = (p + f * v / SR) % 1; q = (q + f * v * 1.006 / SR) % 1; o[i] = l.run((p < .5 ? .5 : -.5) + saw(q, f / SR) * .5) * min(1, t * 140) * (t > d ? exp(-(t - d) * 50) : 1); } return fadeOut(o); },
  brass(m, d) { const o = buf(d + .12), f = mtof(m), l = new SVF(500, 1); let a = 0, b = .3, c = .6; for (let i = 0; i < o.length; i++) { const t = i / SR; if (!(i & 7)) l.set(450 + 3600 * min(1, t * 26) * exp(-t * 3.4), 1.1); a = (a + f / SR) % 1; b = (b + f * 1.007 / SR) % 1; c = (c + f * .994 / SR) % 1; o[i] = l.run((saw(a, f / SR) + saw(b, f / SR) + saw(c, f / SR)) * .36) * min(1, t * 70) * (t > d ? exp(-(t - d) * 32) : 1); } return fadeOut(o); },
  cowbell(m, d) { const o = buf(min(.5, d + .25)), f = mtof(m), b = new SVF(f * 1.6, 1.3); let p = 0, q = 0; for (let i = 0; i < o.length; i++) { const t = i / SR; p = (p + f / SR) % 1; q = (q + f * 1.504 / SR) % 1; b.run((p < .5 ? 1 : -1) * .6 + (q < .5 ? 1 : -1) * .45); o[i] = tanh((b.bp * 1.4 + b.lp * .3) * (exp(-t * 28) * .6 + exp(-t * 7) * .65) * 1.7); } return fadeOut(o); },
};
function saws(m, d, det, att, rel, cut, open, q) { const o = buf(d + rel), l = new SVF(cut, q), P = det.map((_, i) => i * .37 % 1), F = det.map((x) => mtof(m + x)); for (let i = 0; i < o.length; i++) { const t = i / SR; if (open && !(i & 31)) l.set(cut + open * sin(min(1, t / max(.4, d)) * Math.PI), q); let v = 0; for (let k = 0; k < F.length; k++) { P[k] += F[k] / SR; if (P[k] >= 1) P[k] -= 1; v += saw(P[k], F[k] / SR); } o[i] = l.run(v / F.length) * min(1, t / att) * (t > d ? max(0, 1 - (t - d) / rel) : 1); } return o; }

// A talkbox: a buzzing lead shaped by the vowels of the words it follows. It plays the flow, it doesn't pretend to be a voice.
const VOWEL = { a: [760, 1250, 2550], e: [520, 1850, 2550], i: [310, 2250, 3000], o: [480, 880, 2500], u: [330, 860, 2300], y: [340, 2150, 2900] };
export function talkbox(m, d, v1 = 'a', v2 = v1) {
  const o = buf(d + .05), f = mtof(m), A = VOWEL[v1] || VOWEL.a, B = VOWEL[v2] || A, S = [new SVF(500, 7), new SVF(1200, 9), new SVF(2500, 9)], G = [1, .62, .26]; let p = 0, q = 0;
  for (let i = 0; i < o.length; i++) { const t = i / SR, u = min(1, max(0, t / d - .35) * 2); if (!(i & 31)) for (let k = 0; k < 3; k++) S[k].set(A[k] + (B[k] - A[k]) * u, 6 + k); const fr = f * (1 - .05 * exp(-t * 45)) * (1 + .008 * sin(TAU * 5.5 * t) * min(1, max(0, t - .18) * 6)); p = (p + fr / SR) % 1; q = (q + fr * 1.004 / SR) % 1; const s = saw(p, fr / SR) * .6 + saw(q, fr / SR) * .4; let v = 0; for (let k = 0; k < 3; k++) { S[k].run(s); v += S[k].bp * G[k]; } o[i] = tanh(v * 1.1 + s * .05) * min(1, t * 90) * (t > d - .03 ? max(0, 1 - (t - d + .03) / .08) : 1); }
  return fadeOut(o);
}
const cache = new Map();
export function drum(name) { let b = cache.get(name); if (!b) cache.set(name, b = norm(fadeOut(DRUMS[name](rng(name.length * 977 + name.charCodeAt(0))), 6), .95)); return b; }
export function note(inst, m, d) { d = max(.06, Math.round(d * 40) / 40); const k = inst + m + '_' + d; let b = cache.get(k); if (!b) { b = PITCH[inst](m, d); if (cache.size > 500) for (const x of cache.keys()) { if (/\d_/.test(x)) { cache.delete(x); break; } } cache.set(k, b); } return b; }
export const INSTRUMENTS = { keys: 'Electric keys', piano: 'Piano', bell: 'Bells', pluck: 'Guitar pluck', flute: 'Flute', strings: 'Strings', choir: 'Choir', pad: 'Warm pad', brass: 'Brass', lead: 'Synth lead', cowbell: 'Cowbell' };
// How loud each plays against the drums, and how much room it gets.
export const LEVEL = { keys: [.3, .25], piano: [.42, .22], bell: [.3, .42], pluck: [.42, .22], flute: [.3, .4], strings: [.3, .35], choir: [.4, .5], pad: [.36, .4], brass: [.38, .22], lead: [.26, .28], cowbell: [.34, .18] };
