// node film/render.cjs <out dir> <first frame> <last frame> [step] [quick]  — writes JPEG frames; several can run side by side
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), [, , out, a, b, step = 1, quick] = process.argv;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const s = http.createServer((q, r) => { if (q.method === 'POST') { const c = []; q.on('data', d => c.push(d)).on('end', () => { fs.writeFileSync(path.join(out, path.basename(q.url)), Buffer.concat(c)); r.end(); }); return; } const f = path.join(root, q.url === '/' ? 'index.html' : path.normalize(q.url)); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('content-type', f.endsWith('js') ? 'text/javascript' : 'text/html; charset=utf-8'); r.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1');
  const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await br.newPage({ viewport: { width: 400, height: 700 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text().slice(0, 600)));
  await p.addInitScript(w => { window.FILM = true; window.FILM_W = w; }, +(process.env.WIDTH || 1080)); await p.goto('http://127.0.0.1:' + s.address().port); await p.waitForFunction(() => window.watch);
  await p.evaluate(() => import('./film/film.js'));
  const todo = process.env.FR ? process.env.FR.trim().split(/\s+/).map(Number) : Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, k) => +a + k * step);
  for (const i of todo) { const f = `f${String(i).padStart(4, '0')}.jpg`; if (fs.existsSync(path.join(out, f))) continue; const t0 = Date.now(); await p.evaluate(async ([i, f, q]) => { const b = await film.frame(i / film.fps, q); await fetch('/' + f, { method: 'POST', body: b }); }, [i, f, !!quick]); if (quick || i % 30 === 0) console.log(f, Date.now() - t0, 'ms'); }
  await br.close(); s.close();
})();
