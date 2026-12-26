// Turns a beat (and the words written over it) into a finished, mixed stereo song. Pure maths: used by the game and the tests.
import { SR, drum, note, talkbox, SVF, rng, LEVEL } from './dsp.js';
import { STYLES, degree, chordAt, LANES } from './beat.js';
export const stepLen = (b) => 60 / b.bpm / 4;
export const barLen = (b) => stepLen(b) * 16;
const LANE_GAIN = { kick: .9, bass: .5, snare: .74, clap: .5, hat: .3, open: .27, perc: .28 }, LANE_PAN = { hat: .18, open: -.22, perc: .34, clap: -.06 };
export const laneGain = (l) => LANE_GAIN[l], lanePan = (l) => LANE_PAN[l] || 0;
export function swingAt(b, i) { return i % 2 ? STYLES[b.style].swing * stepLen(b) : 0; }

// Everything that sounds on one sixteenth. `on` says which parts are playing. Shared by the live sequencer.
export function stepEvents(b, bar, i, on, emit) {
  const st = STYLES[b.style], s = stepLen(b), at = (bar % 2) * 16 + i, L = b.lanes, ch = chordAt(b, bar);
  if (on.drums) for (const l of LANES) { const v = L[l][at]; if (!v || l === 'bass') continue; const acc = l === 'hat' ? (i % 4 === 0 ? 1 : i % 2 ? .55 : .75) : 1; if (l === 'hat' && v === 2) for (let k = 0; k < 3; k++) emit({ k: 'drum', n: st.kit[l], t: k * s / 1.5, g: LANE_GAIN[l] * (.6 + k * .16), pan: LANE_PAN[l], lane: l }); else emit({ k: 'drum', n: st.kit[l], t: 0, g: LANE_GAIN[l] * acc * (v === 2 ? 1.2 : 1), pan: LANE_PAN[l] || 0, lane: l, wet: l === 'snare' || l === 'clap' ? .16 : 0 }); }
  if (on.bass && L.bass[at]) { let n = 1; while (n < 10 && !L.bass[(at + n) % 32] && i + n < 16) n++; const up = L.bass[at] === 2; const m = degree(b, ch, 1); emit({ k: 'note', n: st.bass, m: m + (m < 29 ? 12 : 0) + (up ? (st.scale === 'phryg' ? 5 : 7) : 0), t: 0, d: Math.min(1.7, n * s * .96), g: LANE_GAIN.bass * (st.bass === 'upright' ? 1.05 : 1), lane: 'bass' }); }
  if (on.chords) { const tri = [ch, ch + 2, ch + 4, ch + 6].slice(0, st.scale === 'dorian' ? 4 : 3), inst = st.comp, g = LEVEL[inst][0] * .62 * (on.soft || 1), wet = LEVEL[inst][1];
    const play = (d, roll = 0, k = 1) => tri.forEach((c, j) => emit({ k: 'note', n: inst, m: degree(b, c, 3), t: j * roll, d, g: g * k, pan: (j - 1) * .3, wet }));
    if (st.compMode === 'hold') { if (!i) play(s * 15.4); } else if (st.compMode === 'roll') { if (!i) play(s * 9, .022); if (i === 10) play(s * 5, .014, .7); } else if (st.compMode === 'stab') { if (i === 0) play(s * 2.6); if (i === 6 || i === 11) play(s * 1.4, 0, .75); } else if (i % 4 === 0 || i % 16 === 14) play(s * 1.6, 0, i ? .7 : 1); }
  if (on.melody) { const d = b.mel[at]; if (d >= 0) { let n = 1; while (n < 6 && b.mel[(at + n) % 32] < 0 && at + n < 32) n++; const [g, wet] = LEVEL[b.inst]; emit({ k: 'note', n: b.inst, m: degree(b, d, b.inst === 'cowbell' ? 4 : b.inst === 'choir' || b.inst === 'strings' ? 3 : 4), t: 0, d: Math.min(1.4, n * s * .92), g: g * (on.lead || 1), pan: -.08, wet }); } }
}

// intro, verse, hook, outro. Verse length follows the words: one line is a bar, or two in half-time styles.
export function arrange(b, lines = 8) { const per = STYLES[b.style].half ? 2 : 1, verse = Math.max(8, lines * per), hook = STYLES[b.style].half || b.bpm > 110 ? 8 : 4, S = [['intro', b.bpm > 110 ? 4 : 2], ['verse', verse], ['hook', hook], ['outro', 2]]; let bar = 0; return { per, parts: S.map(([name, bars]) => { const p = { name, from: bar, bars }; bar += bars; return p; }), bars: bar }; }
const PARTS = { intro: { chords: 1, melody: 1, soft: 1.1 }, verse: { drums: 1, bass: 1, chords: 1, soft: .8 }, hook: { drums: 1, bass: 1, chords: 1, melody: 1, soft: 1, lead: 1.15 }, outro: { chords: 1, melody: 1, bass: 1 } };

export function add(L, R, src, at, g, pan = 0, rate = 1) { const a = Math.max(0, Math.round(at * SR)), gl = g * Math.min(1, 1 - pan), gr = g * Math.min(1, 1 + pan), n = Math.min(src.length, L.length - a); for (let i = 0; i < n; i++) { const v = src[i]; L[a + i] += v * gl; R[a + i] += v * gr; } }
// opts: words (from flow.js, times in seconds from the verse start), voice {data, offset, gain}, full
export function renderSong(b, { words = [], lines = 8, voice = null, quality = 70, parts = null } = {}) {
  const st = STYLES[b.style], A = parts || arrange(b, lines), bl = barLen(b), s = stepLen(b), len = Math.ceil((A.bars * bl + 1.6) * SR), L = new Float32Array(len), R = new Float32Array(len), WL = new Float32Array(len), WR = new Float32Array(len), BL = new Float32Array(len), kicks = [], r = rng(b.seed + 3);
  for (const p of A.parts) for (let bar = p.from; bar < p.from + p.bars; bar++) { const on = { ...PARTS[p.name], ...(p.on || {}) }, last = bar === p.from + p.bars - 1;
    if (p.name === 'verse' && bar - p.from >= p.bars / 2) on.melody = 1, on.lead = .45;
    for (let i = 0; i < 16; i++) { const cut = last && p.name === 'verse' && i >= 12; const t0 = (bar * 16 + i) * s + swingAt(b, i); stepEvents(b, bar, i, cut ? { ...on, drums: i === 12, bass: 0 } : on, (e) => { const t = t0 + e.t + (e.k === 'drum' && e.lane !== 'kick' ? (r() - .5) * .006 : 0), src = e.k === 'drum' ? drum(e.n) : note(e.n, e.m, e.d), g = e.g * (e.k === 'drum' ? .93 + r() * .1 : 1);
      if (e.lane === 'bass') add(BL, BL, src, t, g * .5, 0); else if (e.lane === 'kick') { kicks.push(t); add(L, R, src, t, g); } else { add(L, R, src, t, g, e.pan); if (e.wet) add(WL, WR, src, t, g * e.wet, -e.pan); } }); }
    if (bar === p.from && (p.name === 'hook' || p.name === 'verse')) { add(L, R, drum('crash'), bar * bl, .22, .1); add(WL, WR, drum('crash'), bar * bl, .1); }
    if (last && p.name !== 'outro') add(WL, WR, drum('riser'), Math.max(0, (bar + 1) * bl - 1.6), p.name === 'intro' ? .2 : .12); }
  // the 808 ducks under the kick, so both can be loud
  const duck = new Float32Array(len).fill(1); for (const k of kicks) { const a = Math.round(k * SR), n = Math.round(.13 * SR); for (let i = 0; i < n && a + i < len; i++) duck[a + i] = Math.min(duck[a + i], .3 + .7 * (i / n)); }
  for (let i = 0; i < len; i++) { L[i] += BL[i] * duck[i]; R[i] += BL[i] * duck[i]; }
  const verse = A.parts.find((p) => p.name === 'verse'), v0 = (verse ? verse.from : 0) * bl;
  if (voice && st.screw) voice = { ...voice, data: resample(voice.data, 1 / st.screw), lead: (voice.lead || 0) * st.screw, offset: (voice.offset || 0) * st.screw };
  if (voice) mixVoice(L, R, WL, WR, voice, v0);
  else for (const w of words) for (const sy of w.syl) { const src = talkbox(sy.m, Math.max(.07, sy.d), sy.v, sy.v2); add(L, R, src, v0 + sy.t, .27 * (sy.g || 1), 0); add(WL, WR, src, v0 + sy.t, .06, .2); }
  reverb(WL, WR); const echo = Math.round(s * 3 * SR); for (let i = 0; i < len; i++) { const e = i >= echo ? WL[i - echo] * .22 : 0; L[i] += WL[i] + e; R[i] += WR[i] + (i >= echo ? WR[i - echo] * .16 : 0); }
  if (st.lofi) tape(L, R, r, b.style === 'phonk' ? 9000 : 5200, b.style === 'phonk' ? .004 : .006);
  if (st.screw) chop(L, R, A, bl); master(L, R, quality);
  let out = [L, R]; if (st.screw) out = out.map((x) => resample(x, st.screw));
  return { L: out[0], R: out[1], rate: SR, length: out[0].length / SR, arrange: A, stretch: st.screw ? 1 / st.screw : 1 };
}
export const stretchOf = (b) => (STYLES[b.style].screw ? 1 / STYLES[b.style].screw : 1);
function resample(x, k) { const o = new Float32Array(Math.floor(x.length / k)); for (let i = 0; i < o.length; i++) { const p = i * k, a = p | 0, f = p - a; o[i] = x[a] * (1 - f) + (x[a + 1] || 0) * f; } return o; }
// Chopped: at the end of every fourth bar of the hook, the DJ grabs two beats and says them twice.
function chop(L, R, A, bl) { for (const p of A.parts) if (p.name === 'hook' || p.name === 'intro') for (let bar = p.from + 1; bar < p.from + p.bars; bar += 2) { const a = Math.round((bar * bl + bl / 2) * SR), n = Math.round(bl / 4 * SR); for (const X of [L, R]) for (let i = 0; i < n && a + n + i < X.length; i++) { const e = Math.min(1, i / 200, (n - i) / 200); X[a + n + i] = X[a + i] * e; } } }
function tape(L, R, r, cut, wow) { const f = [new SVF(cut, .6), new SVF(cut, .6)], h = new SVF(1800, .6), n = L.length, l0 = L.slice(), r0 = R.slice(); let crack = 0; for (let i = 0; i < n; i++) { const d = (1 + Math.sin(i / SR * 3.9)) * wow * SR * .16 + (1 + Math.sin(i / SR * 21)) * 1.6, p = Math.max(0, i - d), a = p | 0, u = p - a; if (r() < .00016) crack = (r() - .5) * .22; crack *= .82; h.run(r() * 2 - 1); const z = h.lp * .009 + crack; L[i] = f[0].run(l0[a] * (1 - u) + (l0[a + 1] || 0) * u) + z; R[i] = f[1].run(r0[a] * (1 - u) + (r0[a + 1] || 0) * u) + z; } }
export function reverb(L, R, size = 1) { const run = (x, off) => { const C = [1557, 1617, 1491, 1422, 1277, 1356].map((d) => ({ b: new Float32Array(Math.round((d + off) * size)), i: 0, z: 0 })), P = [225, 556, 441].map((d) => ({ b: new Float32Array(d + off), i: 0 })), h = new SVF(260, .7); for (let i = 0; i < x.length; i++) { const v = x[i]; let o = 0; for (const c of C) { const y = c.b[c.i]; c.z += (y - c.z) * .62; c.b[c.i] = v + c.z * .83; if (++c.i >= c.b.length) c.i = 0; o += y; } for (const a of P) { const y = a.b[a.i]; a.b[a.i] = o + y * .5; o = y - o * .5; if (++a.i >= a.b.length) a.i = 0; } h.run(o * .34); x[i] = v * .35 + h.hp; } }; run(L, 0); run(R, 23); }
// A real recorded voice: cut the rumble, even it out, put it in the room with the beat.
function mixVoice(L, R, WL, WR, v, v0) { const h = new SVF(110, .7), p = new SVF(3200, .9); let env = 0, pk = 0; const d = v.data; for (let i = 0; i < d.length; i++) pk = Math.max(pk, Math.abs(d[i])); if (pk < .002) return; const k = .85 / pk, a0 = Math.round((v0 - (v.lead || 0) + (v.offset || 0)) * SR), g = v.gain == null ? .85 : v.gain; for (let i = 0; i < d.length; i++) { const a = a0 + i; if (a < 0 || a >= L.length) continue; h.run(d[i] * k); let x = h.hp; p.run(x); x += p.bp * .35; const e = Math.abs(x); env += (e - env) * (e > env ? .02 : .0006); x *= env > .16 ? Math.pow(.16 / env, .62) : 1; x = Math.tanh(x * 2.3) * .5 * g; L[a] += x; R[a] += x; WL[a] += x * .13; WR[a] += x * .13; } }
export function master(L, R, quality = 70) { // a rough take has less air; a good studio opens the top
  const cut = 7500 + quality * 120, F = [new SVF(cut, .6), new SVF(cut, .6)], H = [new SVF(30, .7), new SVF(30, .7)], P = [new SVF(1500, .5), new SVF(1500, .5)], A = [new SVF(6000, .6), new SVF(6000, .6)], pres = .75 + quality * .004; let sum = 0, n = 0; for (let i = 0; i < L.length; i++) { H[0].run(F[0].run(L[i])); H[1].run(F[1].run(R[i])); L[i] = H[0].hp; R[i] = H[1].hp; P[0].run(L[i]); P[1].run(R[i]); A[0].run(L[i]); A[1].run(R[i]); L[i] += P[0].hp * pres + A[0].hp * .7; R[i] += P[1].hp * pres + A[1].hp * .7; const e = L[i] * L[i] + R[i] * R[i]; if (e > 4e-4) { sum += e; n += 2; } }
  const g = Math.min(4, .2 / Math.max(.01, Math.sqrt(sum / Math.max(1, n)))); let env = 0; const T = .82; for (let i = 0; i < L.length; i++) { let l = L[i] * g, r = R[i] * g; const p = Math.max(Math.abs(l), Math.abs(r)); env = p > env ? env + (p - env) * .12 : env * .99975; const k = env > T ? T / env : 1; l *= k; r *= k; L[i] = Math.tanh(l * 1.05) * .97; R[i] = Math.tanh(r * 1.05) * .97; } const f = Math.round(.5 * SR); for (let i = 0; i < f; i++) { const k = i / f; L[L.length - 1 - i] *= k; R[R.length - 1 - i] *= k; } }
export function wav(L, R) { const n = L.length, b = new ArrayBuffer(44 + n * 4), v = new DataView(b), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }; w(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, SR, true); v.setUint32(28, SR * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 4, true); for (let i = 0; i < n; i++) { v.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); v.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); } return b; }
