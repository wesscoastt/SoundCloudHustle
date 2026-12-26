// People, from Wes's own Kynds kit. Bodies are built in a worker so nobody's arrival stalls the game.
const T = window.THREE, K = window.KYND;
let worker = null, jobs = new Map(), id = 0, clock = 0; export const everyone = new Set();
export function initPeople() { K.warmup(); try { worker = new Worker('worker.js'); worker.onmessage = (e) => { const j = jobs.get(e.data.id); jobs.delete(e.data.id); if (!j) return; if (e.data.err) return j.fail(); K.primeBody(e.data.data); j.ok(); }; worker.onerror = (e) => { e.preventDefault && e.preventDefault(); worker = null; for (const j of jobs.values()) j.fail(); jobs.clear(); }; } catch { worker = null; } }
export function lookOf(o) { const { seed = 1, sex = 'male', cap, ...rest } = o, l = K.modernLook(seed, sex, 'casual'); Object.assign(l, { headwear: cap ? 'ball_cap' : 'none', scar: false }, rest); l.sex = sex; if (sex === 'female') l.beardStyle = 'none'; l.beard = !!l.beardStyle && !['none', 'stubble'].includes(l.beardStyle); return l; }
export class Person {
  constructor(look, { stage = 'adult', full = true, parent, x = 0, z = 0, ry = 0, y = 0 } = {}) { this.root = new T.Group(); this.root.position.set(x, y, z); this.root.rotation.y = ry; parent && parent.add(this.root); this.look = lookOf(look); this.stage = stage; this.full = full; this.s = { posture: 'stand', activity: 'idle', carrying: null, moving: false, running: false, distanceWalked: 0, lieHeight: 0, emotion: 'fine', emotionIntensity: 1.5 }; this.k = 0; this.av = null; everyone.add(this); this.ready = this.bake(); }
  bake() { const { look, stage, full } = this; return new Promise((ok) => { const go = () => { if (this.dead) return ok(this); const av = K.makeAvatar(look, stage, full); av.root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } }); if (this.av) this.root.remove(this.av.root); this.av = av; if (av.contactShadow) av.contactShadow.visible = false; this.root.add(av.root); this.onready && this.onready(this); this.tick(.016); ok(this); }; if (!worker || K.hasBody && K.hasBody(look, stage, full)) return setTimeout(go, 0); const n = ++id; jobs.set(n, { ok: go, fail: go }); worker.postMessage({ id: n, look, stage, full }); }); }
  restyle(look) { this.look = lookOf(look); return (this.ready = this.bake()); }
  walk(d, running) { this.s.moving = d > 0; this.s.running = !!running; this.s.distanceWalked += d; }
  tick(dt) { if (this.av && this.root.visible) this.av.animate(this.s, clock + this.k, dt); }
  hand(side = 'right') { return this.av && this.av.hands()[side]; }
  hold(o, side = 'right') { const h = this.hand(side); h && h.add(o); return o; }
  remove() { this.dead = true; everyone.delete(this); this.root.parent && this.root.parent.remove(this.root); }
}
export function tickPeople(dt, visible) { clock += dt; for (const p of everyone) if (!visible || visible(p)) p.tick(dt); }
/* ---- performance poses: small edits on top of the kit's own layers ---- */
const A = Math.sin; export const beatClock = { t: 0, bpm: 90, on: false }; export const beatPos = () => beatClock.t * beatClock.bpm / 60;
export const POSE = {
  nod: (p) => { const b = beatPos() * Math.PI; p.neck += .16 * Math.pow(Math.abs(A(b)), .7); p.spine += .03 * A(b * 2); p.pelvisY -= .012 * Math.abs(A(b)); },
  rap: (who) => (p, t) => { const b = beatPos() * Math.PI, h = Math.abs(A(b)), g = who.av.reachFor('cup'); for (const j of ['shRx', 'shRy', 'shRz', 'elR', 'twistR', 'wristR']) p[j] = g[j]; p.shRx += .34; p.shRz -= .06; p.wristR += .1; p.gripR = .9; p.pelvisY -= .05 * h; p.hipL = -.16 - .2 * h; p.kneeL = .3 + .4 * h; p.hipR = -.12 - .16 * h; p.kneeR = .22 + .34 * h; p.hipLz = .12; p.hipRz = .14; p.spine = .1 + .07 * h; p.spineTwist = .22 * A(b * .5); p.neck = -.04 + .1 * h; p.shLx = -.95 - .5 * A(b); p.shLz = .42 + .2 * A(b * .5); p.elL = -1.05 + .55 * A(b); p.gripL = .15; p.twistL = .5 * A(b * .5); },
  booth: (p, t) => { const b = beatPos() * Math.PI, h = Math.abs(A(b)); p.pelvisY -= .03 * h; p.hipL = -.1 - .12 * h; p.kneeL = .2 + .24 * h; p.hipR = -.08 - .1 * h; p.kneeR = .16 + .2 * h; p.spine = .1 + .05 * h; p.spineTwist = .16 * A(b * .5); p.neck = -.02 + .1 * h; p.shLx = -.75 - .3 * A(b); p.shLz = .28; p.elL = -1.35 + .4 * A(b); p.shRx = -.7 + .28 * A(b); p.shRz = .26; p.elR = -1.45 - .4 * A(b); p.gripL = p.gripR = .2; },
  hands: (o = 0) => (p) => { const b = (beatPos() + o) * Math.PI, h = Math.abs(A(b)); p.shRx = -2.55 - .3 * h; p.shRz = .18; p.elR = -.45 + .35 * h; p.shLx = o % 1 > .5 ? -2.5 - .3 * h : 0; p.elL = -.4; p.pelvisY -= .05 * h; p.kneeL = p.kneeR = .4 * h; p.hipL = p.hipR = -.2 * h; p.neck = -.12; },
  type: (p, t) => { p.shLx = -.62; p.shRx = -.62; p.elL = -1.12 + .05 * A(t * 9); p.elR = -1.12 + .05 * A(t * 11 + 1); p.shLz = .1; p.shRz = .1; p.spine = .12; p.neck = .2; },
  desk: (p, t) => { POSE.type(p, t); const b = Math.abs(A(beatPos() * Math.PI)); p.pelvisY = .55; p.hipL = p.hipR = -1.42; p.kneeL = 1.4; p.kneeR = 1.3; p.hipLz = p.hipRz = .1; p.spine = .06; p.neck = .12 + .1 * b; p.shLx = p.shRx = -.7; p.elL = -.8 + .05 * A(t * 9); p.elR = -.8 + .05 * A(t * 11 + 1); },
  lean: (p) => { p.spine -= .08; p.shLx = -.35; p.shRx = -.35; p.elL = -1.75; p.elR = -1.75; p.shLy = .5; p.shRy = .5; p.hipL = -.1; },
};
