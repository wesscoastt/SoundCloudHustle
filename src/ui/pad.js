// The controller, and knowing whether hands are on a keyboard, a screen or a pad.
import { G } from '../core.js'; import * as A from '../audio/player.js'; import { $, io, paint, view, isOpen, overlay, keepFocus, nudge, press, ready, escape, toast, settle } from './ui.js';
const coarse = matchMedia('(any-pointer: coarse)').matches, el = document.documentElement; let nav = false;
export function setInput(m) { if (m !== 'key') nav = m === 'pad'; if (io.mode === m) return; io.mode = m; G.touch = m === 'touch'; el.classList.toggle('touch', G.touch); el.classList.toggle('pad', m === 'pad'); paint(); }
export const arrows = () => { nav = true; };
/* ---- the clock that stops when the game is held ---- */
let held = 0, lost = 0, sheet = null; export const clock = () => (held || performance.now()) - lost, isHeld = () => !!held;
// Holds a show where it is: the sound, the notes and the clock all stop together.
export function hold(why) {
  if (held || !G.play || G.play.live) return; held = performance.now(); A.freeze(true); for (const l of [0, 1, 2]) G.play.release(l); sheet = document.createElement('section'); sheet.className = 'panel card'; sheet.id = 'held'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'On hold');
  sheet.innerHTML = `<header><h2>${why ? 'Your controller dropped out' : 'Hold the music'}</h2></header><div class="scroll"><p>${why ? 'Everything stopped where it was. Turn the controller back on, or carry on with whatever is in reach.' : 'Everybody is waiting right where you left them.'}</p><div class="btns"><button class="btn">Count me in</button></div></div>`; document.body.append(sheet); overlay(sheet);
  $('.btn', sheet).onclick = go; if (!$('.btn', sheet).matches(':focus')) keepFocus();
}
export function go() { if (!held || !sheet) return; const s = sheet; sheet = null; let n = 3; s.remove(); overlay(null); const c = document.createElement('div'); c.className = 'rbig'; c.id = 'count'; document.body.append(c); const tick = () => { if (n) { c.textContent = n--; return setTimeout(tick, 480); } c.remove(); lost += performance.now() - held; held = 0; A.freeze(false); }; tick(); }
/* ---- reading it ---- */
let cur = null, was = [], block = true, chord = false, run = null, had = false, live = false;
const list = () => { try { return [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter((p) => p && p.connected !== false && p.buttons.length > 3); } catch { return []; } }, down = (b) => !!b && (b.pressed || b.value > .5), busy = (p) => p.buttons.some(down) || p.axes.slice(0, 4).some((v) => Math.abs(v) > .55), quiet = { x: 0, z: 0, rx: 0, ry: 0 };
// Another window, or the site's own guide, has the player's attention.
const away = () => { had = had || document.hasFocus(); return document.hidden || (had && !document.hasFocus()); };
const thumb = (x = 0, y = 0) => { const l = Math.hypot(x, y); if (l < .22) return [0, 0]; const k = Math.min(1, (l - .22) / .72) / l; return [x * k, y * k]; };
export function buzz(q) { const p = cur != null && io.mode === 'pad' && G.s.settings.rumble && list().find((x) => x.index === cur), v = p && p.vibrationActuator; if (!v || !v.playEffect) return; const [ms, s, w] = q === 'big' ? [260, .8, .6] : q === 1 ? [45, .35, .5] : q ? [35, .12, .3] : [110, .5, .1]; try { const r = v.playEffect('dual-rumble', { duration: ms, startDelay: 0, strongMagnitude: s, weakMagnitude: w }); r && r.catch && r.catch(() => {}); } catch { /* no motors in this one */ } }
const LANES = [[2, 0], [0, 1], [1, 2], [14, 0], [13, 1], [12, 1], [15, 2], [4, 0], [5, 2]], KEY = { x: 2, y: 3, lb: 4, rb: 5, lt: 6, rt: 7 };
const act = (k) => { const a = view.keys[k]; if (!a || !ready()) return; if (typeof a[1] === 'function') return a[1](); const e = $(a[1]); if (e && !e.disabled) e.click(); };
// Called once a frame. Runs menus and shows itself and hands back the sticks for walking.
export function poll({ use, phone, start }) {
  if (live && !G.play) settle(700); live = !!G.play; if (live) run = null;
  if (nav && (isOpen() || held || document.body.classList.contains('title')) && !(G.play && !held)) keepFocus();
  const L = list(); let p = L.find((x) => x.index === cur); for (const q of L) if (q !== p && busy(q) && !(p && busy(p))) { p = q; cur = q.index; was = []; block = false; break; }
  if (cur != null && !p) { cur = null; was = []; if (io.mode === 'pad') { setInput(coarse ? 'touch' : 'key'); G.play && !G.play.live ? hold(true) : toast('Controller disconnected'); } } if (!p) return quiet;
  if (away()) { block = true; return quiet; } const b = Array.from({ length: 17 }, (_, i) => down(p.buttons[i])), any = b.some(Boolean);
  // View and Menu together, or the guide button, belong to the site. Wait for clean hands afterwards.
  if ((b[8] && b[9]) || b[16]) block = chord = true; if (block) { was = b; run = null; if (any) return quiet; block = chord = false; }
  const [x, z] = thumb(p.axes[0], p.axes[1]), [rx, ry] = thumb(p.axes[2], p.axes[3]); if (any || x || z || rx || ry) { const br = /sony|playstation|dualshock|dualsense|054c/i.test(p.id) ? 'ps' : 'xbox'; if (br !== io.brand) { io.brand = br; paint(); } if (any) A.unlock(); if (io.mode !== 'pad') { setInput('pad'); // the press that wakes the controller up only shows where the highlight is
    keepFocus(); if (isOpen() && !G.next && !G.play && !held) { was = b; return quiet; } } }
  const hit = (i) => b[i] && !was[i], up = (i) => !b[i] && was[i], menu = up(9), t = performance.now(), title = document.body.classList.contains('title');
  const dx = b[15] ? 1 : b[14] ? -1 : 0, dy = b[13] ? 1 : b[12] ? -1 : 0, sx = Math.abs(x) > Math.abs(z) && Math.abs(x) > .5 ? Math.sign(x) : 0, sy = !sx && Math.abs(z) > .5 ? Math.sign(z) : 0;
  const step = (id, on, f) => { if (!on) { if (run && run.id === id) run = null; return; } if (!run || run.id !== id) { run = { id, at: t + 360, n: view.n, f: 0 }; f(); } else if (++run.f > 5 && t > run.at && run.n === view.n) { run.at = t + 90; f(); } };
  const walk = { x: Math.max(-1, Math.min(1, x + dx)), z: Math.max(-1, Math.min(1, z + dy)), rx, ry }; let out = quiet;
  if (G.play && !held) { for (const [i, l] of LANES) { if (hit(i)) G.play.press(l); if (up(i)) G.play.release(l); } if (menu) hold(); }
  else if (isOpen() || held || title) {
    const d = [dx || (dy ? 0 : sx), dx ? 0 : dy || sy], id = d.join(); step('nav', d[0] || d[1], () => nudge(...d)); if (run && run.id === 'nav') { if (run.d && run.d !== id) run = null; else run.d = id; }
    if (G.next && !held) { if ((hit(0) || hit(2)) && ready()) { const f = G.next; G.next = null; f(); } else if (hit(1)) escape(); }
    else if (hit(0)) press(); else if (title) { if (menu) start(); } else if (held) { if (hit(1) || menu) go(); } else if (hit(1)) escape();
    else { for (const k in KEY) { if (k === 'lt' || k === 'rt') step(k, b[KEY[k]], () => act(k)); else if (hit(KEY[k])) { act(k); break; } } if (menu && view.kind === 'phone') escape(); }
    if (ry) { const s = $('.panel .scroll'); if (s) s.scrollTop += ry * 13; } out = { ...quiet, rx };
  } else { if (hit(0) || hit(2)) use(); else if (hit(3) || menu) phone(); out = walk; }
  was = b; return out;
}
/* ---- keyboard, mouse and touch ---- */
addEventListener('pointerdown', (e) => { setInput(e.pointerType === 'touch' || e.pointerType === 'pen' ? 'touch' : 'key'); nav = false; }, true); addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && Math.abs(e.movementX) + Math.abs(e.movementY) > 2) setInput('key'); }, true); addEventListener('keydown', () => setInput('key'), true);
addEventListener('gamepadconnected', (e) => { if (e.gamepad && e.gamepad.buttons.length > 3 && G.s) toast('Controller connected'); }); const stop = () => { if (G.bot == null) hold(); }; addEventListener('blur', stop); document.addEventListener('visibilitychange', () => document.hidden && stop());
io.mode = ''; setInput(coarse ? 'touch' : 'key');
