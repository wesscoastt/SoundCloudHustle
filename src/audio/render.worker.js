import { renderSong } from './song.js';
onmessage = (e) => { const { id, beat, opt } = e.data; try { const o = renderSong(beat, opt); postMessage({ id, L: o.L, R: o.R, length: o.length, stretch: o.stretch, arrange: o.arrange }, [o.L.buffer, o.R.buffer]); } catch (x) { postMessage({ id, err: String(x) }); } };
