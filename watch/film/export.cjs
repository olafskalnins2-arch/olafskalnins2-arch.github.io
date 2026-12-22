// node film/export.cjs <out dir>  — writes the watch and every camera and part position of the film, for the path tracer (film/trace.py)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = process.argv[2];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const s = http.createServer((q, r) => { if (q.method === 'POST') { const c = []; q.on('data', d => c.push(d)).on('end', () => { fs.writeFileSync(path.join(out, path.basename(q.url)), Buffer.concat(c)); r.end(); }); return; } const f = path.join(root, q.url === '/' ? 'index.html' : path.normalize(q.url)); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('content-type', f.endsWith('js') ? 'text/javascript' : 'text/html; charset=utf-8'); r.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1');
  const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await br.newPage({ viewport: { width: 400, height: 700 } });
  p.on('pageerror', e => console.log('ERR', e.message)); await p.addInitScript(() => { window.FILM = true; }); await p.goto('http://127.0.0.1:' + s.address().port); await p.waitForFunction(() => window.watch); await p.evaluate(() => import('./film/film.js'));
  console.log(await p.evaluate(async () => {
    const { T, root, parts, spin, mat } = window.watch, send = (n, b) => fetch('/' + n, { method: 'POST', body: b }), cap = new Set([...parts.map(q => q.g), ...Object.values(spin).filter(o => o?.isObject3D && !o.isMesh)]);
    const nodes = [], idx = new Map(), names = new Map(Object.entries(mat).map(([k, v]) => [v, k])); names.set(film.satin, 'satin');
    parts.forEach(q => { q.g.visible = true; q.g.position.set(0, 0, 0); q.g.quaternion.identity(); }); root.rotation.set(0, 0, 0); root.updateMatrixWorld(true);
    const groups = new Map(), ribbons = [];
    root.traverse(o => { if (!o.isMesh) return; let n = o.parent; while (!cap.has(n)) n = n.parent; if (!idx.has(n)) { idx.set(n, nodes.length); nodes.push(n); } const ni = idx.get(n);
      let name = names.get(o.material) || (o.material.map === mat.leather.map ? 'leather' : null); if (!name) throw Error('material?'); const rib = o.material === mat.spring && o.geometry.shape || o.material === mat.hair;
      const inv = n.matrixWorld.clone().invert(), G = o.geometry, P = G.attributes.position, Q = G.attributes.normal, U = G.attributes.uv, I = G.index, cnt = I ? I.count : P.count, inst = o.isInstancedMesh ? o.count : 1, key = rib ? 'rib' + ribbons.length : ni + ':' + name;
      if (rib) { ribbons.push({ o, key, inv }); name = o.material === mat.hair ? 'hair' : 'spring'; }
      if (!groups.has(key)) groups.set(key, { node: ni, mat: name, pos: [], nor: [], uv: [], lo: [], ln: [], rib }); const g = groups.get(key), v = new T.Vector3(), M = new T.Matrix4(), N = new T.Matrix3(), J = new T.Matrix4(), map = o.material.map;
      for (let k = 0; k < inst; k++) { M.copy(o.matrixWorld); if (o.isInstancedMesh) { o.getMatrixAt(k, J); M.multiply(J); } M.premultiply(inv); N.getNormalMatrix(M); const flip = M.determinant() < 0;
        for (let i = 0; i < cnt; i++) { const e = flip ? i - i % 3 + [0, 2, 1][i % 3] : i, a = I ? I.getX(e) : e; v.fromBufferAttribute(P, a); g.lo.push(v.x, v.y, v.z); v.applyMatrix4(M); g.pos.push(v.x, v.y, v.z); v.fromBufferAttribute(Q, a); g.ln.push(v.x, v.y, v.z); v.applyMatrix3(N).normalize(); g.nor.push(v.x, v.y, v.z); g.uv.push(U ? U.getX(a) * (map?.repeat.x ?? 1) + (map?.offset.x ?? 0) : 0, U ? U.getY(a) * (map?.repeat.y ?? 1) + (map?.offset.y ?? 0) : 0); } } });
    const meta = { nodes: nodes.map(n => { let q = n; while (!q.userData.part) q = q.parent; return q.userData.part.name; }), groups: [] }; let gi = 0;
    for (const g of groups.values()) { const f = `g${gi++}.bin`, a = new Float32Array([...[g.pos, g.nor, g.lo, g.ln, g.uv]].reduce((s, x) => s + x.length, 0)); let o = 0; for (const x of [g.pos, g.nor, g.lo, g.ln, g.uv]) { a.set(x, o); o += x.length; } await send(f, a.buffer); meta.groups.push({ f, node: g.node, mat: g.mat, n: g.pos.length / 3, rib: g.rib ? 1 : 0 }); }
    for (const [n, t] of [['hide', mat.leather.map], ['bump', mat.leather.bumpMap], ['dial', mat.dial.map], ['sub', mat.sub.map]]) await send(n + '.png', await new Promise(ok => t.image.toBlob(ok)));
    // every frame: positions when the shutter opens and closes (1/60 s)
    const F = Math.round(film.length * film.fps), H = 1 / 120, frames = [], mats = new Float32Array(F * 2 * nodes.length * 16), cams = new Float32Array(F * 2 * 16), last = ribbons.map(() => ''), vis = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; }; const rb = [];
    for (let f = 0; f < F; f++) { const t = f / film.fps, s = film.shots.find(q => t < q.t1 - 1e-6) || film.shots.at(-1), lim = x => Math.min(s.t1 - 1e-4, Math.max(s.t0, x));
      for (const [k, x] of [[0, lim(t - H)], [1, lim(t + H)]]) { film.pose(x); nodes.forEach((n, i) => mats.set(n.matrixWorld.elements, (f * 2 + k) * nodes.length * 16 + i * 16)); cams.set(film.cam.matrixWorld.elements, (f * 2 + k) * 16); }
      const r = film.pose(lim(t)), L = r.L, sd = film.sun.position.clone().sub(film.sun.target.position).normalize(); const fr = { shot: s.name, vis: nodes.map(n => vis(n) ? 1 : 0), d: r.d, ap: L.ap, set: L.set ?? 2, env: L.env || 0, ei: L.ei ?? 1, sun: film.sun.intensity, sd: sd.toArray(), glow: L.glow || 0, fade: L.fade ?? 1, ex: L.ex ?? .9, rib: [] };
      for (const [i, q] of ribbons.entries()) { if (!vis(q.o)) { fr.rib.push(-1); continue; } const G = q.o.geometry, P = G.attributes.position.array, sig = [P[0], P[1], P[9000], P[9001], P[P.length >> 1]].map(x => x.toFixed(5)).join(); if (sig !== last[i]) { last[i] = sig; const n = `r${i}_${f}.bin`; const a = new Float32Array(P.length * 2); a.set(P); a.set(G.attributes.normal.array, P.length); await send(n, a.buffer); rb[i] = f; } fr.rib.push(rb[i]); }
      frames.push(fr); }
    for (const [i, q] of ribbons.entries()) await send(`ri${i}.bin`, new Uint32Array(q.o.geometry.index.array).buffer); meta.ribbons = ribbons.map(q => ({ key: q.key, m: q.o.matrixWorld.clone().premultiply(q.inv).elements }));
    await send('mats.bin', mats.buffer); await send('cams.bin', cams.buffer); meta.frames = frames; await send('meta.json', JSON.stringify(meta)); return nodes.length + ' nodes, ' + meta.groups.length + ' meshes, ' + meta.groups.reduce((s, g) => s + g.n / 3, 0) + ' triangles, ' + F + ' frames';
  })); await br.close(); s.close();
})();
