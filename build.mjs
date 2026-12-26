import { build } from 'esbuild'; import fs from 'node:fs'; const out = process.argv[2] || 'dist', dev = process.argv.includes('--dev'); fs.mkdirSync(out + '/fonts', { recursive: true });
const common = { target: 'es2019', minify: !dev, legalComments: 'none', charset: 'utf8' };
await build({ ...common, entryPoints: ['src/main.js'], bundle: true, format: 'iife', outfile: out + '/game.js' });
await build({ ...common, entryPoints: ['src/audio/render.worker.js'], bundle: true, format: 'iife', outfile: out + '/songs.js' });
await build({ ...common, entryPoints: ['src/worker.js'], outfile: out + '/worker.js' });
await build({ ...common, minify: true, entryPoints: ['src/lib/kynd.src.js'], outfile: out + '/kynd.js', footer: { js: 'self.KYND=KYND;' }, minifyIdentifiers: false });
await build({ ...common, minify: true, entryPoints: ['src/style.css'], outfile: out + '/style.css' });
fs.copyFileSync('node_modules/three/build/three.min.js', out + '/three.min.js'); for (const [a, b] of [['@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2', 'bricolage.woff2'], ['@fontsource/gochi-hand/files/gochi-hand-latin-400-normal.woff2', 'gochi.woff2'], ['@fontsource/doto/files/doto-latin-400-normal.woff2', 'doto.woff2']]) { const p = 'node_modules/' + a; if (fs.existsSync(p)) fs.copyFileSync(p, out + '/fonts/' + b); }
for (const f of ['index.html', 'manifest.json', 'icon.png', 'share.jpg']) if (fs.existsSync('src/' + f)) fs.copyFileSync('src/' + f, out + '/' + f); for (const f of fs.readdirSync(out)) if (fs.statSync(out + '/' + f).isFile()) console.log(f.padEnd(16), (fs.statSync(out + '/' + f).size / 1024).toFixed(0) + ' KB');

{ const { createHash } = await import('node:crypto'), v = createHash('sha1').update(['game.js', 'kynd.js', 'style.css'].map((f) => fs.readFileSync(out + '/' + f)).join('')).digest('hex').slice(0, 8), p = out + '/index.html'; fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/(src|href)="(game\.js|kynd\.js|style\.css)"/g, `$1="$2?v=${v}"`)); }
{ const L = [['@fontsource-variable/bricolage-grotesque', 'Bricolage Grotesque'], ['@fontsource/gochi-hand', 'Gochi Hand'], ['@fontsource/doto', 'Doto']]; fs.writeFileSync(out + '/fonts/LICENSES.txt', L.map(([p, n]) => n + '\n\n' + fs.readFileSync('node_modules/' + p + '/LICENSE', 'utf8')).join('\n\n----\n\n')); }
