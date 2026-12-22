import * as T from './three.module.min.js';
import { OrbitControls } from './OrbitControls.js';
import * as ESC from './escapement.js';

/* Units are millimetres. +z faces the wearer (dial side), -z the wrist.
   Every wheel has its real tooth count; ratios come from the counts. */
const $ = i => document.getElementById(i), PI = Math.PI, TAU = PI * 2, D = PI / 180;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- renderer and studio light ----------
const R = new T.WebGLRenderer({ canvas: $('c'), antialias: true, alpha: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 1, 2000);
{ const s = new T.Scene(); s.background = new T.Color(0x24363c);
  const panel = (x, y, z, w, h, k, c = 0xffffff) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  panel(0, 9, 3, 10, 5, 7); panel(-9, 2, 5, 3, 9, 5, 0xfff0e4); panel(9, 1, 4, 2, 9, 5, 0xe4f3ff);
  panel(0, 3, -10, 9, 3, 5); panel(8, 5, -7, 3, 5, 4, 0xfff0e4); panel(0, -9, 0, 12, 12, .5); panel(3, 4, 11, 9, 5, 2.6); panel(-5, -3, 11, 5, 5, 1.3);
  const p = new T.PMREMGenerator(R); scene.environment = p.fromScene(s, .02).texture; }
const sun = new T.DirectionalLight(0xfff4ea, 1.8); sun.position.set(-50, 90, 80); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06;
Object.assign(sun.shadow.camera, { left: -85, right: 85, top: 85, bottom: -85, near: 1, far: 300 });
const rim = new T.DirectionalLight(0xe6f4ff, .9); rim.position.set(60, 40, -90);
scene.add(sun, rim);
const root = new T.Group(); scene.add(root);

// ---------- textures ----------
function canvas(n, draw) { const c = document.createElement('canvas'); const f = window.FILM ? 2 : 1; c.width = c.height = n * f; const paintIt = () => { const g = c.getContext('2d'); g.setTransform(f, 0, 0, f, 0, 0); draw(g, n); }; paintIt(); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; t.colorSpace = T.SRGBColorSpace; t.redraw = () => { paintIt(); t.needsUpdate = true; }; return t; }
const geneva = canvas(256, (g, n) => { const l = g.createLinearGradient(0, 0, n, 0); l.addColorStop(0, '#8f8f8f'); l.addColorStop(.06, '#fff'); l.addColorStop(.55, '#d2d2d2'); l.addColorStop(1, '#a4a4a4'); g.fillStyle = l; g.fillRect(0, 0, n, n); g.globalAlpha = .07; for (let i = 0; i < 60; i++) { g.beginPath(); g.strokeStyle = i % 2 ? '#000' : '#fff'; g.arc(-n, Math.random() * n * 2 - n / 2, n * 1.6, -.6, .6); g.stroke(); } });
geneva.repeat.set(1 / 2.2, 1 / 2.2); geneva.rotation = .35;
const perlage = canvas(256, (g, n) => { g.fillStyle = '#ccc'; g.fillRect(0, 0, n, n); const q = n / 4; for (let y = -1; y < 5; y++) for (let x = -1; x < 5; x++) { const X = x * q + q / 2, Y = y * q + q / 2, c = g.createConicGradient(.6, X, Y); [0, .25, .5, .75, 1].forEach((s, i) => c.addColorStop(s, i % 2 ? '#a2a2a2' : '#f4f4f4')); g.fillStyle = c; g.beginPath(); g.arc(X, Y, q * .66, 0, TAU); g.fill(); } });
perlage.repeat.set(1 / 5, 1 / 5);
const inkC = window.FILM ? '#eef1f3' : '#38211c'; // the film uses a charcoal dial
const dialTex = canvas(2048, (g, n) => { const k = n / 36, c = n / 2; g.fillStyle = window.FILM ? '#5b5f65' : '#e39a80'; g.fillRect(0, 0, n, n);
  const cg = g.createConicGradient(0, c, c); if (!window.FILM) for (let i = 0; i <= 8; i++) cg.addColorStop(i / 8, i % 2 ? 'rgba(255,225,205,.35)' : 'rgba(120,40,20,.13)'); g.fillStyle = cg; g.fillRect(0, 0, n, n);
  g.translate(c, c); g.strokeStyle = g.fillStyle = inkC; g.lineWidth = 3; for (const r of [16.6, 15.8]) { g.beginPath(); g.arc(0, 0, r * k, 0, TAU); g.stroke(); }
  for (let i = 0; i < 300; i++) { g.save(); g.rotate(i * TAU / 300); g.lineWidth = i % 5 ? 2 : i % 25 ? 5 : 11; g.beginPath(); g.moveTo(0, -15.8 * k); g.lineTo(0, -(i % 5 ? 16.2 : 16.6) * k); g.stroke(); g.restore(); }
  if (window.FILM) return; g.textAlign = 'center'; g.font = `500 ${1.25 * k}px Jost,Futura,sans-serif`; g.fillText('Hand wound', 0, -6.6 * k); g.font = `400 ${.85 * k}px Jost,Futura,sans-serif`; g.fillText('17 jewels', 0, -5.3 * k); });
dialTex.repeat.set(1 / 36, 1 / 36); dialTex.offset.set(.5, .5);
const subTex = canvas(1024, (g, n) => { const k = n / 10, c = n / 2; g.fillStyle = window.FILM ? '#4b4f55' : '#d98c72'; g.fillRect(0, 0, n, n); g.translate(c, c); g.strokeStyle = 'rgba(70,25,15,.22)'; g.lineWidth = 1.5; for (let r = .3; r < 3.4; r += .09) { g.beginPath(); g.arc(0, 0, r * k, 0, TAU); g.stroke(); }
  g.strokeStyle = g.fillStyle = inkC; for (let i = 0; i < 60; i++) { g.save(); g.rotate(i * TAU / 60); g.lineWidth = i % 5 ? 3 : 8; g.beginPath(); g.moveTo(0, -4.6 * k); g.lineTo(0, -(i % 5 ? 4.25 : 4) * k); g.stroke(); g.restore(); }
  g.font = `500 ${.75 * k}px Jost,Futura,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; [[60, 0], [15, 1], [30, 2], [45, 3]].forEach(([t, i]) => g.fillText(t, Math.sin(i * PI / 2) * 3.4 * k, -Math.cos(i * PI / 2) * 3.4 * k)); });
subTex.repeat.set(1 / 10, 1 / 10); subTex.offset.set(.5, .5);
const grain = (() => { const n = 34; let q = 11; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647, C = Array.from({ length: n * n }, () => [rnd(), rnd(), rnd()]); return (u, v) => { u *= n; v *= n; const x = Math.floor(u), y = Math.floor(v); let a = 9, b = 9, t = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const c = C[((y + j + n) % n) * n + (x + i + n) % n], d = Math.hypot(x + i + c[0] - u, y + j + c[1] - v); if (d < a) { b = a; a = d; t = c[2]; } else if (d < b) b = d; } const e = Math.min(1, (b - a) * 2.6); return [e * (2 - e), t]; }; })();
const skin = f => canvas(512, g => { const n = g.canvas.width, I = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const [h, t] = grain(x / n, y / n), c = f(h, t), o = (y * n + x) * 4; I.data[o] = c[0]; I.data[o + 1] = c[1]; I.data[o + 2] = c[2]; I.data[o + 3] = 255; } g.putImageData(I, 0, 0); });
const hide = skin((h, t) => { const k = .74 + .24 * h + .06 * t; return [122 * k, 74 * k, 53 * k]; }), hideBump = skin((h, t) => { const k = 60 + 165 * h + 30 * t; return [k, k, k]; });

// ---------- materials ----------
const M = (c, r = .25, m = 1, o = {}) => new T[window.FILM ? 'MeshPhysicalMaterial' : 'MeshStandardMaterial']({ color: c, roughness: r, metalness: m, ...o });
const mat = {
  case: M(0xd4d8da, .16), brushed: M(0xb9bec1, .36), brass: M(0xe3b45c, .27), gilt: M(0xdc9d70, .28), steel: M(0xc4cace, .2), dark: M(0x59646a, .32),
  plate: M(0xd9d5ca, .36, 1, { map: perlage }), bridge: M(0xe2e0da, .3, 1, { map: geneva }), blue: M(0x1f49a8, .22), slot: M(0x0b1220, .7, .3),
  ruby: new T.MeshPhysicalMaterial({ color: 0xd3123f, roughness: .06, metalness: 0, clearcoat: 1, emissive: 0x5a0018, emissiveIntensity: .7 }),
  glass: new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .02, metalness: 0, transparent: true, opacity: .1, depthWrite: false, envMapIntensity: 1.3, side: T.DoubleSide }),
  dial: M(0xffffff, .42, .35, { map: dialTex }), sub: M(0xffffff, .42, .35, { map: subTex }), leather: M(0xffffff, .72, 0, { map: hide, bumpMap: hideBump, bumpScale: 1.4 }), thread: M(0xe9d9c6, .9, 0), spring: M(0x4b6fb8, .24, 1), rubber: M(0x15191b, .8, 0)
};

mat.balance = mat.gilt.clone(); mat.roller = mat.steel.clone(); mat.hair = mat.spring.clone();

// ---------- geometry helpers ----------
const pol = (r, a, o = [0, 0]) => [o[0] + r * Math.cos(a), o[1] + r * Math.sin(a)];
const mesh = (g, m, p) => { const o = new T.Mesh(g, m); o.castShadow = m !== mat.glass; o.receiveShadow = m !== mat.glass; if (p) p.add(o); return o; };
const grp = (p, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const poly = pts => new T.Shape(pts.map(p => new T.Vector2(p[0], p[1])));
const SMOOTH = window.FILM ? 4 : 1; // extra segments on every curve for the film
const circ = (x, y, r, n = 48) => { n *= SMOOTH; const p = new T.Path(); for (let i = 0; i < n; i++) p[i ? 'lineTo' : 'moveTo'](x + r * Math.cos(i * TAU / n), y + r * Math.sin(i * TAU / n)); p.closePath(); return p; };
const disc = (r, n = 128) => (n *= SMOOTH, poly(Array.from({ length: n }, (_, i) => [r * Math.cos(i * TAU / n), r * Math.sin(i * TAU / n)])));
// extrude so the solid spans z0..z1 including its bevel
const FINE = window.FILM ? 2 : 1;
// the film rounds every outline corner; the page keeps the lighter mesh
const fillet = (p, r) => { if (!window.FILM) return p; const n = p.length, L = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), at = i => p[(i + n) % n], drop = new Set(), put = {};
  const walk = (i, d) => { let left = r, k = i; for (;;) { const a = at(k), b = at(k + d), l = L(a, b); if (l > left * 1.02) return [[a[0] + (b[0] - a[0]) * left / l, a[1] + (b[1] - a[1]) * left / l], k]; left -= l; k += d; } };
  for (let i = 0; i < n; i++) { const c = at(i), a = at(i - 1), b = at(i + 1), cos = ((a[0] - c[0]) * (b[0] - c[0]) + (a[1] - c[1]) * (b[1] - c[1])) / L(a, c) / L(b, c); if (cos < -.94 || L(a, c) < 1e-6) continue; const [A, ka] = walk(i, -1), [B, kb] = walk(i, 1); for (let k = ka; k <= kb; k++) drop.add((k + n) % n); put[i] = Array.from({ length: 13 }, (_, k) => { const t = k / 12, x = (1 - t) ** 2, y = 2 * t * (1 - t), z = t * t; return [A[0] * x + c[0] * y + B[0] * z, A[1] * x + c[1] * y + B[1] * z]; }); }
  return p.flatMap((c, i) => put[i] || (drop.has(i) ? [] : [c])); };
// Smooth shading that keeps flat faces flat: a vertex takes the normal of the flat face or wall it touches, so only the narrow rounded edge bends the light
const soften = g => { const P = g.attributes.position.array, n = P.length / 9, F = new Float32Array(n * 3), K = new Map(), key = i => (Math.round(P[i] * 500) + 65536) * 17179869184 + (Math.round(P[i + 1] * 500) + 65536) * 131072 + Math.round(P[i + 2] * 500) + 65536, A = new Float32Array(n);
  for (let t = 0; t < n; t++) { const o = t * 9, ax = P[o + 3] - P[o], ay = P[o + 4] - P[o + 1], az = P[o + 5] - P[o + 2], bx = P[o + 6] - P[o], by = P[o + 7] - P[o + 1], bz = P[o + 8] - P[o + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, l = Math.hypot(x, y, z); A[t] = l; if (l > 1e-9) { F[t * 3] = x / l; F[t * 3 + 1] = y / l; F[t * 3 + 2] = z / l; } for (let v = 0; v < 3; v++) { const k = key(o + v * 3), q = K.get(k); q ? q.push(t) : K.set(k, [t]); } }
  const Q = new Float32Array(P.length), rank = t => { const z = Math.abs(F[t * 3 + 2]); return z > .999 ? 2 : z < .02 ? 1 : 0; };
  for (let t = 0; t < n; t++) for (let v = 0; v < 3; v++) { const o = t * 9 + v * 3, x = F[t * 3], y = F[t * 3 + 1], z = F[t * 3 + 2]; let best = -1, sx = 0, sy = 0, sz = 0; for (const q of K.get(key(o))) { if (A[q] < 1e-9 || x * F[q * 3] + y * F[q * 3 + 1] + z * F[q * 3 + 2] < .8) continue; const k = rank(q); if (k < best) continue; if (k > best) { best = k; sx = sy = sz = 0; } sx += F[q * 3]; sy += F[q * 3 + 1]; sz += F[q * 3 + 2]; } const l = Math.hypot(sx, sy, sz) || 1; Q[o] = sx / l; Q[o + 1] = sy / l; Q[o + 2] = sz / l; }
  g.setAttribute('normal', new T.BufferAttribute(Q, 3)); return g; };
const ext = (s, z0, z1, b = .05) => { if (window.FILM && b >= .02) b = Math.min(b * (b < .08 ? 1.7 : 1.3), (z1 - z0) * .3); const g = new T.ExtrudeGeometry(s, { depth: z1 - z0 - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: b < .02 ? 1 + FINE : 2 + FINE, curveSegments: 32 * FINE }); g.translate(0, 0, z0 + b); return soften(g); };
// Turned part: smooth round the axis. Every outside corner of the profile is rounded over, up to .16 mm
const lathe = (raw, m, p, n = 160, t0 = 0, t1 = TAU) => { n *= FINE * FINE / (n > 160 ? 2 : 1); const V = [], Q = [], I = []; let area = 0; for (let j = 1; j < raw.length; j++) area += raw[j - 1][0] * raw[j][1] - raw[j][0] * raw[j - 1][1]; const f = area < 0 ? -1 : 1;
  const closed = raw[0] === raw.at(-1), N0 = raw.length - 1, round = i => { const b = raw[i], a = i ? raw[i - 1] : closed ? raw[N0 - 1] : null, c = i < N0 ? raw[i + 1] : closed ? raw[1] : null; if (!a || !c) return [b]; const ux = a[0] - b[0], uy = a[1] - b[1], vx = c[0] - b[0], vy = c[1] - b[1], lu = Math.hypot(ux, uy), lv = Math.hypot(vx, vy); if (!lu || !lv || b[0] < 1e-6) return [b]; const cs = (ux * vx + uy * vy) / lu / lv, turn = f * (vx * uy - vy * ux); if (turn <= 0 || cs < -.985) return [b]; const d = Math.min(.16, .3 * lu, .3 * lv), k = 2 + FINE * 2, o = []; for (let q = 0; q <= k; q++) { const w = q / k, A = (1 - w) ** 2 * d / lu, C = w * w * d / lv; o.push([b[0] + ux * A + vx * C, b[1] + uy * A + vy * C]); } return o; };
  const pts = raw.flatMap((_, i) => round(i)); if (closed) { const h = round(0).length; pts.splice(pts.length - h, h, pts[0]); }
  const seg = pts.slice(1).map((q, j) => { const a = pts[j], x = q[0] - a[0], z = q[1] - a[1], l = Math.hypot(x, z); return [f * z / (l || 1), -f * x / (l || 1), l]; }), nm = (j, e) => { const a = seg[j], b = seg[e ? (j + 1 < seg.length ? j + 1 : closed ? 0 : j) : (j ? j - 1 : closed ? seg.length - 1 : 0)]; if (a[0] * b[0] + a[1] * b[1] < .8) return a; const wa = a[2] ** 2, wb = b[2] ** 2, x = a[0] * wa + b[0] * wb, z = a[1] * wa + b[1] * wb, l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
  for (let j = 1; j < pts.length; j++) { if (seg[j - 1][2] < 1e-7) continue; const [r0, z0] = pts[j - 1], [r1, z1] = pts[j], u = nm(j - 1, 0), w = nm(j - 1, 1), b = V.length / 3; for (let i = 0; i <= n; i++) { const t = mix(t0, t1, i / n), c = Math.cos(t), s = Math.sin(t); V.push(r0 * c, r0 * s, z0, r1 * c, r1 * s, z1); Q.push(u[0] * c, u[0] * s, u[1], w[0] * c, w[0] * s, w[1]); if (i < n) { const a = b + i * 2; if (r0 > 1e-6) f > 0 ? I.push(a, a + 2, a + 1) : I.push(a, a + 1, a + 2); if (r1 > 1e-6) f > 0 ? I.push(a + 1, a + 2, a + 3) : I.push(a + 1, a + 3, a + 2); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Q, 3)); g.setIndex(I); return mesh(g, m, p); };
const rod = (r, z0, z1, m, p, x = 0, y = 0, n = 32) => { const o = lathe([[0, z0 + .001], [r, z0 + .001], [r, z1 - .001], [0, z1 - .001]], m, p, n * FINE); o.geometry.translate(x, y, 0); return o; };
// Faceted hand: two polished slopes meeting on a centre ridge. half = [[half width, y], ...] from tail to tip
const facet = (half, z0, z1, m, p) => { const zm = mix(z0, z1, .35), V = []; for (let i = 1; i < half.length; i++) { const [a, y0] = half[i - 1], [b, y1] = half[i]; for (const k of [1, -1]) { const A = [k * a, y0, zm], B = [k * b, y1, zm], C = [0, y1, z1 - (b < .1 ? .03 : 0)], D0 = [0, y0, z1]; for (const q of k > 0 ? [A, B, C, A, C, D0] : [A, C, B, A, D0, C]) V.push(...q); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.computeVertexNormals(); mesh(g, m, p); mesh(ext(poly([...half, ...half.slice().reverse().map(([x, y]) => [-x, y])]), z0, zm, .015), m, p); };
const loop = pts => [...pts, pts[0]];
const bar = (ax, ay, bx, by, wa, wb = wa) => { const l = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / l, ny = (bx - ax) / l, a = Math.atan2(ny, nx), out = []; const k = 14 * SMOOTH; for (let i = 0; i <= k; i++) out.push([ax + wa * Math.cos(a + i * PI / k), ay + wa * Math.sin(a + i * PI / k)]); for (let i = 0; i <= k; i++) out.push([bx + wb * Math.cos(a + PI + i * PI / k), by + wb * Math.sin(a + PI + i * PI / k)]); return poly(out); };

const square = h => poly([[-h, -h], [h, -h], [h, h], [-h, h]]);
// n raised blocks in a ring: clutch dogs and face-gear teeth
const dogs = (n, r0, r1, z0, z1, fill, mt, p, off = 0) => { for (let i = 0; i < n; i++) { const a = off + i * TAU / n, h = fill * PI / n, q = [-1, 0, 1]; mesh(ext(poly([...q.map(k => pol(r1, a + k * h * Math.min(1, r0 / r1 + .1))), ...q.map(k => pol(r0, a - k * h))]), z0, z1, 0), mt, p); } };
function gearShape(N, m, spokes = 0, bore = 0, hub = .9, sq = 0) {
  const r = N * m / 2, ro = r + m * .95, ri = r - m * 1.2, p = TAU / N, pts = [];
  for (let i = 0; i < N; i++) for (const [q, a] of [[ri, -.29], [r, -.235], [mix(r, ro, .65), -.16], [ro, -.05], [ro, .05], [mix(r, ro, .65), .16], [r, .235], [ri, .29]]) pts.push([q * Math.cos((i + a) * p), q * Math.sin((i + a) * p)]);
  const s = poly(pts);
  if (spokes) { const R1 = ri - Math.max(.32, r * .11), w = Math.max(.17, r * .055); for (let k = 0; k < spokes; k++) { const h = new T.Path(), a0 = k * TAU / spokes, a1 = a0 + TAU / spokes, o = Math.asin(w / R1), q = Math.asin(Math.min(.9, w / hub)), n = 16 * SMOOTH; for (let i = 0; i <= n; i++) { const a = mix(a0 + o, a1 - o, i / n); h[i ? 'lineTo' : 'moveTo'](R1 * Math.cos(a), R1 * Math.sin(a)); } for (let i = 0; i <= 6; i++) { const a = mix(a1 - q, a0 + q, i / 6); h.lineTo(hub * Math.cos(a), hub * Math.sin(a)); } h.closePath(); s.holes.push(h); } }
  if (bore) s.holes.push(circ(0, 0, bore, 24));
  if (sq) s.holes.push(square(sq));
  return s;
}
const gear = (N, m, z, h, mt, p, o = {}) => { const g = mesh(ext(gearShape(N, m, o.spokes, o.bore, o.hub, o.sq), z - h / 2, z + h / 2, o.b ?? Math.min(.03, m * .18)), mt, p); g.rotation.z = o.a || 0; return g; };
// rotation gear B needs so its gaps receive the teeth of gear A (A turned by a, B lying in direction d)
const phase = (NA, a, NB, d) => { const u = (d - a) / (TAU / NA); return d + PI - (.5 - u) * TAU / NB; };
const screw = (p, x, y, z, r = .62, m = mat.blue, a = x * 3 + y, len = 1.6, sh = r * .5) => { const g = grp(p, x, y, z); g.rotation.z = a; rod(r, -.27, 0, m, g); rod(sh, 0, len, mat.steel, g, 0, 0, 20); const h = r * .13, q = Math.asin(h / r), n = 28 * SMOOTH; for (const k of [0, PI]) mesh(ext(poly(Array.from({ length: n + 1 }, (_, i) => pol(r, k + mix(q, PI - q, i / n)))), -.42, -.26, Math.min(.05, r * .08)), m, g); return g; };
// Screw sunk into a plate: floor of the pocket, then the head sitting just below flush
const sunk = (p, x, y, z, r, a, len) => { const g = grp(p, x, y, z); rod(r + .1, .5, .62, mat.steel, g); screw(p, x, y, z + .4, r, mat.blue, a, len); };
// Gold setting around a jewel, held by three tiny screws
const chaton = (p, x, y, z) => { const g = grp(p, x, y, z); lathe(loop([[.67, .02], [1.17, .02], [1.17, .4], [.67, .4]]), mat.brass, g, 72); for (let i = 0; i < 3; i++) screw(g, ...pol(.93, i * TAU / 3 + .5), .425, .17, mat.blue, i * 1.3, .3); };
const pin = (p, r, a, z) => rod(.3, z - .05, z + .3, mat.steel, p, ...pol(r, a * D), 24);
// Clamp that holds the movement in the case
const clampTab = (p, a) => { mesh(ext(bar(...pol(15, a * D), ...pol(17, a * D), .72, .6), -5.18, -5.004, .05), mat.steel, p); screw(p, ...pol(15, a * D), -5.18, .46, mat.blue, a, 1); };
// Ruby bearing with an oil cup; dir=-1 faces the back
const jewel = (p, x, y, z, r = .62, dir = -1, b = .125) => { const g = grp(p, x, y, z); const s = lathe(loop([[b, 0], [Math.max(b + .03, r * .55), dir * .02], [Math.max(b + .05, r * .72), dir * .14], [r, dir * .14], [r, -dir * .3], [b, -dir * .3]]), mat.ruby, g, 36); const c = lathe(loop([[r, dir * .16], [r + .16, dir * .16], [r + .16, -dir * .2], [r, -dir * .2]]), mat.brass, g, 36); return g; };
// flat spring ribbon whose centre line is f(s)->[radius, angle]
function ribbon(n, t, h) { const g = new T.BufferGeometry(), P = new Float32Array((n + 1) * 24), Q = new Float32Array((n + 1) * 24), I = []; for (let i = 0; i < n; i++) for (let f = 0; f < 4; f++) { const a = i * 8 + f * 2; I.push(a, a + 8, a + 1, a + 1, a + 8, a + 9); } g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(Q, 3)); g.setIndex(I);
  g.shape = f => { for (let i = 0; i <= n; i++) { const [r, a] = f(i / n), c = Math.cos(a), s = Math.sin(a), k = i * 24, o = r + t / 2, q = r - t / 2, H = h / 2; P.set([o * c, o * s, -H, o * c, o * s, H, q * c, q * s, H, q * c, q * s, -H, o * c, o * s, H, q * c, q * s, H, q * c, q * s, -H, o * c, o * s, -H], k); Q.set([c, s, 0, c, s, 0, -c, -s, 0, -c, -s, 0, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1], k); } g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; }; return g; }

// ---------- layout ----------
const N = { barrel: 78, cp: 12, c: 80, tp: 10, t: 75, fp: 10, f: 70, ep: 7, can: 12, min: 36, mp: 10, hr: 40, set: 14, rat: 50, cw: 42, wp: 24 };
const dirB = 75 * D, BR = pol(9, dirB), TH = [3.438, -4.733], FO = [0, -8.5], dirE = 168 * D, ES = pol(70 * .0525 + 7 * .0525, dirE, FO), gam = 125 * D, PA = pol(3, gam, ES), BA = pol(6.9, gam, ES);
const MI = [2.942, 3.793], SE = [6.2, 0], CW = [BR[0] + Math.sqrt(9.2 ** 2 - BR[1] ** 2), 0], zS = -2.7;
const dir = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]), O = [0, 0];

// ---------- part registry ----------
const parts = [];
function part(group, name, off, spec, text) { const g = grp(root); const z = off[2], p = { name, group, rear: z < -8, off: new T.Vector3(off[0], off[1], 22 + (z > 0 ? z * .8 : z > -45 ? z * 1.65 : z - 30)), g, spec, text }; g.userData.part = p; parts.push(p); return g; }
const spin = {};

// Case and dial side
{ const a = part('Case', 'Sapphire crystal', [0, 0, 62], 'Ø 35.6 mm, domed', 'Synthetic sapphire. Only diamond and a few ceramics will scratch it.');
  const pts = []; for (let i = 0; i <= 14; i++) { const r = 17.7 * i / 14; pts.push([r, 5.1 - (r / 17.7) ** 2 * .9]); } pts.push([17.7, 3.2], [16.9, 3.2]); for (let i = 14; i >= 0; i--) { const r = 16.9 * i / 14; pts.push([r, 4.2 - (r / 17.7) ** 2 * .8]); } lathe(pts, mat.glass, a);
  const b = part('Case', 'Bezel', [0, 0, 54], 'Stainless steel', 'Clamps the crystal and its gasket onto the case.');
  lathe(loop([[17.75, 4.1], [18.2, 4.35], [18.9, 4.1], [20.1, 2.9], [20.35, 2.3], [17.1, 2.3], [17.1, 3.15], [17.75, 3.15]]), mat.case, b); lathe(loop([[16.78, 1.66], [17.06, 1.66], [17.06, 3.1], [16.98, 3.1]]), mat.brushed, b);
}
{ const h = part('Hands and dial', 'Minute hand', [0, 0, 47], 'One turn per hour', 'Pressed onto the cannon pinion. Heat-blued steel, tapered to reach the minute track.');
  spin.mh = grp(h); facet([[.3, 1], [.62, 2.2], [.05, 15.6]], 2.85, 3.08, mat.blue, spin.mh); facet([[.12, -3.2], [.26, -1]], 2.85, 3.08, mat.blue, spin.mh); lathe(loop([[.805, 2.8], [1.15, 2.8], [1.15, 3.1], [.805, 3.1]]), mat.blue, spin.mh, 48); rod(.8, 3.005, 3.16, mat.steel, spin.mh);
  const o = part('Hands and dial', 'Hour hand', [0, 0, 42], 'One turn per 12 hours', 'Pressed onto the hour wheel tube, which turns around the cannon pinion.');
  spin.hh = grp(o); facet([[.4, 1.35], [.85, 2.6], [.06, 10]], 2.35, 2.6, mat.blue, spin.hh); facet([[.14, -2.8], [.32, -1.35]], 2.35, 2.6, mat.blue, spin.hh); lathe(loop([[1.125, 2.3], [1.5, 2.3], [1.5, 2.62], [1.125, 2.62]]), mat.blue, spin.hh, 48);
  const s = part('Hands and dial', 'Small seconds hand', [0, 0, 37], 'One turn per minute, 5 steps a second', 'Sits directly on the fourth wheel, so it shows the escapement stepping.');
  spin.sh = grp(s, ...FO); for (const q of [[[-.1, .3], [.1, .3], [.04, 4.1], [-.04, 4.1]], [[-.17, -1.4], [.17, -1.4], [.1, -.3], [-.1, -.3]]]) mesh(ext(poly(q), 1.85, 1.98, .02), mat.blue, spin.sh); lathe(loop([[.125, 1.8], [.38, 1.8], [.38, 2.05], [.125, 2.05]]), mat.blue, spin.sh, 32);
  const d = part('Hands and dial', 'Dial', [0, 0, 30], 'Brass, salmon galvanic finish', 'Applied steel markers, a printed fifth-second track and a sunken seconds register.');
  const ds = disc(17.3); ds.holes.push(circ(0, 0, 1.15), circ(...FO, 4.9, 96)); mesh(ext(ds, 1.38, 1.6, .03), mat.dial, d);
  const q = disc(5.1); q.holes.push(circ(0, 0, .4, 20)); mesh(ext(q, 1.2, 1.36, .02), mat.sub, grp(d, ...FO));
  const ring = lathe(loop([[4.75, 1.6], [4.95, 1.72], [5.12, 1.6], [4.95, 1.5]]), mat.case, d, 96); ring.position.set(...FO, 0);
  for (let i = 0; i < 12; i++) { if (i === 6) continue; const g = grp(d); g.rotation.z = -i * TAU / 12; const mk = x => mesh(ext(poly([[x - .34, 11.8], [x + .34, 11.8], [x + .34, 15.2], [x - .34, 15.2]]), 1.58, 2, .12), mat.case, g); i ? mk(0) : (mk(-.55), mk(.55)); } }

// Motion works
const aMin = phase(N.can, 0, N.min, dir(O, MI)), aHr = phase(N.mp, 0, N.hr, dir(MI, O)), aSet = phase(N.min, aMin, N.set, dir(MI, SE));
{ const h = part('Motion works', 'Hour wheel', [0, 0, 24], '40 teeth, driven by the 10-tooth minute pinion', 'Last step of the 12:1 reduction (3 × 4) between minute and hour hand.');
  spin.hr = grp(h); gear(40, .192, .85, .26, mat.brass, spin.hr, { a: aHr, bore: .98 }); lathe(loop([[.98, .75], [1.12, .75], [1.12, 2.5], [.98, 2.5]]), mat.brass, spin.hr, 40);
  const m = part('Motion works', 'Minute wheel and pinion', [0, 0, 18], '36 teeth, 10-leaf pinion', 'Links the cannon pinion to the hour wheel. When you set the time, the crown drives it.');
  spin.min = grp(m, ...MI); gear(36, .2, .35, .26, mat.brass, spin.min, { a: aMin, spokes: 4, hub: 1.3 }); gear(10, .192, .82, .5, mat.steel, spin.min); rod(.25, -.3, 1.1, mat.steel, spin.min);
  const c = part('Motion works', 'Cannon pinion', [0, 0, 14], '12 teeth, one turn per hour', 'Grips the centre arbor by friction. It slips when you set the hands, so the gear train is not forced.');
  spin.can = grp(c); gear(12, .2, .4, .5, mat.steel, spin.can, { bore: .42 }); lathe(loop([[.42, .5], [.8, .5], [.8, 3], [.42, 3]]), mat.steel, spin.can, 32);
  const s = part('Keyless works', 'Setting wheel', [0, 0, 12], '14 teeth', 'Carries crown rotation from the sliding pinion to the minute wheel, but only with the crown pulled.');
  spin.set = grp(s, ...SE); gear(14, .2, .43, .14, mat.steel, spin.set, { a: aSet, bore: .4 }); lathe(loop([[.4, -1.45], [1.3, -1.45], [1.3, -1.25], [.75, -1.15], [.75, .3], [.4, .3]]), mat.steel, spin.set, 48); dogs(14, 1, 1.3, -1.72, -1.44, .3, mat.steel, spin.set);
  const b = part('Keyless works', 'Setting bridge', [0, 0, 16], 'One screw', 'Carries the stud that the setting wheel turns on.');
  const F = [5.4, -5.4], bs = bar(...SE, ...F, .6, .8); mesh(ext(bs, .53, .68, .03), mat.brushed, b); rod(.38, -1.6, .55, mat.steel, b, ...SE); rod(.75, .005, .55, mat.brushed, b, ...F); const q = screw(b, ...F, .68, .45, mat.blue, .5, .6); q.rotation.x = PI; }

// Bridge screws, [radius, degrees]: they pass through the bridge legs into threaded holes in the plate
const BS = [[15.9, 22], [15.9, 120], [15.7, -28], [15.7, -62], [15.7, -104]];

// Mainplate
{ const p = part('Plates and bridges', 'Mainplate', [0, 0, 3], 'Ø 35.2 mm, perlage finish', 'The foundation. Everything pivots in it or is screwed to it. It carries seven of the 17 jewels.');
  const s = disc(17.6); s.holes.push(circ(...BR, .67), circ(...MI, .27, 24), circ(13.2, 3.4, .21, 20), circ(8, -5.6, .21, 20), poly([[4.7, -2.1], [14.1, -2.1], [14.1, 2.1], [4.7, 2.1]])); for (const [q, a] of BS) s.holes.push(circ(...pol(q, a * D), .42, 24)); for (const q of [O, TH, FO, ES, PA, BA]) s.holes.push(circ(...q, .7, 28)); mesh(ext(s, -1, 0, .1), mat.plate, p);
  for (const q of [O, TH, FO, ES, PA, BA]) jewel(p, ...q, -.88, .52, -1, q === O ? .41 : .125); rod(.5, -.35, -.05, mat.ruby, p, ...BA); lathe(loop([[.5, -.35], [.78, -.35], [.78, .1], [.5, .1]]), mat.steel, p, 32).position.set(...BA, 0);
  for (const a of [44, 160, 241]) screw(p, ...pol(16.4, a * D), -1, .4, mat.steel, a, .9); }

const aRat = phase(N.cw, 0, N.rat, dir(CW, BR));
// The click: for each position of the ratchet tooth, the least lift that clears it
const CK = [-2.41, 12.04], CS = [-5.2, 13], tip = pol(4.88, 165 * D, BR).map((v, i) => v - CK[i]), PAWL = [[-.42, .3], [0, .48], [.38, .25], [.2, -.4], [-.2, -1.1], tip, [tip[0] - .22, tip[1] + .12], [-.62, -1.1]];
const RAT = gearShape(N.rat, .2).getPoints().map(p => [p.x, p.y]), LIFTS = 40, lifts = Array.from({ length: LIFTS + 1 }, (_, i) => { const g = ESC.rot(RAT, aRat + i / LIFTS * TAU / N.rat).map(p => [p[0] + BR[0] - CK[0], p[1] + BR[1] - CK[1]]); let a = -.1; while (a < .5 && ESC.hit(ESC.rot(PAWL, -a), g)) a += .004; return a + .012; });

// Barrel
{ const d = part('Power', 'Mainspring barrel', [0, 0, -7], '78 teeth, one turn per 6.5 hours', 'The engine. Its toothed rim drives the centre pinion while the spring inside uncoils.');
  spin.bar = grp(d, ...BR); gear(78, .2, -1.5, .4, mat.brass, spin.bar, { bore: 6.7 }); const f = disc(6.9); f.holes.push(circ(0, 0, .7)); mesh(ext(f, -1.55, -1.3, .03), mat.brass, spin.bar); lathe(loop([[6.85, -1.4], [7.2, -1.4], [7.2, -3.1], [6.85, -3.1]]), mat.brass, spin.bar);
  const s = part('Power', 'Mainspring', [0, 0, -14], '45.5 hours from full', 'A long blued steel strip. Winding coils it tight round the arbor; it relaxes outward against the wall. Watch it change as you wind.');
  spin.spr = grp(s, ...BR, -2.3); spin.sg = ribbon(900 * SMOOTH, .09, 1.16); mesh(spin.sg, mat.spring, spin.spr).frustumCulled = false; 
  const a = part('Power', 'Barrel arbor', [0, 0, -19], 'Square end carries the ratchet wheel', 'Hooks the inner end of the mainspring. Winding turns this shaft while the barrel stays engaged with the train.');
  spin.arb = grp(a, ...BR); lathe(loop([[.36, -4.8], [.65, -4.8], [.65, -.4], [0, -.4], [0, -3.8], [.36, -3.8]]), mat.steel, spin.arb, 40); rod(1.35, -2.95, -1.65, mat.steel, spin.arb); const sqr = square(.44); sqr.holes.push(circ(0, 0, .36, 32)); mesh(ext(sqr, -5.55, -4.8, 0), mat.steel, spin.arb).rotation.z = aRat; mesh(new T.BoxGeometry(.14, .25, .5).translate(1.3, 0, -2.3), mat.steel, spin.arb);
  const l = part('Power', 'Barrel cover', [0, 0, -23], 'Snap fit', 'Closes the barrel and keeps the spring flat and its grease in.');
  spin.lid = grp(l, ...BR); const c = disc(6.83); c.holes.push(circ(0, 0, .7)); mesh(ext(c, -3.12, -2.98, .03), mat.brass, spin.lid); lathe(loop([[4.4, -3.12], [4.6, -3.2], [4.8, -3.12], [4.8, -3.1], [4.4, -3.1]]), mat.gilt, spin.lid, 80); }

// Going train
const arbor = (g, z0, z1, r = .3) => { rod(r, z0 + .5, z1 - .4, mat.steel, g); rod(.12, z0, z1, mat.steel, g); };
{ const c = part('Gear train', 'Centre wheel', [0, 0, -18], '80 teeth, 12-leaf pinion, one turn per hour', 'Turned by the barrel at 6.5:1. Its long arbor runs through the plate to carry the cannon pinion.');
  spin.c = grp(c); gear(80, .13, -3.5, .24, mat.gilt, spin.c, { spokes: 5 }); gear(12, .2, -1.5, .8, mat.steel, spin.c, { a: phase(78, 0, 12, dirB + PI) }); rod(.42, -4.45, -1.1, mat.steel, spin.c); rod(.62, -3.7, -3.3, mat.steel, spin.c); rod(.12, -4.95, -4.4, mat.steel, spin.c); rod(.4, -1.15, 2.95, mat.steel, spin.c);
  const t = part('Gear train', 'Third wheel', [0, 0, -12], '75 teeth, 10-leaf pinion, one turn per 7.5 minutes', 'Driven 8:1 by the centre wheel.');
  spin.t = grp(t, ...TH); gear(75, .12, -2.2, .22, mat.gilt, spin.t, { spokes: 5 }); gear(10, .13, -3.45, .7, mat.steel, spin.t, { a: phase(80, 0, 10, dir(O, TH)), b: .015 }); arbor(spin.t, -4.95, -.6); rod(.52, -2.38, -2.02, mat.steel, spin.t);
  const f = part('Gear train', 'Fourth wheel', [0, 0, -16], '70 teeth, 10-leaf pinion, one turn per minute', 'Driven 7.5:1 by the third wheel. The seconds hand rides on its front pivot.');
  spin.f = grp(f, ...FO); gear(70, .105, -2.85, .2, mat.gilt, spin.f, { spokes: 5 }); gear(10, .12, -2.15, .6, mat.steel, spin.f, { a: phase(75, 0, 10, dir(TH, FO)), b: .015 }); arbor(spin.f, -4.95, -.6, .27); rod(.48, -3.02, -2.68, mat.steel, spin.f); rod(.12, -.7, 2, mat.steel, spin.f);
  const e = part('Escapement', 'Escape wheel', [0, 0, -9], '15 club teeth, 7-leaf pinion, 10 turns per minute', 'Released half a tooth at a time by the pallet fork. This is what makes the tick.');
  spin.e = grp(e, ...ES); const pts = []; for (let i = 0; i < 15; i++) for (const [r, a] of ESC.TOOTH) pts.push(pol(r, (i * 24 + a) * D)); 
  const s = poly(pts); for (let k = 0; k < 4; k++) { const h = new T.Path(); for (let i = 0; i <= 10; i++) h[i ? 'lineTo' : 'moveTo'](...pol(1.6, (k * 90 + 8 + i * 7.4) * D)); for (let i = 4; i >= 0; i--) h.lineTo(...pol(.6, (k * 90 + 20 + i * 12.5) * D)); h.closePath(); s.holes.push(h); }
  mesh(ext(s, -2, -1.8, .015), mat.steel, spin.e).rotation.z = gam - 30 * D; gear(7, .105, -2.8, .7, mat.steel, spin.e, { a: phase(70, 0, 7, dirE), b: .01 }); arbor(spin.e, -4.95, -.6, .2); }

// Escapement: drawn with escape wheel below (-y) and balance above (+y), then turned into place
{ const p = part('Escapement', 'Pallet fork', [0, 0, -15], 'Swings 11.6°, two ruby pallet stones', 'Locks and frees the escape wheel, and passes each push to the balance. The stones catch the teeth in turn.');
  const o = grp(p, ...PA); o.rotation.z = gam - PI / 2; const f = spin.fork = grp(o);
  mesh(ext(poly(ESC.FORK), -2, -1.8, .015), mat.steel, f); for (const q of ESC.STONES) mesh(ext(poly(q), -2.06, -1.74, 0), mat.ruby, f);
  arbor(f, -3.1, -.6, .2);
  const b = part('Escapement', 'Pallet bridge', [0, 0, -20], 'Two screws', 'Holds the rear pivot of the pallet fork.');
  const E = [-8.7, -7.1], bs = bar(...PA, ...E, .95, 1.15); bs.holes.push(circ(...PA, .5, 24)); mesh(ext(bs, -3.1, -2.6, .06), mat.bridge, b); rod(.95, -2.65, -1.005, mat.brushed, b, ...E); jewel(b, ...PA, -3, .42); screw(b, -8.95, -6.55, -3.1, .4, mat.blue, .4, 1.9); screw(b, -8.3, -7.6, -3.1, .4, mat.blue, 1.9, 1.9); }
{ const p = part('Escapement', 'Balance wheel', [0, 0, -23], '18,000 vibrations an hour (2.5 Hz), swings up to 270° each way', 'The timekeeper. Its swing takes the same time whether big or small, so the watch stays steady as the spring runs down.');
  const o = grp(p, ...BA); o.rotation.z = gam - PI / 2; const b = spin.bal = grp(o);
  lathe(loop([[4.6, -4.62], [5.15, -4.62], [5.15, -4], [4.6, -4]]), mat.balance, b);
  for (const a of [0, 60, 120]) mesh(ext(bar(...pol(4.7, a * D), ...pol(-4.7, a * D), .2), -4.45, -4.15, .04), mat.balance, b); rod(.75, -4.5, -4.1, mat.balance, b);
  for (let i = 0; i < 16; i++) { const g = grp(b); g.rotation.z = (i + .5) * TAU / 16; const c = grp(g, 5.15, 0, -4.31); c.rotation.y = -PI / 2; c.scale.setScalar(.78); screw(c, 0, 0, 0, .27, mat.balance, i * 1.7, .1); }
  arbor(b, -6.1, -.6, .24); rod(.95, -2.5, -2.25, mat.roller, b); rod(.11, -2.3, -1.72, mat.ruby, b, 0, -.7, 16); rod(.42, -5.15, -4.75, mat.brass, b);
  const h = part('Escapement', 'Hairspring', [0, 0, -29], '12 coils, fixed at the outer end', 'Pulls the balance back to centre on every swing. It breathes in and out as it works.');
  const ho = grp(h, ...BA, -5.05); ho.rotation.z = gam - PI / 2; spin.hs = ribbon(560 * SMOOTH, .045, .2); mesh(spin.hs, mat.hair, ho).frustumCulled = false; }

// Bridges
const arc = (r, a, b, n = 60, o = O) => (n *= SMOOTH, Array.from({ length: n + 1 }, (_, i) => pol(r, mix(a, b, i / n) * D, o)));
const wall = (p, a, b, z) => mesh(ext(poly([...arc(17.1, a, b, 30), ...arc(15.5, b, a, 30)]), -z, -1.005, .04), mat.brushed, p);
{ const t = part('Plates and bridges', 'Train bridge', [0, 0, -28], 'Four jewels, Geneva stripes', 'Holds the rear pivots of the centre, third, fourth and escape wheels.');
  const s = poly(fillet([...arc(17.1, -115, -14), [11.3, -3.2], [8.6, -3.2], [4.1, -2.2], [1.9, .25], [.3, 2], [-1.4, 2.4], ...arc(6.05, 36, -72, 40, BA), [-6.6, -9.8]], .55)); for (const q of [O, TH, FO, ES]) s.holes.push(circ(...q, q === ES ? .68 : 1.2, 64)); for (const [q, a] of BS.slice(2)) s.holes.push(circ(...pol(q, a * D), .92, 64)); mesh(ext(s, -5, -4, .12), mat.bridge, t); for (const q of [O, TH, FO]) chaton(t, ...q, -5); pin(t, 15.9, -45, -5); pin(t, 15.9, -84, -5); clampTab(t, -73); wall(t, -108, -18, 4.1); for (const q of [O, TH, FO, ES]) jewel(t, ...q, -4.86, .5);
  for (const [q, a] of BS.slice(2)) sunk(t, ...pol(q, a * D), -5, .8, a, 4.2);
  const b = part('Plates and bridges', 'Barrel bridge', [0, 0, -28], 'Geneva stripes', 'Holds the barrel. The winding wheels sit on top of it.');
  const q = poly(fillet([...arc(17.1, -11, 128), [-3.6, 4.4], [.7, 2.5], [2.3, .75], [4.3, -1.85], [8.7, -2.9], [11.3, -2.9]], .55)); q.holes.push(circ(...BR, .67), circ(...CW, .46), circ(...CK, .22, 20), circ(...CS, .235, 20), ...BS.slice(0, 2).map(([q, a]) => circ(...pol(q, a * D), .92, 64)), poly([[8.8, -2.45], [11.1, -2.45], [11.1, 2.45], [8.8, 2.45]])); mesh(ext(q, -5, -4, .12), mat.bridge, b); wall(b, 10, 34, 4.1); wall(b, 114, 126, 4.1);
  for (const [q, a] of BS.slice(0, 2)) sunk(b, ...pol(q, a * D), -5, .8, a, 4.2); pin(b, 15.9, 33, -5); pin(b, 16, 110, -5); clampTab(b, 46); }

// Winding works
{ const r = part('Power', 'Ratchet wheel', [0, 0, -36], '50 teeth, on the barrel arbor', 'Winds the mainspring. The click stops it running back.');
  spin.rat = grp(r, ...BR); gear(50, .2, -5.35, .4, mat.steel, spin.rat, { a: aRat, sq: .465 }); lathe(loop([[2.4, -5.54], [2.55, -5.6], [3.6, -5.6], [3.75, -5.54]]), mat.brushed, spin.rat, 80); screw(spin.rat, 0, 0, -5.62, 1.1, mat.blue, .4, 1.6, .35);
  const c = part('Keyless works', 'Crown wheel', [0, 0, -36], '42 teeth', 'Turns the crown’s motion through 90° and hands it to the ratchet wheel.');
  spin.cw = grp(c, ...CW); gear(42, .2, -5.45, .2, mat.steel, spin.cw, { bore: .5 }); dogs(42, 3.8, 4.3, -5.36, -5.03, .24, mat.steel, spin.cw); lathe(loop([[1.9, -5.54], [2.05, -5.6], [2.9, -5.6], [3.05, -5.54]]), mat.brushed, spin.cw, 80); screw(c, ...CW, -5.62, 1, mat.blue, 1.1, 1.55, .45);
  const k = part('Power', 'Click and click spring', [0, 0, -34], 'Steel pawl and wire spring', 'The pawl that lets the ratchet wheel turn one way only. It makes the clicking you hear when winding.');
  const g = spin.click = grp(k, ...CK); mesh(ext(poly(PAWL), -5.52, -5.18, .03), mat.dark, g); screw(g, 0, 0, -5.52, .42);
  const cu = new T.CatmullRomCurve3([[...CS], [-5.4, 12], [-4.6, 11.1], [-3.27, 10.95]].map(q => new T.Vector3(...q, -5.3))); mesh(new T.TubeGeometry(cu, 30, .08, 8), mat.spring, k); screw(k, ...CS, -5.1, .45); }

// Balance cock
{ const c = part('Plates and bridges', 'Balance cock', [0, 0, -37], 'Shock-sprung jewel, index regulator', 'Carries the rear balance pivot. Moving the regulator changes the working length of the hairspring, and so the rate.');
  const a = dir(O, BA) / D + 360;
  const s2 = poly(fillet([...arc(17.1, a - 13, a + 13, 24), ...arc(1.75, a + 95, a + 265, 30, BA)], .4)); s2.holes.push(circ(...BA, .8, 32)); mesh(ext(s2, -6.4, -5.6, .12), mat.bridge, c);
  mesh(ext(poly([...arc(17.1, a - 12, a + 12, 24), ...arc(14.3, a + 12, a - 12, 24)]), -5.65, -1.005, .05), mat.brushed, c);
  const x = grp(c, ...BA); x.rotation.z = -.35; const rg = bar(0, 0, 0, 3.4, 1.35, .16); rg.holes.push(circ(0, 0, .98, 32)); mesh(ext(rg, -6.62, -6.42, .03), mat.steel, x); for (const y of [3.055, 3.28]) rod(.04, -6.5, -4.95, mat.brass, x, 0, y, 10);
  const st = grp(c, ...BA); st.rotation.z = gam - PI / 2; const sc = bar(0, 0, 0, 3.32, 1.35, .2); sc.holes.push(circ(0, 0, .98, 32)); mesh(ext(sc, -5.59, -5.42, .02), mat.steel, st); rod(.1, -5.5, -4.93, mat.brass, st, .02, 3.335, 12);
  jewel(c, ...BA, -6, .5); rod(.5, -6.45, -6.2, mat.ruby, c, ...BA); lathe(loop([[.5, -6.4], [.82, -6.6], [.95, -6.4], [.8, -5.8], [.5, -5.8]]), mat.brass, c, 40).position.set(...BA, 0); screw(c, ...pol(15.7, a * D), -6.4, 1); screw(x, 0, 1.75, -6.62, .24, mat.blue, .8, .1);
  const ly = []; for (let i = 0; i < 72; i++) { const q = i / 72 * TAU, k = .46 + .2 * Math.cos(3 * q); ly.push(new T.Vector3(BA[0] + k * Math.cos(q), BA[1] + k * Math.sin(q), -6.56)); } mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ly, true), 180, .035, 8, true), mat.brass, c); }

// Keyless works, along the stem
const alongX = (g, x) => { g.rotation.y = PI / 2; g.position.set(x, 0, zS); };
{ const w = part('Keyless works', 'Winding pinion', [10, 0, -31], 'Loose on the stem', 'Turned by the sliding pinion when the crown is in. Its ratchet face slips if you wind backward.');
  const o = spin.wp = new T.Group(), h = grp(w); h.add(o); alongX(h, 10); gear(24, .2, -.025, 1.85, mat.steel, o, { bore: .45, a: PI / 24 }); lathe(loop([[.45, -1.13], [1.15, -1.13], [1.15, -.94], [.45, -.94]]), mat.steel, o, 48); dogs(10, .75, 1.13, -1.38, -1.12, .9, mat.steel, o);
  const s = part('Keyless works', 'Sliding pinion', [10, 0, -31], 'Rides on the square of the stem', 'The gearbox selector. Crown in: its end teeth lock into the winding pinion. Crown out: it slides over to the setting wheel. Wind backward and it rides over the teeth.');
  spin.sph = grp(s); const p = spin.sp = grp(spin.sph); alongX(spin.sph, 8); gear(12, .17, 0, .35, mat.steel, p, { sq: .31 });
  const cy = (r, a, b) => { const d = disc(r, 48); d.holes.push(square(.31)); mesh(ext(d, a, b, .01), mat.steel, p); }; cy(.7, .17, .46); cy(1.15, .45, .6); dogs(10, .75, 1.13, .59, .85, .9, mat.steel, p, PI / 10);
  const l = part('Keyless works', 'Setting lever and yoke', [0, 0, 9], 'Two steel levers', 'The lever’s pin sits in the stem groove and follows it out. The yoke’s pin sits in the sliding pinion’s groove and shifts it.');
  const a = spin.lev = grp(l, 13.2, 3.4); mesh(ext(bar(0, 0, -.6, -3.1, .75, .4), .08, .38, .04), mat.steel, a); rod(.2, -2.36, .2, mat.steel, a, -.6, -3.1, 16); screw(a, 0, 0, .38, .4, mat.blue, .3, 1.2).rotation.x = PI;
  const y = spin.yoke = grp(l, 8, -5.6); mesh(ext(bar(0, 0, .312, 4.745, .65, .3), .08, .34, .04), mat.steel, y); rod(.11, -2.75, .2, mat.steel, y, .312, 4.745, 16); screw(y, 0, 0, .34, .4, mat.blue, .9, 1.2).rotation.x = PI;
  const c = part('Keyless works', 'Crown and stem', [24, 0, -31], 'Push in to wind, pull out to set', 'Your only control. Drag it up or down to turn it.');
  spin.crh = grp(c); const g = spin.cr = grp(spin.crh); alongX(spin.crh, 0); mesh(ext(square(.3), 6, 8.95, .03), mat.steel, g); lathe([[0, 8.9], [.42, 8.9], [.42, 12.25], [.27, 12.25], [.27, 12.95], [.42, 12.95], [.42, 21.7]], mat.steel, g, 40);
  const k = []; for (let i = 0; i < 180; i++) k.push(pol(3.05 + .14 * Math.sin(i * TAU / 180 * 30), i * TAU / 180)); mesh(ext(poly(k), 21.6, 24.6, .3), mat.case, g); lathe(loop([[0, 24.6], [2.2, 24.6], [1.9, 24.85], [0, 25]]), mat.case, g, 60); }

// Case, back and strap
{ const c = part('Case', 'Case', [0, 0, -52], '41 mm stainless steel', 'Holds the movement and seals it. The four lugs take the strap bars.');
  // The ring is turned; a gap at 3 o'clock takes a block bored for the stem, and the rim below is drilled for the caseback screws
  const gp = window.FILM ? 0 : 4.6 * D;   // the film looks at this spot from a hand's width away, so there the ring runs through without a joint
  for (const [q0, q1] of [[gp, TAU - gp]]) { const g = mesh(new T.BufferGeometry(), mat.brushed, c), pr = loop([[20, -6.8], [20.5, -6.2], [20.5, 1.7], [20.1, 2.25], [17.7, 2.25], [17.7, -5.2], [20, -5.2]]); g.geometry = lathe(pr, mat.brushed, null, 180, q0, q1).geometry; }
  const seg = (z0, z1) => mesh(ext(poly([...arc(20.5, -4.6, 4.6, 8), ...arc(17.7, 4.6, -4.6, 8)]), z0, z1, 0), mat.brushed, c); if (!window.FILM) { seg(-6.2, -3.6); seg(-1.8, 1.7); mesh(ext(poly([...arc(20.1, -4.6, 4.6, 8), ...arc(17.7, 4.6, -4.6, 8)]), 1.7, 2.25, 0), mat.brushed, c); }
  if (!window.FILM) { const q = poly([[-.9, -1.63], [.9, -1.63], [.9, 1.63], [-.9, 1.63]]); q.holes.push(circ(0, 0, .5, 32)); const m = mesh(ext(q, 17.75, 20.42, 0), mat.brushed, c); m.rotation.y = PI / 2; m.position.z = zS; }
  { const q = disc(20, 160); q.holes.push(circ(0, 0, 17.7, 160)); for (let i = 0; i < 6; i++) q.holes.push(circ(...pol(19.2, (i * 60 + 30) * D), .37, 24)); mesh(ext(q, -6.8, -5.2, 0), mat.brushed, c); }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const s = new T.Shape(); s.moveTo(15.6, 1.4); s.quadraticCurveTo(22, 1.2, 25.4, -6); s.lineTo(25, -7.6); s.quadraticCurveTo(24.2, -7.9, 23.6, -7); s.quadraticCurveTo(21, -5.4, 15.6, -5.6); s.closePath(); const e = new T.ExtrudeGeometry(s, { depth: 2, bevelThickness: .25, bevelSize: .2, bevelSegments: 3 + FINE, curveSegments: 24 * FINE }); soften(e); const m = mesh(e, mat.case, c); m.matrixAutoUpdate = false; m.matrix.set(0, 0, 1, sx > 0 ? 10.5 : -12.5, sy, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1); m.material = mat.lug ||= Object.assign(mat.case.clone(), { side: T.DoubleSide }); }
  const tube = lathe(loop([[.5, 20.3], [1.3, 20.3], [1.3, 20.8], [1, 20.8], [1, 21.55], [.5, 21.55]]), mat.steel, c, 40); tube.rotation.y = PI / 2; tube.position.z = zS;
  for (const y of [-23.2, 23.2]) { const b = mesh(new T.CylinderGeometry(.45, .45, 21, 16), mat.steel, c); b.rotation.z = PI / 2; b.position.set(0, y, -5.2); }
  for (const sx of [-1, 1]) for (const y of [-23.2, 23.2]) { const h = grp(c, sx * 12.6, y, -5.2); h.rotation.y = -sx * PI / 2; screw(h, 0, 0, 0, .78, mat.steel, .5 + y * sx, .2); }
  const q = part('Case', 'Back gasket', [0, 0, -58], 'Nitrile rubber', 'Compressed by the caseback to keep water and dust out.'); const to = mesh(new T.TorusGeometry(18.15, .16, 12, 120), mat.rubber, q); to.position.z = -6.97;
  const b = part('Case', 'Display caseback', [0, 0, -66], 'Sapphire window, six screws', 'Lets you watch the movement from behind.');
  lathe(loop([[14.6, -7.9], [15.2, -8.3], [19.6, -8.1], [19.9, -7.8], [19.9, -6.85], [18.35, -6.85], [18.35, -7.2], [17.95, -7.2], [17.95, -6.85], [17, -6.85], [17, -7.2], [14.6, -7.2]]), mat.brushed, b); rod(14.7, -7.8, -7.3, mat.glass, b, 0, 0, 96); for (let i = 0; i < 6; i++) screw(b, ...pol(19.2, (i * 60 + 30) * D), -7.8, .62, mat.steel, i, 2.3, .35);
  // Strap: two halves bent round a wrist. The tail is flat so its holes can be cut through it.
  const RW = 33, bend = (sy, v) => { const a = v / RW; return [sy * (24.05 + RW * Math.sin(a)), -5.2 - RW * (1 - Math.cos(a)), a]; };
  const lea = Object.assign(mat.leather.clone(), { side: T.DoubleSide });
  const half = (g, sy, L, holes, tip) => {
    const w = v => 9.9 * mix(1, .84, Math.min(1, v / 45)) * (tip && v > L - 7 ? Math.sqrt(Math.max(.02, 1 - ((v - L + 7) / 7) ** 2 * .98)) : 1), h = v => mix(.95, .55, Math.min(1, v / 22));
    const prof = v => { const W = w(v), H = h(v), dome = clamp(1 - v / 28); return [[-W, -H * .6], [-W, H * mix(.9, .3, dome)], [-W * .93, H * mix(1, .75, dome)], [0, H * (1 + .35 * dome)], [W * .93, H * mix(1, .75, dome)], [W, H * mix(.9, .3, dome)], [W, -H * .6], [W * .93, -H], [-W * .93, -H], [-W, -H * .6]]; };
    const round = p => { if (!window.FILM) return p; let q = p.slice(0, -1); for (let r = 0; r < 4; r++) q = q.flatMap((a, i) => { const b = q[(i + 1) % q.length]; return [[mix(a[0], b[0], .25), mix(a[1], b[1], .25)], [mix(a[0], b[0], .75), mix(a[1], b[1], .75)]]; }); return [...q, q[0]]; }; // the film's strap has a soft, rounded section
    const run = (v0, v1, cap0, cap1) => { const n = Math.max(1, Math.ceil((v1 - v0) / (window.FILM ? .3 : .9))), V = [], U = [], I = [], k = round(prof(v0)).length; for (let i = 0; i <= n; i++) { const v = mix(v0, v1, i / n), [y, z, a] = bend(sy, v); round(prof(v)).forEach(([x, q], j) => { V.push(x, y + sy * Math.sin(a) * q, z + Math.cos(a) * q); U.push(x / 14, v / 14 + (j > k * .55 ? .5 : 0)); }); } for (let i = 0; i < n; i++) for (let j = 0; j < k - 1; j++) { const a = i * k + j, b2 = a + k; I.push(a, a + 1, b2, a + 1, b2 + 1, b2); } for (const [on, o] of [[cap0, 0], [cap1, n * k]]) if (on) for (let j = 1; j < k - 2; j++) I.push(o, o + j, o + j + 1); const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(V, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); q.setIndex(I); q.computeVertexNormals(); mesh(q, lea, g); };
    let v = 0; for (const c0 of [...(window.FILM ? [] : holes), null]) { const end = c0 === null ? L : c0 - 1.6; run(v, end, v < 1, c0 === null); if (c0 === null) break; const W = w(c0), H = h(c0), q = poly([[-W, -1.6], [W, -1.6], [W, 1.6], [-W, 1.6]]); q.holes.push(circ(0, 0, .8, 32)); const [y, z, a] = bend(sy, c0), m = mesh(ext(q, -H, H, 0), lea, g); m.position.set(0, y, z); m.rotation.x = -a * sy; const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 14, uv.getY(i) / 14); v = c0 + 1.6; }
    const lp = lathe(loop([[.47, -9.9], [.95, -9.9], [.95, 9.9], [.47, 9.9]]), lea, g, 28); lp.rotation.y = PI / 2; lp.position.set(0, sy * 23.2, -5.2);
    const cnt = Math.floor((L - 9) / 1.9), im = new T.InstancedMesh(new T.CapsuleGeometry(.12, .84, 4, 10), mat.thread, cnt * 2), o = new T.Object3D(); for (let i = 0; i < cnt * 2; i++) { const v2 = 2.5 + (i >> 1) * 1.9, [y, z, a] = bend(sy, v2), q = h(v2) * mix(1.02, .92, clamp(1 - v2 / 28)); o.position.set((i % 2 ? 1 : -1) * w(v2) * .86, y + Math.sin(a) * sy * q, z + Math.cos(a) * q); o.rotation.x = -a * sy; o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.frustumCulled = false; g.add(im); return w; };
  const s1 = part('Strap', 'Strap, hole side', [0, 0, -52], '20 mm calf leather, seven holes', 'The long half, at 6 o’clock. Its tail passes through the buckle.'); s1.userData.part.off.y = -9; half(s1, -1, 72, [36, 41, 46, 51, 56, 61, 65.5].slice(0, 7), true);
  const s2 = part('Strap', 'Strap, buckle side', [0, 0, -52], '20 mm calf leather', 'The short half, at 12 o’clock. The loops hold the loose end of the strap.'); s2.userData.part.off.y = 9; half(s2, 1, 44, [], false);
  // two keeper loops around the short half
  for (const v of [31, 38]) { const [y, z, a] = bend(1, v), q = poly([[-9.4, -.95], [9.4, -.95], [9.4, 2.3], [-9.4, 2.3]]); q.holes.push(poly([[-8.95, -.6], [8.95, -.6], [8.95, 1.95], [-8.95, 1.95]])); const m = mesh(ext(q, -1.5, 1.5, window.FILM ? .3 : .08), lea, grp(s2, 0, y, z)); m.rotation.x = PI / 2; m.parent.rotation.x = -a; }
  const bk = part('Strap', 'Tang buckle', [0, 0, -52], 'Stainless steel, 16 mm', 'The tang goes through a strap hole and rests on the frame.'); bk.userData.part.off.y = 18; bk.userData.part.el = 62; const [by, bz, ba] = bend(1, 44), bg = grp(bk, 0, by, bz); bg.rotation.x = -ba;
  { const fr = poly([[-10.1, .75], [10.1, .75], [10.1, 7.4], [8.8, 8.9], [-8.8, 8.9], [-10.1, 7.4]]); fr.holes.push(poly([[-8.5, .7 + .06], [-8.5, 6.6], [-8, 7.2], [8, 7.2], [8.5, 6.6], [8.5, .7 + .06]].map(([x, y]) => [x, Math.max(y, 2.3)]))); mesh(ext(fr, -.7, .9, .22), mat.case, bg); const tn = mesh(ext(poly([[-.55, 1.2], [.55, 1.2], [.5, 7.6], [.25, 8.7], [-.25, 8.7], [-.5, 7.6]]), .98, 1.45, .1), mat.case, bg); tn.castShadow = true; } }

// ---------- state ----------
const d0 = new Date(), secs = d => d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000;
const FULL = 6.5 * 3600 * 7; // seven barrel turns
const S = { t: secs(d0), off: 0, p: .8, amp: 270, speed: 1, e: 0, eTo: null, out: false, pull: 0, rho: 0, k: 0, hold: 0, vis: 0, sel: null, solo: false };
let sprP = -1, lastBeat = 0;

// ---------- sound ----------
let ac = null;
function click(v = .25, f = 4200) { if (!ac || ac.state !== 'running') return; const b = ac.createBuffer(1, 900, ac.sampleRate), q = b.getChannelData(0); for (let i = 0; i < 900; i++) q[i] = (Math.random() * 2 - 1) * Math.exp(-i / 110); const s = ac.createBufferSource(), k = ac.createBiquadFilter(), g = ac.createGain(); k.type = 'bandpass'; k.frequency.value = f; k.Q.value = 2; g.gain.value = v; s.buffer = b; s.connect(k).connect(g).connect(ac.destination); s.start(); }

// Turning the crown: positive winds, or moves the hands forward.
// rho is the crown's angle about the stem. Winding turns it one way, setting forward the other.
let notch = 0;
const DOG = TAU / 10, mod = (a, b) => ((a % b) + b) % b;
const arborAngle = () => beatTime / 3600 * TAU / 6.5 + S.p * 7 * TAU, pinionAngle = () => -arborAngle() * N.rat / N.wp;
const slip = () => { const d = mod(S.rho - pinionAngle(), DOG); return d > DOG - .004 ? 0 : d; }; // how far the clutch teeth are from dropping in
let beatTime = S.t; S.rho = pinionAngle();
function turnCrown(a) {
  if (S.out) { if (S.pull > .97) S.off += a / TAU * 3600; return; }
  if (a < 0) { const was = Math.floor((S.rho - pinionAngle()) / DOG); S.rho -= a; if (Math.floor((S.rho - pinionAngle()) / DOG) !== was) click(.12, 2000); return; }
  const d = slip(), free = Math.min(a, d); S.rho -= free; a -= free;
  if (a > 0 && S.p < 1) { const g = Math.min(a * N.wp / N.rat / TAU / 7, 1 - S.p); S.p += g; S.rho = pinionAngle() + Math.round((S.rho - pinionAngle()) / DOG) * DOG - 0; const n = Math.floor(arborAngle() / (TAU / N.rat)); if (n !== notch) { notch = n; click(.35, 2600); } }
}

function mechanism(dt) {
  const q = Math.min(dt, .05);
  if (S.hold) turnCrown(S.hold * dt * (S.out ? 2.6 : 7));
  S.pull += ((S.out ? 1 : 0) - S.pull) * (1 - Math.exp(-dt * 12));
  const alive = S.p > 0, adv = alive ? Math.min(dt * S.speed, S.p * FULL) : 0; S.t += adv; S.p = Math.max(0, S.p - adv / FULL);
  const want = S.p > 0 ? 270 * Math.min(1, .62 + S.p * 1.2) : 0; S.amp += (want - S.amp) * (1 - Math.exp(-dt * 1.4));
  // Balance angle -> fork angle -> escape step -> every other wheel.
  const fast = S.speed > 5; 
  // At high speed, show the nearest moment whose beat phase follows a natural swing. Every frame is then a real position of the whole train, within half a second of the true time.
  if (fast) S.vis += alive ? q * 5 : 0; else S.vis = S.t * 5;
  const b = fast ? S.vis + 2 * Math.round((S.t * 5 - S.vis) / 2) : S.t * 5, m = Math.round(b), th = S.amp * Math.sin(PI * b), al = ESC.forkAngle(th);
  const step = ESC.wheelSteps(m, al), tq = beatTime = step / 5;
  if (m !== lastBeat) { lastBeat = m; if (!fast && adv && S.speed > .02) click(.22, m % 2 ? 4600 : 3900); }
  spin.bal.rotation.z = th * D; spin.fork.rotation.z = al;
  spin.hs.shape(s => [mix(.45, 3.2, s) * (1 - .05 * Math.sin(PI * s) * th / 270), PI / 2 - TAU * 12 * (1 - s) + th * D * (1 - s)]);
  const h = tq / 3600 * TAU; spin.c.rotation.z = -h; spin.t.rotation.z = h * 8; spin.f.rotation.z = spin.sh.rotation.z = -(h * 60 % TAU); spin.e.rotation.z = h * 600 % TAU;
  const ba = h / 6.5, arb = arborAngle(); spin.bar.rotation.z = spin.lid.rotation.z = spin.spr.rotation.z = ba; spin.arb.rotation.z = spin.rat.rotation.z = arb; spin.cw.rotation.z = -arb * N.rat / N.cw;
  if (Math.abs(S.p - sprP) > .0015) { sprP = S.p; const n = 6 + 7 * S.p, p = S.p; spin.sg.shape(s => { const w = s < .93 ? 1.42 + 3.5 * s / .93 : mix(4.92, 6.8, ((s - .93) / .07) ** 2 * (3 - 2 * (s - .93) / .07)), k = clamp(s / .16), u = s < .16 ? mix(1.42, 5.8, k * k * (3 - 2 * k)) : mix(5.8, 6.8, (s - .16) / .84); return [mix(u, w, p), TAU * n * (1 - s)]; }); }
  const c = (tq + S.off) / 3600 * TAU; spin.can.rotation.z = spin.mh.rotation.z = -c; spin.min.rotation.z = c / 3; spin.hr.rotation.z = spin.hh.rotation.z = -c / 12; spin.set.rotation.z = -c * N.can / N.set;
  if (S.out) { const to = c + S.k; S.rho = S.pull > .5 ? to : S.rho + (to - S.rho) * Math.min(1, S.pull * 2); }
  const sl = slip(), lift = S.out ? 0 : clamp((Math.min(sl, DOG - sl) - .012) / .012) * .29, gone = Math.max(S.pull * .675, lift); S.gap = S.out ? gone : gone > (S.gap || 0) ? gone : mix(S.gap || 0, gone, 1 - Math.exp(-dt * 40));
  spin.wp.rotation.z = pinionAngle(); spin.sp.rotation.z = spin.cr.rotation.z = S.rho; spin.crh.position.x = S.pull; spin.sph.position.x = 8 - S.gap;
  spin.lev.rotation.z = Math.asin((S.pull - .6) / 3.158) + .1912; spin.yoke.rotation.z = Math.asin(.0656) - Math.asin((.312 - S.gap) / 4.755);
  { const u = mod(arb, TAU / N.rat) / (TAU / N.rat) * LIFTS, i = Math.floor(u); spin.click.rotation.z = -mix(lifts[i], lifts[Math.min(LIFTS, i + 1)], u - i); }
}

// ---------- camera ----------
const ctl = new OrbitControls(cam, $('c')); ctl.enableDamping = true; ctl.dampingFactor = .09; ctl.minDistance = 12; ctl.maxDistance = 700; ctl.rotateSpeed = .8;
let W = 1, H = 1, tall = false, fly = null, auto = false;
const fit = e => { const k = Math.tan(13 * D), a = W / H; return tall ? Math.max(mix(27, 96, e) / k, mix(25, 38, e) / (k * a)) : Math.max(mix(27, 38, e) / k, mix(27, 88, e) / (k * a)); };
const place = (az, el, d, t = [0, 0, 0]) => ({ p: new T.Vector3(Math.sin(az * D) * Math.cos(el * D), Math.sin(el * D), Math.cos(az * D) * Math.cos(el * D)).multiplyScalar(d).add(new T.Vector3(...t)), t: new T.Vector3(...t) });
const go = (v, s = .9) => { fly = { a: cam.position.clone(), b: v.p, ta: ctl.target.clone(), tb: v.t, k: 0, s: still ? .001 : s }; };
function explode(e) { const old = S.e; S.e = clamp(e); const k = fit(S.e) / fit(old); if (!fly) cam.position.sub(ctl.target).multiplyScalar(k).add(ctl.target); $('e').value = S.e; layout(); }
const MAX = 74;
function layout() { root.rotation.x = tall ? -PI / 2 * S.e * .9 : 0; for (const p of parts) { const late = 1 - Math.min(1, p.off.length() / MAX), k = clamp(S.e * 1.35 - late * .35), q = k * k * (3 - 2 * k); p.g.position.copy(p.off).multiplyScalar(q); p.g.visible = S.solo && S.sel ? p === S.sel : true; } root.updateMatrixWorld(true); }
function size() { const r = $('stage').getBoundingClientRect(); if (r.width < 2) return; const f0 = fit(S.e), first = W === 1; W = r.width; H = r.height; tall = W / H < .85; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); if (!first) cam.position.sub(ctl.target).multiplyScalar(fit(S.e) / f0).add(ctl.target); layout(); }
const openView = e => tall ? place(38, 14, fit(e)) : place(62, 17, fit(e));
const views = { front: () => go(place(0, tall && S.e > .3 ? 80 : 4, fit(S.e * .25))), back: () => go(place(180, tall && S.e > .3 ? -70 : 4, fit(S.e * .25))), side: () => go(openView(S.e)),
  beat: () => { auto = false; S.solo = false; tween(0); beatView(); } };
let ghost = false;
const veil = on => { for (const m of [mat.balance, mat.hair]) { m.transparent = on; m.opacity = on ? .16 : 1; m.depthWrite = !on; m.needsUpdate = true; } spin.bal.traverse(o => { if (o.material === mat.balance) o.castShadow = !on; }); };
function beatView() { ghost = true; veil(true); showOnly(); select(parts.find(p => p.name === 'Pallet fork'), false); paint(S.sel, false); go(place(180 + 10, 10, tall ? 46 : 30, [PA[0], PA[1], -2])); speed(.05); }
function showOnly() { const hideSet = ['Display caseback', 'Back gasket', 'Balance cock', 'Train bridge', 'Pallet bridge', 'Case', 'Strap, hole side', 'Strap, buckle side', 'Tang buckle', 'Barrel bridge', 'Centre wheel', 'Mainspring barrel', 'Mainspring', 'Barrel arbor', 'Barrel cover', 'Winding pinion', 'Sliding pinion', 'Crown and stem', 'Crown wheel', 'Ratchet wheel', 'Click and click spring']; for (const p of parts) if (hideSet.includes(p.name)) p.g.visible = !ghost && p.g.visible; }
function unghost() { if (ghost) { ghost = false; veil(false); layout(); } }
let tw = null; function tween(to, s = 1.8) { if (still) { explode(to); if (ghost) showOnly(); return; } tw = { a: S.e, b: to, k: 0, s }; }

// ---------- picking ----------
const ray = new T.Raycaster(), v2 = new T.Vector2();
function pick(ev) { const r = $('c').getBoundingClientRect(); v2.set((ev.clientX - r.left) / r.width * 2 - 1, 1 - (ev.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, cam); const hs = ray.intersectObjects(parts.filter(p => p.g.visible).map(p => p.g), true); const h = hs.find(q => q.object.material !== mat.glass) || hs[0]; if (!h) return null; let o = h.object; while (o && !o.userData.part) o = o.parent; return o?.userData.part; }
const hotMats = new Map();
function paint(p, on) { p.g.traverse(o => { if (!o.isMesh) return; if (on) { if (!o.userData.m) o.userData.m = o.material; const src = o.userData.m; if (!hotMats.has(src)) { const c = src.clone(); c.emissive = new T.Color(0xf5a58c); c.emissiveIntensity = .3; hotMats.set(src, c); } o.material = hotMats.get(src); } else if (o.userData.m) o.material = o.userData.m; }); }
const soloLabel = () => { $('solo').textContent = S.solo ? 'Show the rest' : 'Show only this'; };
function focusOn(p) { const bx = new T.Box3().setFromObject(p.g), c = bx.getCenter(new T.Vector3()), r = bx.getSize(new T.Vector3()).length() / 2, v = place(p.rear ? 148 : 32, p.el || 16, Math.max(16, r * 1.3 / Math.tan(13 * D) / Math.min(1, W / H))).p.applyQuaternion(root.quaternion); go({ p: v.add(c), t: c }); }
function select(p, focus = true) { S.solo = focus === 'list' && !!p; if (S.sel) paint(S.sel, false); S.sel = p; if (!p) S.solo = false; else paint(p, !S.solo); if (!ghost) layout();
  $('in').textContent = p ? p.name : 'Every part, pulled apart'; $('it').textContent = p ? p.text : 'Click a part on the watch or in the list. Drag to turn it, scroll or pinch to zoom.'; $('is').textContent = p ? p.spec : `${parts.length} assemblies, 17 jewels, 18,000 vibrations an hour`; $('solo').hidden = !p; soloLabel();
  document.querySelectorAll('#list button').forEach((b, i) => b.setAttribute('aria-current', order[i] === p));
  if (p) { const s = $('side'); if (innerWidth < 900) s.className = focus === 'list' || !s.classList.contains('open') ? 'open peek' : s.className; if (S.solo) focusOn(p); } }
const groups = [...new Set(parts.map(p => p.group))], order = groups.flatMap(g => parts.filter(p => p.group === g));
for (const g of groups) { const h = document.createElement('h3'); h.textContent = g; $('list').append(h); for (const p of parts.filter(q => q.group === g)) { const b = document.createElement('button'); b.textContent = p.name; b.onclick = () => { unghost(); auto = false; tw = null; if (S.e < .5) explode(1); select(p, 'list'); }; $('list').append(b); } }

let down = null, crownDrag = false; const cv = $('c');
cv.addEventListener('pointerdown', e => { auto = false; fly = null; if (tw && !ghost) tw = null; down = [e.clientX, e.clientY]; const p = e.isPrimary && pick(e); if (p && p.name === 'Crown and stem') { crownDrag = true; ctl.enabled = false; cv.setPointerCapture(e.pointerId); } }, true);
cv.addEventListener('pointermove', e => { if (crownDrag) { if (e.movementY) turnCrown(-e.movementY * .035); return; } if (e.buttons || e.pointerType !== 'mouse') { $('tip').hidden = true; return; } const p = pick(e), r = cv.getBoundingClientRect(); cv.style.cursor = p ? (p.name === 'Crown and stem' ? 'ns-resize' : 'pointer') : 'grab'; $('tip').hidden = !p; if (p) { $('tip').textContent = p.name; const x = e.clientX - r.left; $('tip').style.left = Math.min(x, r.width - 190) + 'px'; $('tip').style.top = e.clientY - r.top + 'px'; } });
cv.addEventListener('pointerleave', () => $('tip').hidden = true);
const up = e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 5 && e.type === 'pointerup') { const p = pick(e); if (p || !ghost) select(p, !!p); } down = null; if (crownDrag) { crownDrag = false; ctl.enabled = true; } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('wheel', () => { fly = null; auto = false; }, { passive: true });

// ---------- controls ----------
$('e').oninput = e => { auto = false; tw = null; unghost(); explode(+e.target.value); };
$('views').onclick = e => { const v = e.target.dataset.v; if (!v) return; auto = false; if (v !== 'beat') { unghost(); if (S.solo) { S.solo = false; soloLabel(); layout(); } } views[v](); };
function speed(v) { S.speed = v; document.querySelectorAll('#speeds button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === v)); }
$('speeds').onclick = e => { if (e.target.dataset.s) speed(+e.target.dataset.s); };
$('pull').onclick = () => { S.out = !S.out; if (S.out) { const c = (beatTime + S.off) / 3600 * TAU, t = PI / 12, g = PI / 6; S.k = Math.round((S.rho - c - t) / g) * g + t; } $('pull').setAttribute('aria-pressed', S.out); $('pull').textContent = S.out ? 'Push crown in' : 'Pull crown'; $('tf').textContent = S.out ? 'Hold to set' : 'Hold to wind'; click(.4, 1800); };
for (const [id, s] of [['tf', 1], ['tb', -1]]) { const b = $(id), go2 = () => { S.hold = s; }, stop = () => { S.hold = 0; }; b.onpointerdown = e => { b.setPointerCapture(e.pointerId); go2(); }; b.onpointerup = b.onpointercancel = b.onblur = stop; b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); go2(); } }; b.onkeyup = stop; b.oncontextmenu = e => e.preventDefault(); }
$('now').onclick = () => { S.t = secs(new Date()); S.off = 0; if (S.p <= 0) S.p = .05; speed(1); };
$('snd').onclick = () => { const on = $('snd').getAttribute('aria-pressed') !== 'true'; $('snd').setAttribute('aria-pressed', on); if (on) { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } else ac?.suspend(); };
$('solo').onclick = () => { unghost(); S.solo = !S.solo; soloLabel(); paint(S.sel, !S.solo); layout(); S.solo ? focusOn(S.sel) : go(openView(S.e)); };
$('ptog').onclick = () => { $('side').className = 'open'; }; $('close').onclick = () => { $('side').className = ''; };

// ---------- loop ----------
new ResizeObserver(size).observe($('stage')); size(); select(null);
{ const v = place(still ? 62 : -24, 16, fit(0)); cam.position.copy(v.p); ctl.update(); }
document.fonts?.load('500 20px Jost').then(() => { for (const t of [dialTex, subTex]) t.redraw(); }).catch(() => {});
let last = performance.now(), ui = 0, wait = 0;
if (still) { explode(1); cam.position.copy(openView(1).p); } else auto = true;
function frame(now) { requestAnimationFrame(frame); const dt = Math.max(0, (now - last) / 1000), q = Math.min(dt, .05); last = now;
  if (auto) { wait += q; if (wait > 1.1) { auto = false; tween(1, 2.8); go(openView(1), 2.8); } }
  if (tw) { tw.k = Math.min(1, tw.k + q / tw.s); const k = tw.k * tw.k * (3 - 2 * tw.k); explode(mix(tw.a, tw.b, k)); if (ghost) showOnly(); if (tw.k >= 1) tw = null; }
  if (fly) { fly.k = Math.min(1, fly.k + q / fly.s); const k = fly.k * fly.k * (3 - 2 * fly.k); ctl.target.lerpVectors(fly.ta, fly.tb, k); const a = new T.Spherical().setFromVector3(fly.a.clone().sub(fly.ta)), b = new T.Spherical().setFromVector3(fly.b.clone().sub(fly.tb)); let d = b.theta - a.theta; d -= TAU * Math.round(d / TAU); cam.position.setFromSpherical(new T.Spherical(mix(a.radius, b.radius, k), mix(a.phi, b.phi, k), a.theta + d * k)).add(ctl.target); if (fly.k >= 1) fly = null; }
  mechanism(dt); ctl.update(); R.render(scene, cam);
  if (now - ui > 100) { ui = now; $('load').hidden = true; const s = ((Math.floor(S.t + S.off)) % 43200 + 43200) % 43200, h = Math.floor(s / 3600) || 12, z = n => String(n).padStart(2, '0'); $('clock').textContent = `Hands read ${h}:${z(Math.floor(s / 60) % 60)}${S.p > 0 ? '' : ', stopped: wind it'}`; $('fill').style.width = S.p * 100 + '%'; $('pr').textContent = S.p > 0 ? `${(S.p * 45.5).toFixed(1)} h left` : 'Empty'; } }
if (!window.FILM) requestAnimationFrame(frame); // film/film.js drives the model itself
window.watch = { ESC, lifts, S, spin, parts, explode, go, place, ctl, cam, T, R, scene, root, sun, rim, mat, mechanism, pinionAngle, BR, TH, FO, ES, PA, BA, CW, MI };
