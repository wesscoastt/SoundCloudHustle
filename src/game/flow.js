// Lays words over a beat: which sixteenth each syllable lands on, and the notes the player taps.
import { stepLen, arrange } from '../audio/song.js';
import { degree, chordAt, STYLES } from '../audio/beat.js';
export function syllables(word) { const w = word.toLowerCase().replace(/[^a-z']/g, '').replace(/'(s|ll|re|ve|d|m|t)$/, '$1'); if (!w) return ['a']; let v = w.replace(/(?:[^laeiouy]es|[^td]ed|[^l]e)$/, (x) => (w.length > 3 ? x[0] : x)).replace(/^y/, ''); const g = v.match(/[aeiouy]{1,2}/g); return g && g.length ? g.slice(0, 5) : ['a']; }
const vow = (g) => ({ ou: 'a', ow: 'a', ai: 'e', ay: 'e', ea: 'i', ee: 'i', oo: 'u', oa: 'o', ie: 'i', oi: 'o' }[g] || g[0]), vow2 = (g) => ({ ou: 'u', ow: 'u', ai: 'i', ay: 'i', i: 'i', oi: 'i', oa: 'u' }[g] || g[g.length - 1]);
// Returns words with times in seconds from the start of the verse.
export function flow(lines, b) {
  const s = stepLen(b), per = STYLES[b.style].half ? 2 : 1, unit = s * per, sw = STYLES[b.style].swing, out = [];
  lines.forEach((line, li) => { const words = line.replace(/[—–]/g, ' ').split(/\s+/).filter(Boolean), syl = words.map(syllables), n = syl.reduce((a, x) => a + x.length, 0), tail = syl[syl.length - 1].length, lead = n - tail, start = lead > 11 ? 0 : lead > 7 ? 0 : 2 - (lead % 2), room = 12 - start; let k = 0; const slots = [];
    // keep to even slots while they fit, and let extra syllables fall between them
    for (let i = 0; i < lead; i++) slots.push(start + (lead <= room / 2 ? Math.floor(i * room / lead / 2) * 2 : i * room / lead)); for (let i = 0; i < tail; i++) slots.push(12 + (tail > 2 ? i : i * (i ? 1 : 0) * 1.5));
    const seq = [0, 0, 2, 0, 4, 2, 0, -1]; const bar = li * per;
    words.forEach((word, wi) => { const o = { word, line: li, syl: [] }; syl[wi].forEach((g, gi) => { const at = slots[k], nx = k + 1 < slots.length ? slots[k + 1] : 15.4, whole = Math.round(at), t = li * 16 * unit + at * unit + (whole % 2 && per === 1 ? sw * s : 0), ch = chordAt(b, bar + (at >= 8 && per === 2 ? 1 : 0)); const last = wi === words.length - 1; const deg = ch + (last ? (li % 2 ? 0 : 2) : seq[(k + li) % 8]); let m = degree(b, deg, 3); while (m > 64) m -= 12; while (m < 48) m += 12; o.syl.push({ t, d: Math.min(last ? unit * 3.2 : .42, (nx - at) * unit * .9), m, v: vow(g), v2: vow2(g), g: gi ? .85 : 1 }); k++; }); o.t = o.syl[0].t; o.end = o.syl[o.syl.length - 1].t + o.syl[o.syl.length - 1].d; out.push(o); }); });
  return out;
}
// Taps for the booth: one per word, never closer than a hand can move, with the rhyme held.
export function booth(words, gap = .2) { const n = []; let last = -9; words.forEach((w, i) => { const end = i === words.length - 1 || words[i + 1].line !== w.line; if (w.t - last < gap && !end) return; if (end && n.length && w.t - n[n.length - 1].t < gap) n.pop(); n.push({ t: w.t, hold: end ? Math.max(.3, w.end - w.t) : 0, w: i }); last = w.t; }); return n; }
// Three lanes for the stage, taken from what the band is really playing.
export function stageChart(b, from, bars, level = 1) { const s = stepLen(b), n = [], lastAt = [-9, -9, -9]; let prev = -9; const min = [.34, .27, .21, .16][level]; for (let bar = 0; bar < bars; bar++) for (let i = 0; i < 16; i++) { const at = ((from + bar) % 2) * 16 + i, L = b.lanes, t = (bar * 16 + i) * s + (i % 2 ? STYLES[b.style].swing * s : 0); let lane = -1; if (L.snare[at] || L.clap[at]) lane = 1; else if (L.kick[at]) lane = 0; else if (b.mel[at] >= 0) lane = 2; else if (level > 1 && L.hat[at] && i % 4 === 2) lane = 2; else if (level > 0 && i % 8 === 0) lane = 0; if (lane < 0 || t - prev < min) continue; let hold = 0; if (level > 0 && lane === 2 && b.mel[at] >= 0 && i === 12 && bar % 2) hold = s * 3; n.push({ t, lane, hold }); lastAt[lane] = t; prev = t + hold * .8; } return n; }
export const verseStart = (b, lines) => { const A = arrange(b, lines); return A.parts[1].from * stepLen(b) * 16; };
