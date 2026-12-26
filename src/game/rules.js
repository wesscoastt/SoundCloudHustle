// The numbers behind a career. No rendering, no sound: the tests play whole careers through this file.
import { STYLE_IDS } from '../audio/beat.js';
export const COST = { beat: 12, write: 12, take: 14, retake: 6, release: 4, battle: 18, shift: 34, clip: 8, flyers: 14 };
export const GEAR = {
  mic: { name: 'Microphone', adds: 'Better takes', at: 'home', levels: [['Gaming headset', 0], ['Studio condenser', 260], ['Tube microphone', 1400], ['The one from the magazine', 7500]] },
  pads: { name: 'Sampler', adds: 'Better beats', at: 'home', levels: [['Laptop keyboard', 0], ['Second-hand sampler', 220], ['Full-size sampler', 1200], ['Vintage sampler', 6000]] },
  room: { name: 'Room sound', adds: 'Better takes and beats', at: 'home', levels: [['Bare walls', 0], ['Foam panels', 180], ['Real treatment', 1100], ['Designed room', 5200]] },
  speakers: { name: 'Monitors', adds: 'Better beats', at: 'home', levels: [['Laptop speakers', 0], ['Bookshelf pair', 200], ['Studio monitors', 1300], ['Wall of sound', 6400]] },
};
export const DECOR = { neon: ['Neon sign', 140, 'It says your name. It hums a little.'], slab: ['Model slab', 90, 'Candy red, swangas and all.'], plants: ['More plants', 60, 'Auntie approves.'], arcade: ['Arcade cabinet', 900, 'For when the snare will not sit.'], wall: ['Record wall', 420, 'Twelve sleeves, zero filler.'] };
export const VENUES = [
  { id: 'basement', name: 'The Basement', sub: 'Open mic, sticky floor', need: 0, songs: 1, pay: [60, 180], fans: .1, base: 14, level: 0, cap: 60, energy: 28 },
  { id: 'warehouse', name: 'Warehouse 9', sub: 'One night only, every weekend', need: 1500, songs: 2, pay: [450, 1300], fans: .07, base: 90, level: 1, cap: 600, energy: 34 },
  { id: 'theatre', name: 'The Majestic', sub: 'Red seats, big ghosts', need: 12000, songs: 2, pay: [3200, 8500], fans: .055, base: 500, level: 2, cap: 2400, energy: 38 },
  { id: 'arena', name: 'Gulf Arena', sub: 'Eighteen thousand people', need: 60000, songs: 3, pay: [22000, 60000], fans: .05, base: 2600, level: 3, cap: 18000, energy: 45 },
];
export const HOMES = [{ name: 'Auntie\'s back room', rent: 70 }, { name: 'Skyline loft', rent: 900, need: 3000, cost: 4500 }];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), pick = (r, a) => a[Math.floor(r() * a.length)];
export const skillUp = (s, k, n) => { s.skill[k] = clamp(s.skill[k] + n * (1 - s.skill[k] / 125), 0, 100); };
export const beatScore = (s, ear) => Math.round(clamp(ear * .74 + s.skill.beat * .12 + s.gear.pads * 3 + s.gear.speakers * 2 + s.gear.room * 1.2, 5, 100));
export const barsScore = (s, points, max) => Math.round(clamp(24 + (points / max) * 62 + s.skill.write * .15, 5, 100));
export const takeScore = (s, timing) => Math.round(clamp(timing * 72 + s.skill.flow * .12 + s.gear.mic * 4 + s.gear.room * 2, 5, 100));
export const songScore = (p) => Math.round(clamp(p.beat * .36 + p.bars * .3 + p.take * .34 + (Math.min(p.beat, p.bars, p.take) > 74 ? 5 : 0), 1, 100));
export const verdict = (n) => (n >= 90 ? 'Classic' : n >= 80 ? 'Certified' : n >= 68 ? 'Heat' : n >= 54 ? 'Solid' : n >= 40 ? 'Rough' : 'Demo');
export function release(s, title, cover) { const d = s.draft, parts = { beat: d.beat.score, bars: d.verse.score, take: d.take.score }, score = songScore(parts); const { score: _x, ...beat } = d.beat; const t = { id: s.nextId++, title, beat, verse: d.verse, parts, score, cover, day: s.day, streams: 0, boost: 0, viral: 0, voice: d.take.voice, vo: d.take.vo || 0, feat: d.take.feat || '', tape: 0, last: 0 }; s.songs.push(t); s.draft = { beat: null, verse: null, take: null }; const first = Math.round((18 + aud(s.fans) * .9) * Math.pow(score / 68, 1.7) * (s.trend.style === beat.style ? 1.35 : 1)); t.streams = first; t.last = first; s.streams += first; const nf = Math.max(1, Math.round(first * fanRate(score))); s.fans += nf; s.hype = clamp(s.hype + score / 9, 0, 100); buzz(s, score / 28); return { song: t, first, fans: nf }; }
// Listeners grow slower than followers: a bigger name still has to earn each night.
// Each New Game+ makes rooms harder to win. tough: how many times over, up to three. buzz: points on the awards chart, while a season is on.
export const tough = (s) => Math.min(3, s.plus || 0), buzz = (s, n) => { if (s.season && s.season.night < 5) s.season.pts += n; }, battleNeed = (s) => .62 + .04 * tough(s);
export const aud = (f, k = .8) => 1.25 * Math.pow(f, k);
const fanRate = (q) => .05 * Math.pow(q / 70, 1.6);
export const royalty = (s) => (s.deal === 'signed' ? .0035 : .0115);
export function sleep(s, r = Math.random) {
  const out = { streams: 0, fans: 0, money: 0, events: [], top: null }, reach = 24 + aud(s.fans) * .62 * (1 + s.hype / 160) * (s.deal === 'signed' ? 1.45 : 1);
  for (const t of s.songs) { const age = s.day - t.day, q = Math.pow(t.score / 68, 1.9), freshK = t.old ? .045 : Math.max(.045, Math.exp(-age / 4.6)); if (!t.viral && !t.old && age < 6 && r() < .012 + Math.max(0, t.score - 62) / 520) { t.viral = 3; out.events.push({ k: 'viral', song: t }); } const n = Math.floor(reach * q * freshK * (t.boost > 0 ? 1.9 : 1) * (t.viral > 0 ? 3.1 : 1) * (s.trend.style === t.beat.style && age < 8 ? 1.35 : 1) * (.85 + r() * .3)); t.streams += n; t.last = n; out.streams += n; out.fans += n * fanRate(t.score) * (t.viral ? 1.25 : 1); t.boost = Math.max(0, t.boost - 1); t.viral = Math.max(0, t.viral - 1); if (!out.top || n > out.top.last) out.top = t; }
  out.fans = Math.floor(out.fans * 1); out.money = Math.round(out.streams * royalty(s) * 100) / 100; s.day++; s.energy = 100; s.today = {}; s.streams += out.streams; s.fans += out.fans; s.cash += out.money; s.hype *= .86; s.nova = Math.round(s.nova * 1.035 + 25);
  if (s.day >= s.rent) { const due = HOMES[s.home].rent; s.rent = s.day + 7; if (s.cash >= due) { s.cash -= due; out.events.push({ k: 'rent', due }); } else { s.energy = 70; s.flags.owes = (s.flags.owes || 0) + 1; out.events.push({ k: 'short', due }); } }
  if (s.day >= s.trend.until) { s.trend = { style: pick(r, STYLE_IDS.filter((x) => x !== s.trend.style)), until: s.day + 4 + Math.floor(r() * 4) }; out.events.push({ k: 'trend', style: s.trend.style }); }
  s.cash = Math.round(s.cash * 100) / 100; s.log.push([s.day, s.fans]); if (s.log.length > 90) s.log.shift(); return out;
}
// How a set went: hits 0..1 from the player's hands, plus the songs themselves.
export function playShow(s, v, hits, songs) { const q = songs.reduce((a, t) => a + t.score, 0) / songs.length, crowd = clamp(hits * .72 + q / 100 * .2 + s.skill.stage / 100 * .12 - .03 * tough(s), 0, 1), pay = Math.round((v.pay[0] + (v.pay[1] - v.pay[0]) * crowd) / 5) * 5, fans = Math.round((v.base + Math.min(aud(s.fans) * 3, v.cap * 4) * v.fans) * Math.pow(crowd, 1.5) * 1.25); s.cash += pay; s.fans += fans; s.hype = clamp(s.hype + crowd * 20, 0, 100); s.energy = Math.max(0, s.energy - v.energy); s.today.show = 1; skillUp(s, 'stage', 5); const h = s.venues[v.id] || { n: 0, best: 0 }; h.n++; h.best = Math.max(h.best, crowd); s.venues[v.id] = h; for (const t of songs) { const n = Math.round(fans * 1.4); t.streams += n; s.streams += n; } buzz(s, crowd * 6); return { crowd, pay, fans }; }
export function playBattle(s, id, r, power) { const won = power >= battleNeed(s); s.energy = Math.max(0, s.energy - COST.battle); s.today.battle = 1; skillUp(s, 'stage', 3); skillUp(s, 'write', 2); let fans = 0, cash = 0; if (won) { const first = !s.beaten[id]; fans = Math.round(r.fans * (first ? 1 : .15) * (.6 + power * .6)); cash = first ? r.cash : Math.round(r.cash * .15); s.beaten[id] = (s.beaten[id] || 0) + 1; s.hype = clamp(s.hype + 16, 0, 100); buzz(s, 3); } s.fans += fans; s.cash += cash; return { won, fans, cash }; }
export function dropTape(s, title, ids) { const songs = ids.map((i) => s.songs.find((t) => t.id === i)), avg = songs.reduce((a, t) => a + t.score, 0) / songs.length, styles = new Set(songs.map((t) => t.beat.style)).size; const n = Math.round((120 + aud(s.fans) * 2.6) * Math.pow(avg / 68, 2) * (1 + styles * .05)), fans = Math.round(n * fanRate(avg) * 1.3); for (const t of songs) { t.tape = s.tapes.length + 1; t.boost = 4; t.day = Math.max(t.day, s.day - 2); t.streams += Math.round(n / songs.length); } s.streams += n; s.fans += fans; s.hype = clamp(s.hype + 35, 0, 100); s.tapes.push({ title, songs: ids, day: s.day, score: Math.round(avg) }); return { n, fans, avg: Math.round(avg), styles }; }
export function promote(s, kind, r = Math.random) { const t = s.songs[s.songs.length - 1]; buzz(s, .8); if (kind === 'clip') { s.energy -= COST.clip; const hit = r() < .22 + (t.score - 50) / 150 + (s.trend.style === t.beat.style ? .2 : 0), f = hit ? Math.round(10 + aud(s.fans) * .035) : Math.round(2 + s.fans * .004); s.fans += f; if (hit) t.boost = Math.max(t.boost, 2); s.today.clip = 1; return { hit, fans: f }; } if (kind === 'flyers') { s.energy -= COST.flyers; const f = Math.round(9 + Math.sqrt(s.fans) * .9); s.fans += f; s.today.flyers = 1; return { hit: true, fans: f }; } const c = playlistCost(s); s.cash -= c; t.boost = Math.max(t.boost, 4); s.today.playlist = 1; return { hit: true, fans: 0, cost: c }; }
export const playlistCost = (s) => Math.round(clamp(45 + s.fans * .035, 45, 6000) / 5) * 5;
export const shiftPay = (s, good = .6) => Math.round(60 + good * 70);
export const TIERS = [[0, 'Unknown'], [100, 'Known on the block'], [1000, 'Local name'], [5000, 'City favourite'], [20000, 'Regional star'], [60000, 'Headliner'], [200000, 'Icon']];
export const tier = (f) => TIERS.filter(([n]) => f >= n).pop()[1];
