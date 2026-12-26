// A beat is data: a style, a tempo, a two-bar drum pattern, a chord loop and a melody.
import { rng } from './dsp.js';
export const LANES = ['kick', 'bass', 'snare', 'clap', 'hat', 'open', 'perc'];
export const LANE_NAMES = { kick: 'Kick', bass: '808', snare: 'Snare', clap: 'Clap', hat: 'Hat', open: 'Open', perc: 'Perc' };
export const KEYS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const S = { minor: [0, 2, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11], phryg: [0, 1, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10], major: [0, 2, 4, 5, 7, 9, 11] };
const P = (s) => [...s.replace(/[ |]/g, '')].map((c) => (c === '.' ? 0 : c === 'x' ? 1 : 2));
/* x = hit, o = hit with a roll (hats) or a slide (808) or an accent */
export const STYLES = {
  trap: { name: 'Trap', blurb: 'Fast hats, deep 808, dark keys', bpm: [132, 150], half: true, swing: 0, scale: 'harm', inst: ['bell', 'piano', 'flute', 'choir'], comp: 'pad', compMode: 'hold', kit: { kick: 'kick', snare: 'snare', clap: 'clap', hat: 'hat', open: 'open', perc: 'rim' }, bass: 'sub',
    kick: ['x.....x...x.....|x..x......x.....', 'x......x..x.....|x.....x.....x...', 'x..x......x..x..|x......x..x.....'], snare: ['........x.......|........x.......'], clap: ['........x.......|........x......x'], hat: ['x.x.x.x.x.x.x.o.|x.x.x.o.x.x.xxxx', 'x.x.x.xxx.x.o.x.|x.o.x.x.x.x.x.o.'], open: ['................|..............x.'], perc: ['......x.........|...x............'], bassp: ['x.....x...x.....|x..o......o.....', 'x......x..o.....|x.....x.....o...'] },
  boombap: { name: 'Boom bap', blurb: 'Dusty drums, chopped keys, head-nod swing', bpm: [84, 94], swing: .2, scale: 'dorian', inst: ['piano', 'keys', 'brass', 'flute'], comp: 'keys', compMode: 'stab', kit: { kick: 'dusty', snare: 'crack', clap: 'snap', hat: 'hat', open: 'open', perc: 'scratch' }, bass: 'upright',
    kick: ['x.....x...x.....|x..x...x..x.....', 'x..x......xx....|x.....x...x..x..'], snare: ['....x.......x...|....x.......x..x', '....x.......x...|....x..x....x...'], clap: ['................|................'], hat: ['x.x.x.x.x.x.x.x.|x.x.x.x.x.x.x.x.'], open: ['................|..............x.'], perc: ['................|............x...'], bassp: ['x.....x...x.....|x..x...x..o.....', 'x..x......xx....|x.....x...o.....'] },
  lofi: { name: 'Lo-fi', blurb: 'Warm tape, soft keys, late-night drums', bpm: [70, 82], swing: .26, scale: 'dorian', inst: ['keys', 'pluck', 'piano', 'flute'], comp: 'keys', compMode: 'roll', lofi: true, kit: { kick: 'dusty', snare: 'snap', clap: 'rim', hat: 'shaker', open: 'tick', perc: 'rim' }, bass: 'upright',
    kick: ['x.......x.x.....|x..x....x.......', 'x.........x..x..|x.......x.x.....'], snare: ['....x.......x...|....x.......x...'], clap: ['................|..........x.....'], hat: ['x.x.x.x.x.x.x.x.|x.x.xxx.x.x.x.x.'], open: ['......x.........|......x.......x.'], perc: ['...x............|...........x....'], bassp: ['x.......x.......|x.......x..o....', 'x.........x.....|x.......x.o.....'] },
  melodic: { name: 'Melodic', blurb: 'Guitar loops and big feelings', bpm: [136, 152], half: true, swing: 0, scale: 'minor', inst: ['pluck', 'bell', 'keys', 'flute'], comp: 'strings', compMode: 'hold', kit: { kick: 'kick', snare: 'snare', clap: 'snap', hat: 'tick', open: 'open', perc: 'shaker' }, bass: 'sub',
    kick: ['x.........x.....|x.....x...x.....', 'x......x..x.....|x.........x..x..'], snare: ['........x.......|........x.......'], clap: ['........x.......|........x.......'], hat: ['x...x...x.x.x...|x...x.o.x...x.x.', 'x.x.x.x.x.x.x.x.|x.x.o.x.x.x.x.x.'], open: ['................|............x...'], perc: ['..x...x...x...x.|..x...x...x...x.'], bassp: ['x.........x.....|x.....o...x.....', 'x......x..x.....|x.........o.....'] },
  drill: { name: 'Drill', blurb: 'Sliding 808s and off-beat snares', bpm: [140, 146], half: true, swing: 0, scale: 'phryg', inst: ['strings', 'piano', 'choir', 'bell'], comp: 'strings', compMode: 'pulse', kit: { kick: 'kick', snare: 'crack', clap: 'clap', hat: 'tick', open: 'open', perc: 'rim' }, bass: 'sub',
    kick: ['x..x......x.....|x.....x....x....', 'x.....x...x..x..|x..x......x.....'], snare: ['........x.......|............x...'], clap: ['................|............x...'], hat: ['x..x..x.x..x..x.|x..x..x.x..o..x.', 'x..x..o.x..x..x.|x..x..x.o..x..x.'], open: ['................|.......x........'], perc: ['......x.........|......x.......x.'], bassp: ['x..o......x..o..|x.....o....o....', 'x.....o...x..o..|x..x......o.....'] },
  screwed: { name: 'Screwed', blurb: 'Slowed down, chopped up, swangin', bpm: [78, 88], swing: .12, scale: 'minor', inst: ['keys', 'choir', 'brass', 'piano'], comp: 'pad', compMode: 'hold', screw: .81, kit: { kick: 'kick', snare: 'snare', clap: 'clap', hat: 'hat', open: 'open', perc: 'scratch' }, bass: 'sub',
    kick: ['x.....x...x.....|x.....x.x.x.....', 'x..x......x.....|x.....x...x.x...'], snare: ['....x.......x...|....x.......x...'], clap: ['....x.......x...|....x.......x.x.'], hat: ['x.x.x.x.x.x.x.x.|x.x.x.x.x.xxx.x.'], open: ['..............x.|................'], perc: ['................|..........x.x...'], bassp: ['x.....x...o.....|x.....x...x.o...', 'x.........x..x..|x.....o...x.....'] },
  phonk: { name: 'Phonk', blurb: 'Cowbells, tape hiss, drift music', bpm: [126, 138], swing: .06, scale: 'phryg', inst: ['cowbell', 'choir', 'bell', 'lead'], comp: 'choir', compMode: 'hold', lofi: true, kit: { kick: 'kick', snare: 'crack', clap: 'clap', hat: 'hat', open: 'open', perc: 'rim' }, bass: 'sub',
    kick: ['x...x...x...x...|x...x...x..xx...', 'x..x..x.x..x..x.|x..x..x.x..x..x.'], snare: ['....x.......x...|....x.......x...'], clap: ['....x.......x...|....x.......x...'], hat: ['..x...x...x...x.|..x...x...x...xx', 'x.x.x.x.x.x.x.x.|x.x.x.x.x.x.o.x.'], open: ['..x...x...x...x.|................'], perc: ['...x......x.....|...x......x..x..'], bassp: ['x...x...x...x...|x...o...x..ox...', 'x..x..x.x..x..x.|o..x..x.x..x..o.'] },
  rnb: { name: 'Alt R&B', blurb: 'Slow pulse, warm chords, space', bpm: [64, 76], swing: .1, scale: 'dorian', inst: ['keys', 'lead', 'pluck', 'choir'], comp: 'keys', compMode: 'roll', kit: { kick: 'kick', snare: 'snap', clap: 'clap', hat: 'tick', open: 'open', perc: 'shaker' }, bass: 'sub',
    kick: ['x.....x.........|x..x......x.....', 'x.........x.....|x.....x...x.....'], snare: ['....x.......x...|....x.......x...'], clap: ['............x...|............x...'], hat: ['x.x.x.xxx.x.x.x.|x.x.o.x.x.x.x.x.'], open: ['..........x.....|................'], perc: ['x.x.x.x.x.x.x.x.|x.x.x.x.x.x.x.x.'], bassp: ['x.....x.........|x..x......o.....', 'x.........x.....|x.....o...x.....'] },
};
export const INSTR_OK = (i) => ['keys', 'piano', 'bell', 'pluck', 'flute', 'strings', 'choir', 'pad', 'brass', 'lead', 'cowbell'].includes(i);
export const STYLE_IDS = Object.keys(STYLES);
// Chord loops, as scale degrees, one chord to a bar.
export const MOODS = [
  { id: 'dark', name: 'Dark', prog: [0, 0, 5, 4] }, { id: 'climb', name: 'Climbing', prog: [5, 6, 0, 0] },
  { id: 'sad', name: 'Heavy heart', prog: [0, 5, 2, 6] }, { id: 'night', name: 'Late night', prog: [3, 4, 0, 5] },
];
export const scaleOf = (b) => S[STYLES[b.style].scale];
// Scale degree (0 and up) to a MIDI note.
export function degree(b, d, oct) { const s = scaleOf(b), n = s.length; return 12 * (oct + 1 + Math.floor(d / n)) + b.key + s[((d % n) + n) % n]; }
export const ROWS = 8; // melody rows, low to high, always in key
export const chordAt = (b, bar) => MOODS[b.mood].prog[bar % 4];

export function makeBeat(style, seed) {
  const r = rng(seed), st = STYLES[style], pick = (a) => a[Math.floor(r() * a.length)];
  const b = { style, seed, bpm: Math.round(st.bpm[0] + r() * (st.bpm[1] - st.bpm[0])), key: Math.floor(r() * 12), mood: Math.floor(r() * 4), inst: pick(st.inst.slice(0, 3)), lanes: {}, mel: [] };
  for (const l of LANES) b.lanes[l] = P(pick(st[l === 'bass' ? 'bassp' : l]));
  b.mel = makeMelody(b, r); b.base = print(b); return b;
}
export function emptyBeat(style) { const st = STYLES[style], b = { style, seed: 1, bpm: Math.round((st.bpm[0] + st.bpm[1]) / 2), key: 9, mood: 0, inst: st.inst[0], lanes: {}, mel: Array(32).fill(-1) }; for (const l of LANES) b.lanes[l] = Array(32).fill(0); return b; }
// A two-bar phrase: a rhythm cell stated, answered, and landed on a chord tone.
export function makeMelody(b, r = rng(b.seed + 5)) {
  const st = STYLES[b.style], CELLS = st.half ? ['x...x...x..x....', 'x..x..x.....x...', '..x...x.x...x...', 'x.....x.x.....x.'] : ['x...x.x...x.....', 'x..x..x...x.....', '..x.x...x...x...', 'x.....x...x.x...'];
  const c1 = CELLS[Math.floor(r() * 4)], c2 = r() < .6 ? c1 : CELLS[Math.floor(r() * 4)], out = Array(32).fill(-1), tones = [0, 2, 4, 7]; let cur = tones[1 + Math.floor(r() * 3)];
  for (let i = 0; i < 32; i++) { const on = (i < 16 ? c1[i] : c2[i - 16]) === 'x'; if (!on) continue; if (i >= 16 && c1 === c2 && r() < .55 && out[i - 16] >= 0) cur = out[i - 16]; else { const s = r(); cur += s < .3 ? -1 : s < .6 ? 1 : s < .75 ? -2 : s < .9 ? 2 : 0; } if (i % 8 === 0) cur = tones.reduce((a, t) => (Math.abs(t - cur) < Math.abs(a - cur) ? t : a), 0); cur = Math.max(0, Math.min(ROWS - 1, cur)); out[i] = cur; }
  let last = 31; while (last > 0 && out[last] < 0) last--; if (last > 0) out[last] = r() < .6 ? 0 : 4; return out;
}

// A dice roll is only a starting point: the ear wants to hear what you did to it.
const print = (b) => LANES.map((l) => b.lanes[l].join('')).join('') + b.mel.map((v) => (v < 0 ? '.' : v)).join('');
export function touches(b) { if (!b.base) return 99; const a = print(b); let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b.base[i]) n++; return n; }
const count = (a) => a.reduce((n, v) => n + (v ? 1 : 0), 0);
export function likeness(a, b) { let same = 0, all = 0; for (const l of LANES) for (let i = 0; i < 32; i++) { const x = !!a.lanes[l][i], y = !!b.lanes[l][i]; if (x || y) { all++; if (x && y) same++; } } for (let i = 0; i < 32; i++) if (a.mel[i] >= 0 || b.mel[i] >= 0) { all++; if (a.mel[i] === b.mel[i]) same++; } return all ? same / all : 0; }
// What a good ear would say about a beat. Every point comes from something you can hear and change.
export function judge(b, old = []) {
  const L = b.lanes, st = STYLES[b.style], notes = [], good = []; let s = 0; const add = (n, ok, yes, no) => { s += Math.max(0, Math.min(1, ok)) * n; if (ok > .75 && yes) good.push(yes); if (ok < .5 && no) notes.push(no); };
  const back = st.half ? [8, 24] : [4, 12, 20, 28], hit = (i) => L.snare[i] || L.clap[i];
  const drill = b.style === 'drill', backOK = drill ? (hit(8) ? .5 : 0) + (hit(28) || hit(24) ? .5 : 0) : back.filter(hit).length / back.length;
  add(16, backOK, 'The snare lands right in the pocket.', `Nothing holds the backbeat. Put a snare or clap on step ${st.half ? 9 : '5 and 13'}.`);
  add(12, (L.kick[0] ? .6 : 0) + (L.kick[16] || L.kick[18] || L.kick[19] ? .4 : 0), null, 'Start the loop with a kick on step 1.');
  const kn = count(L.kick), off = L.kick.filter((v, i) => v && i % 4).length; add(10, kn < 3 ? kn / 6 : kn > 14 ? .3 : .6 + Math.min(.4, off * .14), 'The kick has bounce.', kn > 14 ? 'Too many kicks. Leave some room.' : 'The kick pattern needs more movement.');
  const hn = count(L.hat) + count(L.open); add(12, hn < 6 ? hn / 14 : hn > 30 ? .55 : 1, 'The hats keep it rolling.', 'The top end is empty. Add hi-hats.');
  const bn = count(L.bass), lock = L.bass.filter((v, i) => v && L.kick[i]).length / Math.max(1, bn); add(14, bn < 2 ? bn * .2 : bn > 16 ? .4 : .45 + lock * .55, 'The 808 locks with the kick.', bn < 2 ? 'No low end. Add some 808.' : 'The 808 fights the kick. Line some of them up.');
  const mn = b.mel.filter((v) => v >= 0).length; add(13, mn < 3 ? mn * .12 : mn > 22 ? .35 : mn > 16 ? .7 : 1, 'The melody has room to breathe.', mn < 3 ? 'It needs a melody somebody can hum.' : 'The melody never takes a breath. Pull some notes out.');
  const ns = b.mel.filter((v) => v >= 0), jumps = ns.slice(1).filter((v, i) => Math.abs(v - ns[i]) > 4).length, end = ns[ns.length - 1]; add(8, ns.length < 3 ? 0 : (jumps < 3 ? .5 : .15) + ([0, 2, 4, 7].includes(end) ? .5 : .1), 'The melody comes home at the end.', ns.length >= 3 ? 'The melody ends in the air. Finish on the bottom row or the fifth.' : null);
  const rolls = L.hat.filter((v) => v === 2).length + L.bass.filter((v) => v === 2).length; add(6, Math.min(1, rolls / 2) || (st.swing > .1 ? .8 : 0), rolls ? 'Nice detail in the rolls and slides.' : null, 'Try a hat roll or an 808 slide. Tap a lit pad again.');
  const tw = [0, 1].map((h) => LANES.map((l) => L[l].slice(h * 16, h * 16 + 16).join('')).join('|')); add(9, tw[0] === tw[1] ? 0 : 1, null, 'Bar two is a copy of bar one. Change something.');
  const hand = Math.min(1, touches(b) / 8); s = s * (.7 + .3 * hand); if (hand < .5) notes.unshift('Straight off the dice. Move some hits around and make it yours.'); else if (hand === 1 && s > 70) good.push('That one has your fingerprints on it.');
  const like = old.length ? Math.max(...old.map((o) => likeness(b, o))) : 0; if (like > .8) { s *= 1 - (like - .8) * 2.2; notes.unshift('You already made this beat. Flip it.'); }
  return { score: Math.round(Math.max(4, Math.min(100, s))), notes: notes.slice(0, 3), good: good.slice(0, 3), like };
}
