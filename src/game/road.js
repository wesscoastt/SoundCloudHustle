// The second half of a career: the road, the awards, the last show, and what is left after the credits. Rules only, no rendering.
import { aud, clamp, skillUp, sleep, tough, buzz } from './rules.js'; import { STYLES, STYLE_IDS } from '../audio/beat.js'; import { rng } from '../audio/dsp.js'; import { fresh } from './state.js';
const lerp = (a, b, u) => a + (b - a) * u, avg = (L) => L.reduce((a, t) => a + t.score, 0) / (L.length || 1);
export const says = (k) => (k === 'rnb' ? 'alt R&B' : STYLES[k].name.toLowerCase()); const names = (L) => L.map(says).join(' or ');
/* ---------------- the road ---------------- */
export const CITIES = [
  { id: 'salvo', name: 'Port Salvo', far: 'Four hours', sub: 'A container yard on the water', foe: 'tug', taste: ['phonk', 'screwed'], need: .54, pay: [9000, 20000], base: 1500, cap: 5000, level: 2,
    ask: 'Dock workers, night shift. They like it slow and heavy, or fast and dirty.', arrive: ['That is the stage. It is a shipping container with one side missing. The man said the sound is fine as long as the wind is nice.', 'Two songs, then Tugboat Tony comes out. He always comes out. Then you close it.'], key: 'Port Salvo gave you a dock pass with your name spelled right.' },
  { id: 'mesa', name: 'Red Mesa', far: 'Nine hours', sub: 'A drive-in at the edge of the desert', foe: 'june', taste: ['melodic', 'lofi'], need: .57, pay: [9000, 22000], base: 1700, cap: 5600, level: 2,
    ask: 'Couples on tailgates, looking up. Give them guitars and something soft.', arrive: ['They honk instead of clapping. Two honks is good. One long honk means somebody leaned on it.', 'Coyote June has the snack bar and the middle of your set. Be nice about the nachos.'], key: 'Red Mesa put your name on the big sign, under FRESH NACHOS.' },
  { id: 'cinder', name: 'Cinder City', far: 'Six hours', sub: 'The floor of a working steel mill', foe: 'maddie', taste: ['drill', 'boombap'], need: .6, pay: [11000, 26000], base: 1900, cap: 6200, level: 2,
    ask: 'Third shift just let out. They want hard drums and somebody who can really rap.', arrive: ['Do not touch anything orange. That is not a lighting effect.', 'Iron Maddie runs this floor. She has beaten everybody who ever stood on it, and two people who were just visiting.'], key: 'Cinder City let you sign the beam. It is holding up the roof right now.' },
  { id: 'lake', name: 'Lakemont', far: 'Eleven hours', sub: 'A ballroom with snow on the windows', foe: 'velvet', taste: ['rnb', 'boombap'], need: .63, pay: [12000, 28000], base: 2100, cap: 6800, level: 2,
    ask: 'Good coats, good shoes, very good ears. They want warm chords and clean words.', arrive: ['My nose hairs froze between the van and the door. I want that in the documentary.', 'Sister Velvet taught half the choirs in this town. If she closes her eyes while you rap, that is either very good or very bad.'], key: 'Lakemont hung your coat in the hall with the famous coats.' },
  { id: 'crown', name: 'Crown Point', far: 'Fourteen hours', sub: 'A rooftop over the whole city', foe: 'prophet', taste: null, need: .68, pay: [20000, 48000], base: 3600, cap: 11000, level: 3, after: 4,
    ask: 'They have heard everything, twice. Bring three songs in three different styles and do not repeat yourself.', arrive: ['Forty floors up. The label people are in the good chairs. Do not look at the good chairs.', 'Meridian sent their new kid to stand next to you. He is nineteen. I have shoes older than him.'], key: 'Crown Point gave you a key to the city. It does not open anything. You checked.' },
];
export const WAYS = { van: { name: 'Kai\'s van', cost: 2500, energy: 85, say: 'Cheap. Takes most of a full day out of you.' }, bus: { name: 'A real tour bus', cost: 14000, energy: 50, say: 'Beds and a small fridge. You can work in the morning and still go.' } };
export const wayCost = (s, w) => Math.round(WAYS[w].cost * (w === 'bus' && s.deal === 'signed' ? .5 : 1));
export const city = (id) => CITIES.find((c) => c.id === id), keysWon = (s) => CITIES.filter((c) => s.tour[c.id] && s.tour[c.id].won).length, cityOpen = (s, c) => !c.after || keysWon(s) >= c.after || !!(s.tour[c.id] && s.tour[c.id].won), cityNeed = (s, c) => c.need + .03 * tough(s);
// What Kai thinks of three songs in this order, in this town. 0 to 100, with the reasons.
export function judgeSet(c, L) {
  const good = [], notes = []; let n = 0; if (L.length < 3) return { score: 0, good, notes: [`Pick ${3 - L.length} more song${L.length === 2 ? '' : 's'}.`] }; const st = L.map((t) => t.beat.style);
  if (c.taste) { const k = st.filter((x) => c.taste.includes(x)).length; n += [0, 24, 40, 40][k]; k >= 2 ? good.push('This is what they came to hear.') : notes.push(k ? `One more song in ${names(c.taste)} and you have them.` : `They want ${names(c.taste)}. None of these are.`); } else { const k = new Set(st).size; n += [0, 0, 20, 40][k]; k === 3 ? good.push('Three songs, three sounds.') : notes.push('They want three different styles here.'); }
  const top = Math.max(...L.map((t) => t.score)); if (L[2].score === top) { n += 24; good.push('You saved the best for last.'); } else notes.push('Close with the strongest one.');
  if (st[0] !== st[1] && st[1] !== st[2]) n += 18; else { n += 6; notes.push('Two in a row sound alike. Break them up.'); }
  if (L.some((t) => t.tape)) { n += 18; good.push('They know at least one of these.'); } else { n += 4; notes.push('Bring something off a tape, so they can sing along.'); }
  return { score: n, good, notes };
}
export function hitTheRoad(s, w) { s.cash -= wayCost(s, w); s.energy = Math.max(0, s.energy - WAYS[w].energy); s.today.road = 1; }
// hits and duel are 0..1, from the player's hands and answers.
export function playCity(s, c, { hits, duel }, songs) {
  const h = s.tour[c.id] || (s.tour[c.id] = { won: 0, best: 0, n: 0 }), set = judgeSet(c, songs).score / 100, again = h.won ? 0 : Math.min(3, h.n) * .03, ally = s.flags.novaPick === 'ally' && c.id === 'lake' ? .02 : 0;
  const crowd = clamp(hits * .52 + avg(songs) / 100 * .16 + set * .18 + s.skill.stage / 100 * .07 + duel * .1 + again + ally, 0, 1), won = crowd >= cityNeed(s, c), first = won && !h.won;
  const pay = Math.round(lerp(c.pay[0], c.pay[1], crowd) * (s.deal === 'signed' ? .8 : 1) / 50) * 50, fans = Math.round((c.base + Math.min(aud(s.fans) * 3, c.cap * 4) * .06) * Math.pow(crowd, 1.5) * (first ? 1.6 : 1));
  h.n++; h.best = Math.max(h.best, crowd); if (first) h.won = s.day; s.best.cities = s.best.cities || {}; s.best.cities[c.id] = Math.max(s.best.cities[c.id] || 0, crowd); s.cash += pay; s.fans += fans; s.hype = clamp(s.hype + crowd * 22, 0, 100); s.today.show = 1; skillUp(s, 'stage', 5); for (const t of songs) { const n = Math.round(fans * 1.4); t.streams += n; s.streams += n; } buzz(s, crowd * 5);
  return { crowd, won, first, pay, fans, set };
}
/* ---------------- the awards ---------------- */
export const NIGHTS = 5, PLACES = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
// Who is up for it depends on who you turned out to be.
export function field(s) { const ally = s.flags.novaPick === 'ally', signed = s.deal === 'signed'; return [ally ? null : ['nova', 'Nova', 'Row Nine', 15.6], ['prophet', 'Baby Prophet', 'Terms and Conditions', signed ? 13 : 15], ['perla', 'Perla Reign', 'Baggage Fee', ally ? 15.2 : 13.8], ['june', 'Coyote June', 'Nine Hours to Anywhere', 12.6], ['deuce', 'Deuce Cassette', 'Side C', 11], ally ? ['maddie', 'Iron Maddie', 'Third Shift', 11.8] : null].filter(Boolean).map(([id, name, tape, rate]) => ({ id, name, tape, rate, pts: 0 })); }
export const eligible = (s) => s.tapes.map((t, i) => ({ ...t, i })).filter((t) => !t.gold && !t.old);
export function enterSeason(s, i) { s.season = { tape: i, night: 0, pts: 0, field: field(s) }; s.award.seasons++; return s.season; }
export const favour = (s) => Math.min(45, (s.award.lost || 0) * 15);
// One night of the season: the tape does its own work, and everything you did that day was already counted.
export function seasonNight(s, r = Math.random) { const q = s.season; if (!q || q.night >= NIGHTS) return null; q.night++; const t = s.tapes[q.tape]; q.pts += t.score * .108 + (s.deal === 'signed' ? 1.2 : 0) + (s.flags.novaPick === 'ally' ? 1 : 0) + favour(s) / NIGHTS; for (const f of q.field) f.pts += f.rate * (.85 + r() * .3) * (1 + .05 * tough(s)); return board(s); }
export function board(s) { const q = s.season; return [...q.field.map((f) => ({ ...f })), { id: 'you', name: s.name, tape: s.tapes[q.tape].title, pts: q.pts }].sort((a, b) => b.pts - a.pts); }
export const place = (s) => board(s).findIndex((x) => x.id === 'you');
export function ceremony(s, crowd, r = Math.random) { const q = s.season; q.pts += crowd * 20; for (const f of q.field) f.pts += f.rate * (.5 + r() * .22); const b = board(s), won = b[0].id === 'you'; s.energy = Math.max(0, s.energy - 38); s.today.show = 1; skillUp(s, 'stage', 5); const fans = Math.round((won ? 9000 : 2500) + aud(s.fans) * (won ? .5 : .12)); s.fans += fans; s.hype = clamp(s.hype + (won ? 40 : 15), 0, 100); if (won) { s.award.wins++; s.award.lost = 0; if (!s.award.day) s.award.day = s.day; s.flags.gold = true; s.tapes[q.tape].gold = s.day; } else s.award.lost = (s.award.lost || 0) + 1; s.season = null; return { won, board: b, fans, winner: b[0] }; }
/* ---------------- the last show ---------------- */
export const PRICE = 150000;
export const firstSong = (s) => s.songs.filter((t) => !t.old).sort((a, b) => a.id - b.id)[0] || s.songs[0];
export function lastShow(s, crowd) { const c = Math.max(.7, crowd); s.energy = 0; s.today.show = 1; s.hype = 100; const fans = Math.round(12000 + aud(s.fans) * .4); s.fans += fans; s.finished = { day: s.day, times: (s.finished ? s.finished.times : 0) + 1, plus: Math.max(s.plus, s.finished ? s.finished.plus : 0) }; s.flags.finished = true; return { crowd: c, fans }; }
/* ---------------- after the credits ---------------- */
export const week = (s) => Math.floor((s.day - 1) / 7);
const slow = (t) => !STYLES[t.beat.style].half && t.beat.bpm <= 90;
// A different open mic every week. ok: which songs may go in the set.
export function challenge(s) {
  const w = week(s), order = [0, 1, 2, 3, 4, 5, 6], r = rng(9001 + Math.floor(w / 7) * 77); for (let i = 6; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } const st = STYLE_IDS[(w * 5 + 3) % 8], k = order[w % 7], T = .04 * tough(s);
  return { w, ...[
    { id: 'style', name: `${STYLES[st].name} night`, say: `Two songs, both ${says(st)}. The door guy checks.`, songs: 2, ok: (t) => t.beat.style === st, why: `Needs two ${says(st)} songs`, goal: .74 + T, by: 'crowd' },
    { id: 'new', name: 'Nothing old', say: 'One song, put out in the last seven days. No greatest hits.', songs: 1, ok: (t) => !t.old && t.day > s.day - 7, why: 'Needs a song from this week', goal: .72 + T, by: 'crowd' },
    { id: 'slow', name: 'Slow night', say: 'Two slow ones. The bar is saving electricity and so are you.', songs: 2, ok: slow, why: 'Needs two slow songs', goal: .74 + T, by: 'crowd' },
    { id: 'range', name: 'Three hats', say: 'Three songs, three different styles.', songs: 3, ok: () => true, all: (L) => new Set(L.map((t) => t.beat.style)).size === 3, why: 'Needs three different styles', goal: .74 + T, by: 'crowd' },
    { id: 'clean', name: 'No spills', say: 'One song, and you may miss four notes at the most. Somebody is counting. It is Kai.', songs: 1, ok: () => true, goal: 4, by: 'miss' },
    { id: 'deep', name: 'Deep cuts', say: 'Two songs that never made it onto a tape.', songs: 2, ok: (t) => !t.tape && !t.old, why: 'Needs two songs that are not on a tape', goal: .72 + T, by: 'crowd' },
    { id: 'guest', name: 'Somebody at the door', say: 'No songs tonight. An old friend is in town and feels like arguing.', songs: 0, foe: ['tug', 'perla', 'june', 'deuce', 'maddie', 'static', 'velvet', 'nova', 'prophet'][w % 9], goal: .72 + T, by: 'duel' },
  ][k] };
}
export const doneThisWeek = (s) => !!(s.week && s.week.w === week(s) && s.week.done);
export function playWeekly(s, c, r) { const v = r[c.by], won = c.by === 'miss' ? v <= c.goal : v >= c.goal, was = doneThisWeek(s), same = s.week && s.week.w === c.w; s.week = { w: c.w, best: same ? (c.by === 'miss' ? Math.min(s.week.best, v) : Math.max(s.week.best, v)) : v, done: was || won }; s.energy = Math.max(0, s.energy - 28); s.today.show = 1; let cash = 0, fans = 0; if (won) { cash = was ? 500 : 6000; fans = Math.round((was ? .1 : 1) * (1500 + aud(s.fans) * .12)); if (!was) s.legacy.stamps++; } s.cash += cash; s.fans += fans; return { won, stamp: won && !was, cash, fans }; }
const has80 = (s) => new Set(s.songs.filter((t) => t.score >= 80).map((t) => t.beat.style)).size;
export const LEGACY = [
  { id: 'cities', name: 'Loved in every town', say: 'Reach a crowd of 85 in all five cities.', goal: 5, at: (s) => Object.values(s.best.cities || {}).filter((v) => v >= .85).length, from: 'kai', msg: 'Five towns, and every one of them called to ask when we are coming back. I told them ask the van.' },
  { id: 'styles', name: 'Every kind of loud', say: 'Have a song at 80 or better in all eight styles.', goal: 8, at: has80, from: 'lo', msg: 'Eight styles. Eight good ones. I had to get a bigger shelf and I had to dust the old one.' },
  { id: 'tape', name: 'No skips', say: 'Drop a tape that averages 90.', goal: 90, at: (s) => Math.max(0, ...s.tapes.map((t) => t.score)), from: 'nova', msg: 'I tried to skip one. I wanted to. I got as far as the button.' },
  { id: 'gold', name: 'Three on the shelf', say: 'Win three Golden Cassettes.', goal: 3, at: (s) => s.award.wins, from: 'rose', msg: 'I am using one as a bookend and one as a doorstop. The third one is just nice to look at.' },
  { id: 'stamps', name: 'Regular', say: 'Fill the punch card: eight weekly open mics.', goal: 8, at: (s) => s.legacy.stamps, from: 'static', msg: 'Card is full. You get a free soda. I drank it for you, but it was free.' },
  { id: 'streak', name: 'Hands of a drummer', say: 'Hit 60 in a row on stage.', goal: 60, at: (s) => s.best.combo || 0, from: 'kai', msg: 'Sixty in a row. I programmed those drums and I can not do sixty in a row.' },
  { id: 'songs', name: 'The shoebox is full', say: 'Put out 50 songs.', goal: 50, at: (s) => s.songs.length + (s.legacy.shelf || 0), from: 'deuce', msg: 'Fifty songs. Back in my day that was a trunk and a half. I am proud of you. Do not tell the corner.' },
  { id: 'room', name: 'The finished room', say: 'The loft, the best gear, and everything in the shop.', goal: 18, at: (s) => Object.values(s.gear).reduce((a, b) => a + b, 0) + Math.min(5, s.decor.length) + (s.home ? 1 : 0), from: 'rose', msg: 'It is a beautiful room. It is too many cables. Come home on Sunday.' },
  { id: 'million', name: 'A million people', say: 'Reach one million fans.', goal: 1e6, at: (s) => s.fans, from: 'vale', msg: 'A million. I have a drawer of plaques for this. I am sending you the heavy one.' },
  { id: 'plus', name: 'Again, on purpose', say: 'Finish New Game+.', goal: 1, at: (s) => (s.finished && s.finished.plus > 0 ? 1 : 0), from: 'nova', msg: 'You did the whole thing twice. Voluntarily. Now I know you are one of us.' },
];
export const legacyLeft = (s) => LEGACY.filter((g) => !s.legacy.done[g.id]), legacyDone = (s) => LEGACY.length - legacyLeft(s).length;
// Goals reached since the last look. Only counts once the story is over, on any run after the first ending.
export function settleLegacy(s) { if (!s.finished) return []; const out = legacyLeft(s).filter((g) => g.at(s) >= g.goal); for (const g of out) { s.legacy.done[g.id] = s.day; s.cash += 10000; } return out; }
export function night(s, r = Math.random) { const o = sleep(s, r); o.season = seasonNight(s, r); return o; }
// Start again from the closet, harder, with your face, your things and your ten best songs.
export function newGamePlus(s) {
  const f = fresh(), keep = [...s.songs].sort((a, b) => b.score - a.score).slice(0, 10).sort((a, b) => a.id - b.id).map((t) => ({ ...t, old: true, tape: 0, boost: 0, viral: 0, day: 1, last: 0 }));
  Object.assign(f, { name: s.name, look: s.look, made: true, decor: [...s.decor], settings: s.settings, best: s.best, finished: s.finished, plus: s.plus + 1, songs: keep, nextId: Math.max(s.nextId, ...keep.map((t) => t.id + 1), 1), legacy: { ...s.legacy, shelf: (s.legacy.shelf || 0) + s.songs.length - keep.length }, award: { wins: s.award.wins, seasons: s.award.seasons, day: s.award.day, lost: 0 }, past: [...s.past, { name: s.name, day: s.day, fans: s.fans, songs: s.songs.length, tapes: s.tapes.length, deal: s.deal }].slice(-12) }); f.flags.again = true; return f;
}
