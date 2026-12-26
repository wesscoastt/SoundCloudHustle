// The one shared object: the career, the player and what the world can be asked to do. Filled in by main.js.
import { write } from './game/state.js'; import { advance } from './game/story.js'; import { toast, esc } from './ui/ui.js'; import { sfx } from './audio/player.js';
export const G = { s: null, me: null, place: null, dev: false, bot: null };
export function save() { const done = advance(G.s); if (!write(localStorage, G.s) && !G.warned) { G.warned = true; toast('This browser is not letting the game save. Private mode, maybe?', 5000); } G.hud && G.hud(); if (done.length) setTimeout(() => { sfx.msg(); const m = G.s.msgs[G.s.msgs.length - 1]; toast(`<b>${esc(m.from)}</b> sent you a message`); }, 900); return done; }
export function need(e, c = 0) { if (G.s.energy < e) { toast('Too tired for that. Get some sleep.'); sfx.miss(); return false; } if (G.s.cash < c) { toast('Not enough cash. The diner always needs hands.'); sfx.miss(); return false; } return true; }
