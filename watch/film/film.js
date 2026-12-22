/* 30-second film of the watch. Every frame is a pure function of time, so frames can be rendered in any order.
   film/render.cjs opens the normal page with window.FILM set, loads this file and calls film.frame(t). */
const { T, R, scene, root, sun, rim, mat, S, spin, parts, mechanism, pinionAngle, cam, ESC, BR, TH, FO, ES, PA, BA, CW, MI } = window.watch;
const PI = Math.PI, TAU = PI * 2, D = PI / 180, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const io = t => { t = clamp(t); return t < .5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2; }, out = t => 1 - (1 - clamp(t)) ** 4;
const P = n => { const p = parts.find(q => q.name === n); if (!p) throw Error('no part ' + n); return p; };
const W = 1080, H = 1920;
R.setPixelRatio(1); R.setSize(W, H, false); R.setClearColor(0, 0); scene.background = null; sun.shadow.mapSize.set(2048, 2048);

// ---------- black studio: three light set-ups, switched on one after another ----------
const pm = new T.PMREMGenerator(R), studio = list => { const q = new T.Scene(); q.background = new T.Color(.006, .008, .01); for (const [x, y, z, w, h, k, c] of list) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c || 0xffffff).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); q.add(m); } return pm.fromScene(q, .008).texture; };
const RIMS = [[-9, 1, -5, .7, 12, 26, 0xdcecff], [9, 2, -4, .5, 12, 18, 0xffe2cc]], KEY = [[-7, 5, 5, 1.6, 9, 7, 0xfff2e6], [0, 10, 1, 9, 2.4, 7]], FILL = [[8, 2, 5, 2, 9, 4.5, 0xe2efff], [3, 9, 6, 7, 1.6, 3.4], [0, -9, 3, 10, 3, 1.4, 0xffcdb0]];
const ENV = [studio(RIMS), studio([...RIMS, ...KEY]), studio([...RIMS, ...KEY, ...FILL])];
// a lamp striking: dark, a few stutters, then on
const strike = (t, t0) => t < t0 ? 0 : t > t0 + .3 ? 1 : [1, .15, .8, .1, .55, 1][Math.floor((t - t0) / .05)] ?? 1;
const glowMat = () => new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
const tubes = [-1, 1].map(() => { const m = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 12), glowMat()); scene.add(m); return m; }), halo = new T.Mesh(new T.TorusGeometry(1, .007, 10, 200), glowMat()); scene.add(halo);
const dust = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ color: new T.Color(.5, .56, .6), size: .012, transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, '#fff'); q.addColorStop(.4, '#888'); q.addColorStop(1, '#000'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })() })); { const a = []; let q = 7; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 260; i++) a.push(rnd() - .5, rnd() - .5, rnd() - .5); dust.geometry.setAttribute('position', new T.Float32BufferAttribute(a, 3)); dust.frustumCulled = false; scene.add(dust); }

// Machined metal: lathe-cut grooves that follow each part's own axis, uneven polish, fine grain. Computed from the part's shape, in millimetres.
const FINISH = new Map([[mat.brass, [1, .05, .1]], [mat.gilt, [1, .045, .1]], [mat.balance, [1, .05, .08]], [mat.steel, [1, .035, .1]], [mat.dark, [1, .05, .12]], [mat.case, [1, .006, .07]], [mat.lug, [2, .008, .07]], [mat.brushed, [1, .075, .12]], [mat.bridge, [2, .035, .1]], [mat.plate, [3, .03, .1]], [mat.blue, [2, .02, .1]], [mat.dial, [3, .05, .06]], [mat.sub, [1, .05, .06]]]);
for (const [m, [mode, amp, smear]] of FINISH) { if (!m) continue; m.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;');
  q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vO;uniform mat3 normalMatrix;
float hh(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.7);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float keep(float x){return 1.-smoothstep(.35,1.1,fwidth(x));}`)
  .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
{vec3 k=vO*1.3;float s=vn(k.xy+k.z)*.6+vn(k.xy*3.7+k.z*2.)*.4;roughnessFactor=clamp(roughnessFactor+(s-.45)*${(smear * .7).toFixed(3)},.05,1.);}`)
  .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{vec3 no=normalize(cross(dFdx(vO),dFdy(vO)));float up=step(.6,abs(no.z));float rr=length(vO.xy);vec3 rd=vec3(vO.xy/max(rr,1e-3),0.);vec3 dirO;float cd;float al;
 ${mode === 1 ? 'dirO=mix(vec3(0.,0.,1.),rd,up);cd=mix(vO.z,rr,up);al=atan(vO.y,vO.x)*3.;' : mode === 2 ? 'dirO=mix(vec3(0.,0.,1.),normalize(vec3(1.,.35,0.)),up);cd=dot(vO,dirO);al=dot(vO.xy,vec2(-.33,.94))*.5;' : 'dirO=vec3(1.,0.,0.);cd=vO.x;al=vO.y*18.;'}
 float g1=(vn(vec2(cd*18.,al))-.5)*keep(cd*18.)+(vn(vec2(cd*55.,al*1.7))-.5)*.8*keep(cd*55.);normal=normalize(normal+normalize(normalMatrix*dirO)*g1*${(amp * 2).toFixed(3)});}`); }; m.customProgramCacheKey = () => 'f' + mode + amp + smear; m.needsUpdate = true; }
mat.glass.envMapIntensity = 1.6; mat.ruby.envMapIntensity = 1.6;
// the film's own colourway: black strap, steel hands
root.traverse(o => { if (o.material?.map === mat.leather.map) { o.material.color.set(0x3a3a3c); o.material.roughness = .5; } });
const satin = new T.MeshStandardMaterial({ color: 0xf2f4f5, roughness: .38, metalness: .45, emissive: 0xffffff, emissiveIntensity: .035 });
for (const n of ['Hour hand', 'Minute hand', 'Small seconds hand']) parts.find(p => p.name === n).g.traverse(o => { if (o.isMesh) o.material = satin; });
parts.find(p => p.name === 'Dial').g.traverse(o => { if (o.isMesh && o.material === mat.case) o.material = satin; });
mat.dial.envMapIntensity = mat.sub.envMapIntensity = .55; mat.glass.opacity = .06;

// ---------- lens: motion-blur accumulation, depth of field, bloom, grade ----------
const rt = (w, h, o = {}) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, ...o });
const main = rt(W, H, { samples: 4 }); main.depthTexture = new T.DepthTexture(W, H, T.UnsignedIntType);
const acc = rt(W, H, { depthBuffer: false }), soft = rt(W / 2, H / 2, { depthBuffer: false }), b1 = rt(W / 4, H / 4, { depthBuffer: false }), b2 = rt(W / 4, H / 4, { depthBuffer: false });
const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; qs.add(quad);
const pass = (fs, u, o = {}) => new T.ShaderMaterial({ uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])), vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;' + fs, depthTest: false, depthWrite: false, toneMapped: false, ...o });
const add = pass('uniform sampler2D a;uniform float k;void main(){gl_FragColor=min(texture2D(a,v),vec4(9.))*k;}', { a: main.texture, k: 1 }, { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor, transparent: true });
const COC = 'uniform sampler2D d;uniform float n,f,zf,ap;float lin(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*n*f/(f+n-z*(f-n));}float coc(float z){return clamp(ap*(1./zf-1./z)*zf,-1.,1.)*26.;}';
const dof = pass(COC + `uniform sampler2D a;uniform vec2 px;void main(){float zc=lin(v),cc=abs(coc(zc));vec4 s=texture2D(a,v);float w=1.;
 for(int i=1;i<72;i++){float fi=float(i),r=sqrt(fi/72.)*26.,t=fi*2.39996;vec2 q=v+vec2(cos(t),sin(t))*r*px;float z=lin(q),c=abs(coc(z));if(z>zc)c=min(c,cc);float k=smoothstep(r-2.,r+1.,c);s+=texture2D(a,q)*k;w+=k;}gl_FragColor=s/w;}`, { a: acc.texture, d: main.depthTexture, n: 1, f: 2000, zf: 50, ap: 1, px: new T.Vector2(2 / W, 2 / H) });
const bright = pass('uniform sampler2D a;void main(){vec3 c=texture2D(a,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.4,5.,l),1.);}', { a: soft.texture });
const blur = pass('uniform sampler2D a;uniform vec2 s;void main(){vec4 c=vec4(0.);float w=0.;for(int i=-12;i<=12;i++){float k=exp(-float(i*i)/52.);c+=texture2D(a,v+s*float(i))*k;w+=k;}gl_FragColor=c/w;}', { a: b1.texture, s: new T.Vector2() });
const grade = pass(COC + `uniform sampler2D a,b,g;uniform float ex,seed,fade,glow;uniform vec3 c0,c1;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){float c=abs(coc(lin(v)));vec4 sb=vec4(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)sb+=texture2D(b,v+vec2(float(i)*1.5/540.,float(j)*1.5/960.))*(i==0?2.:1.)*(j==0?2.:1.)/16.;vec4 s=mix(texture2D(a,v),sb,smoothstep(.6,2.2,c));vec2 q=(v-vec2(.5,.52))*vec2(.8,1.);vec3 bg=mix(c1,c0,smoothstep(.02,.62,length(q)))*(1.+glow);
 vec3 o=s.rgb+bg*(1.-clamp(s.a,0.,1.))+texture2D(g,v).rgb*.3;o*=ex*(1.-.55*smoothstep(.35,.85,length(q)));o=aces(o);o=pow(o,vec3(1./2.2));o=mix(o,o*o*(3.-2.*o),.5);{float y=dot(o,vec3(.3,.59,.11)),ruby=smoothstep(.18,.5,o.r-max(o.g,o.b));o=mix(vec3(y)*vec3(.985,1.,1.02),o,mix(.3,.9,ruby));}o+=(h(v*1000.)-.5)*.022;gl_FragColor=vec4(o*fade,1.);}`,
  { a: acc.texture, b: soft.texture, g: b2.texture, d: main.depthTexture, n: 1, f: 2000, zf: 50, ap: 1, ex: .8, seed: 0, fade: 1, glow: 0, c0: new T.Color(0, 0, 0), c1: new T.Color(.0035, .005, .006) });
const draw = (m, to, clear = true) => { quad.material = m; R.setRenderTarget(to); R.autoClear = clear; if (clear) R.clear(); R.render(qs, qc); R.autoClear = true; };

// ---------- helpers for posing ----------
const T0 = 10 * 3600 + 8 * 60 + 34; // hands start near ten past ten
const v3 = (x, y, z) => new T.Vector3(x, y, z);
const sph = (az, el, d, t) => v3(Math.sin(az * D) * Math.cos(el * D), Math.sin(el * D), Math.cos(az * D) * Math.cos(el * D)).multiplyScalar(d).add(t);
const look = (pos, tgt, o = {}) => ({ pos, tgt, fov: 26, ap: .9, light: 60, ...o });
const show = names => parts.forEach(p => { p.g.visible = !names || names.includes(p.name); p.g.position.set(0, 0, 0); p.g.quaternion.identity(); });
const veil = (m, o) => { const on = o < 1; if (m.transparent !== on) { m.transparent = on; m.needsUpdate = true; } m.opacity = o; m.depthWrite = !on; };
const beats = b => { S.t = b / 5; }; // place the train at an exact beat
const BASE = Math.round(T0 * 5 / 2) * 2;
const strapOff = p => p.group === 'Strap' ? p.off.clone().multiply(v3(0, 0, 0)).add(v3(0, p.name === 'Strap, hole side' ? -240 : 240, -30)) : p.off;
const order = [...parts].sort((a, b) => Math.abs(b.off.z - 22) - Math.abs(a.off.z - 22)), rank = new Map(order.map((p, i) => [p, i / (parts.length - 1)]));
// Each part tumbles about its own middle
root.updateMatrixWorld(true); parts.forEach((p, i) => { const b = new T.Box3(); p.g.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.updateMatrixWorld(true); p.mid = b.setFromObject(p.g).getCenter(new T.Vector3()); const f = k => (i * k) % 1; p.ang = i * 2.39996; p.rad = 12 + 27 * f(.618) + (p.group === 'Case' || p.group === 'Strap' ? 20 : 0); p.zz = (f(.7548) - .5) * 125; p.axis = v3(f(.33) - .5, f(.77) - .5, f(.51) - .5).normalize(); p.w = 1.6 + 2.4 * f(.29); });
const Q = new T.Quaternion(), pin = (p, pos, spinA) => { Q.setFromAxisAngle(p.axis, spinA); p.g.quaternion.copy(Q); p.g.position.copy(p.mid).applyQuaternion(Q).negate().add(p.mid).add(pos); };
// assembled -> burst into a slow swarm -> snap into the ordered stack
function burst(t) { const boom = t - 5.55; for (const p of parts) { const r = rank.get(p), a = 1 - (1 - clamp((boom - r * .1) / .75)) ** 5, back = io(clamp((t - 7.75 - (1 - r) * .4) / .75)), th = p.ang + boom * .35, sw = v3(Math.cos(th) * p.rad, Math.sin(th) * p.rad, p.zz).multiplyScalar(1 + Math.max(0, boom) * .05).sub(p.mid.clone().multiplyScalar(.8)), pos = sw.multiplyScalar(a).lerp(strapOff(p), back); p.g.visible = true; pin(p, pos, (a * 2.4 + Math.max(0, boom) * p.w * .42) * (1 - back)); } }
// ordered stack -> helix -> assembled, inside parts first
function vortex(t) { for (const p of parts) { const r = 1 - rank.get(p), t0 = 25 + r * 1.75, k = clamp((t - t0) / .95), e = k * k * k * (k * (6 * k - 15) + 10), a = (1 - e) * TAU * 1.15 * ss(24.8, 25.7, t), sw = ss(24.8, 25.7, t) * (1 - e), o = strapOff(p).clone().multiplyScalar(p.group === 'Strap' ? .75 : 1).multiplyScalar(1 - e), rad = (24 + p.rad * .5) * sw; p.g.visible = true; const th = p.ang + (t - 24.8) * 3.2; pin(p, v3(o.x * Math.cos(a) - o.y * Math.sin(a) + rad * Math.cos(th), o.x * Math.sin(a) + o.y * Math.cos(a) + rad * Math.sin(th), o.z), sw * p.w * 2.2 * ss(24.8, 26, t) * (1 + (t - 24.8) * .5)); } }
const shake = (t, t0, k) => t < t0 ? 0 : Math.exp(-(t - t0) * 7) * k;
const at = (x, y, z) => root.localToWorld(v3(x, y, z));

// ---------- the shots ----------
const TRAIN = ['Mainspring barrel', 'Barrel cover', 'Barrel arbor', 'Centre wheel', 'Third wheel', 'Fourth wheel', 'Escape wheel'];
const shots = [
  { t0: 0, t1: 1.7, name: 'edge of light', n: 3,
    pose(u, t) { root.rotation.set(0, 0, 0); show(null); S.t = T0 + t; const c = v3(mix(15, 13, u), mix(-3, 5, u), 0); return look(sph(mix(74, 58, u), mix(8, 20, u), mix(66, 58, u), c), c, { ap: 1.8, light: 30, sun: 0, set: 0, env: mix(-1.5, .5, ss(0, 1, u)), ei: strike(t, .25) * mix(.7, 1.3, u), ex: 1 }); } },
  { t0: 1.7, t1: 3.4, name: 'dial macro', n: 3, whip: 1,
    pose(u, t) { root.rotation.set(0, 0, 0); show(null); P('Sapphire crystal').g.visible = false; S.t = T0 + t; const e = ss(-.2, 1.2, u), tg = v3(mix(-3, 1, e), mix(-10, -5.4, e), 1.9); return look(tg.clone().add(v3(mix(-9, 7, e), mix(-15, -17, e), mix(7, 15, e))), tg, { ap: mix(3, 2.2, e), light: 26, sun: .5, set: t < 2.15 ? 0 : 1, env: mix(-1.2, .9, u), ei: t < 2.15 ? 1.2 : strike(t, 2.15), ex: .6 }); } },
  { t0: 3.4, t1: 5.2, name: 'hero', n: 4,
    pose(u, t) { root.rotation.set(0, 0, 0); show(null); S.t = T0 + t; const e = out(u * .95); return look(sph(mix(-250, 0, e), mix(-14, 7, e), mix(120, 232, e), v3(0, 0, 0)), v3(0, 0, 0), { ap: .7, set: t < 4 ? 0 : t < 4.35 ? 1 : 2, ei: t < 4 ? 1.2 : t < 4.35 ? strike(t, 4) : 1, sun: t < 4 ? 0 : .8, halo: strike(t, 3.95), env: mix(-.6, .5, u), ex: .9 }); }, },
  { t0: 5.2, t1: 11.2, name: 'explode', n: 5,
    pose(u, t) { S.t = T0 + t; burst(t); root.rotation.set(-PI / 2 * io((t - 7.5) / 1.3), 0, 0); const wind = 1 - .1 * ss(5.2, 5.53, t), b = t - 5.55, dive = ss(5.6, 6.5, t) * (1 - ss(7.5, 8.6, t)), ord = ss(7.6, 8.7, t), sk = shake(t, 5.55, 1), c = v3(Math.sin(t * 91) * 3 * sk, mix(0, 6, ord) + Math.cos(t * 77) * 3 * sk, 0);
      const az = b < 0 ? 0 : 150 * ss(0, 3.1, b) + 26 * ss(3, 5.6, b) - 114; return look(sph(b < 0 ? 0 : mix(0, az + 114, 1), mix(7, 15, ord) + dive * 14, mix(232 * wind, 405, Math.max(ss(5.55, 5.8, t) * .25, ord)) - dive * 118, c), c, { ap: mix(.7, .5, ord) + dive * .75, light: 95, set: 2, sun: .9, halo: strike(t, 0) * (b < 0 ? 1 : 1 + 7 * Math.exp(-b * 9)) * (1 - ss(6, 6.6, t)), tubes: strike(t, 8.55), env: mix(.5, 3.4, u), ex: .95 + sk * .9 }); } },
  { t0: 11.2, t1: 12.9, name: 'winding', n: 6, whip: 1,
    pose(u, t) { root.rotation.set(PI / 2, 0, 0); show(['Barrel arbor', 'Mainspring barrel', 'Barrel cover', 'Ratchet wheel', 'Crown wheel', 'Click and click spring', 'Winding pinion', 'Sliding pinion', 'Crown and stem']); S.t = T0 + t; S.p = mix(.88, .99, ss(-.15, 1.1, u)); const c = v3(mix(9.5, 6.5, u), 3.6, mix(2.4, 3.6, u)); return look(sph(mix(74, 40, u), mix(24, 42, u), mix(62, 72, u), c), c, { ap: 1.5, light: 30, env: mix(2, 3.2, u), ex: .9 }); } },
  { t0: 12.9, t1: 14.3, name: 'mainspring', n: 6, whip: 1,
    pose(u, t) { root.rotation.set(PI / 2, 0, 0); show(['Mainspring barrel', 'Mainspring', 'Barrel arbor']); S.t = T0 + t; S.p = ss(.04, .92, u); const c = v3(BR[0], 2, BR[1]); return look(sph(mix(-30, 25, u), mix(66, 44, u), mix(72, 62, u), c), c, { ap: 1.3, light: 22, env: mix(-.5, 1.4, u), ex: .95 }); }, },
  { t0: 14.3, t1: 17.8, name: 'gear train', n: 4, whip: 1,
    pose(u, t) { root.rotation.set(PI / 2, 0, 0); show(TRAIN); S.p = .8; S.t = T0 + (t - 14.3) * 6; const e = ss(-.05, 1.02, u), path = new T.CatmullRomCurve3([v3(BR[0], 3, BR[1]), v3(1, 3, 1), v3(1.6, 3, -4), v3(-1.6, 3, -7.4)]), c = path.getPoint(e); c.z += 1; return look(sph(mix(38, -28, e), mix(40, 54, e), mix(74, 50, e), c), c, { ap: 1.7, light: 26, env: mix(.4, 2.6, u), ex: .9 }); } },
  { t0: 17.8, t1: 21.9, name: 'escapement', n: 4, whip: 1, fastFrom: 20.9,
    pose(u, t) { root.rotation.set(PI / 2, 0, 0); show(['Fourth wheel', 'Escape wheel', 'Pallet fork', 'Balance wheel', 'Hairspring']); const s = t - 17.8;
      // dwell on two beats, then let it run at true speed
      const go = [[0, -.42], [.55, -.06], [1.55, .055], [2.05, .945], [2.85, 1.055], [3.1, 1.6]]; let b; if (s >= 3.1) { const r = s - 3.1; b = 1.6 + r * 5 - 2.4 * (1 - Math.exp(-r / .5)) * .5; } else { let i = 0; while (s > go[i + 1][0]) i++; const [a0, v0] = go[i], [a1, v1] = go[i + 1]; b = mix(v0, v1, (s - a0) / (a1 - a0)); }
      beats(BASE + b); const e = ss(0, 1, u), c = v3(PA[0] + .2, 2, PA[1] - .1); return look(sph(mix(-22, 14, e), mix(74, 60, e), mix(31, 40, e), c), c, { ap: 1.3, light: 16, env: mix(-.4, 1.4, u), ex: .92, veil: .3 }); } },
  { t0: 21.9, t1: 23.4, name: 'balance', n: 12, whip: 1,
    pose(u, t) { root.rotation.set(PI / 2, 0, 0); show(['Mainplate', ...TRAIN, 'Pallet fork', 'Balance wheel', 'Hairspring']); S.t = (BASE + 10) / 5 + (t - 21.9); const c = v3(BA[0] + .5, 4.8, BA[1]); return look(sph(mix(-118, -52, u), mix(17, 34, u), mix(38, 52, u), c), c, { ap: 2.4, light: 24, env: mix(1, 2.8, u), ex: .9 }); }, },
  { t0: 23.4, t1: 24.8, name: 'hands', n: 9, whip: 1,
    pose(u, t) { root.rotation.set(-PI / 2, 0, 0); show(['Mainplate', 'Hour wheel', 'Minute wheel and pinion', 'Cannon pinion', 'Setting wheel', 'Setting bridge', 'Setting lever and yoke', 'Hour hand', 'Minute hand', 'Centre wheel']); S.t = T0 + (u * 1.02) * 2.5 * 3600; const c = v3(.6, 1, -1.5); return look(sph(mix(-38, 22, u), mix(36, 58, u), mix(76, 96, u), c), c, { ap: 1.2, light: 26, env: mix(-.6, 1.6, u), ex: .88 }); }, },
  { t0: 24.8, t1: 28.25, name: 'assemble', n: 6,
    pose(u, t) { S.t = T0 + t; vortex(t); root.rotation.set(-PI / 2 * (1 - io((t - 26.1) / 1.7)), 0, 0); const k = 1 - ss(25, 27.6, t), sk = shake(t, 27.7, 1), dv = Math.sin(PI * clamp((t - 25) / 2.3)), c = v3(Math.sin(t * 83) * 2.4 * sk, mix(0, 6, k) + Math.cos(t * 71) * 2.4 * sk, 0); return look(sph(mix(-420, 0, 1 - (1 - clamp(u / .97)) ** 2.4), mix(5, 16, k) + dv * 12, mix(214, 405, k) - dv * 70, c), c, { ap: .55 + dv * .5, light: 95, set: 2, sun: .9, tubes: 1 - ss(25.4, 26, t), halo: strike(t, 27.7) * (1 + 6 * shake(t, 27.7, 1)), env: mix(3, 6.78, u), ex: .95 + sk * .8 }); } },
  { t0: 28.25, t1: 30.01, name: 'final', n: 2,
    pose(u, t) { root.rotation.set(0, 0, 0); show(null); S.t = T0 + t; const c = v3(0, mix(0, 4, ss(0, .7, u)), 0); return look(sph(mix(0, 12, ss(-.2, 1.3, u)), mix(5, 8, u), mix(214, 230, out(u)), c), c, { ap: .5, set: 2, sun: .8, halo: 1, env: mix(.5, 1.6, u), ex: .9, fade: 1 - ss(.92, 1, u) }); }, },
];
function pose(t) {
  const s = shots.find(q => t < q.t1) || shots.at(-1), u = (t - s.t0) / (s.t1 - s.t0);
  S.speed = 0; S.hold = 0; S.out = false; S.pull = 0; S.off = 0; S.amp = 270; S.p = .8;
  const L = s.pose(u, t); mechanism(0); S.rho = pinionAngle(); S.gap = 0; mechanism(0);
  if (s.whip) { const a = Math.exp(-(t - s.t0) * 13), b = Math.exp(-(s.t1 - t) * 13), d = L.pos.clone().sub(L.tgt).applyAxisAngle(v3(0, 1, 0), (b - a) * 1.15).multiplyScalar(1 + a * .9 - b * .45); L.pos = d.add(L.tgt); L.roll = (a - b) * .35; }
  const vl = L.veil ?? 1; veil(mat.balance, vl); veil(mat.hair, vl === 1 ? 1 : .22); veil(mat.roller, vl === 1 ? 1 : .3);
  cam.fov = L.fov; cam.aspect = W / H; const d = L.pos.distanceTo(L.tgt); cam.near = Math.max(.5, d * .08); cam.far = d * 4 + 200; cam.position.copy(L.pos); cam.up.set(Math.sin(L.roll || 0), Math.cos(L.roll || 0), 0); cam.lookAt(L.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  scene.environment = ENV[L.set ?? 2]; scene.environmentRotation.set(0, L.env || 0, 0); scene.environmentIntensity = L.ei ?? 1; sun.intensity = .75 * (L.sun ?? 1);
  const l = L.light, right = v3(1, 0, 0).applyQuaternion(cam.quaternion), upv = v3(0, 1, 0).applyQuaternion(cam.quaternion), back = L.pos.clone().sub(L.tgt).normalize();
  sun.target.position.copy(L.tgt); sun.position.copy(L.tgt).addScaledVector(right, -l * 1.1).addScaledVector(upv, l * 1.7).addScaledVector(back, l * .9); Object.assign(sun.shadow.camera, { left: -l, right: l, top: l, bottom: -l, near: .1, far: l * 5 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = l * .0009; sun.target.updateMatrixWorld(); if (!sun.target.parent) scene.add(sun.target);
  rim.position.copy(L.tgt).addScaledVector(right, l).addScaledVector(upv, l * .4).addScaledVector(back, -l * 1.4); rim.target.position.copy(L.tgt); rim.target.updateMatrixWorld(); if (!rim.target.parent) scene.add(rim.target); rim.intensity = L.set === 0 ? 0 : 1.6;
  const hw = d * Math.tan(L.fov * D / 2) * W / H; tubes.forEach((m, i) => { const k = L.tubes || 0; m.visible = k > 0; m.material.color.setRGB(2.6 * k, 2.8 * k, 3 * k); m.scale.set(hw * .006, d * .62, hw * .006); m.position.copy(L.tgt).addScaledVector(back, -d * .35).addScaledVector(right, (i ? 1 : -1) * hw * 1.2); m.quaternion.copy(cam.quaternion); });
  { const k = L.halo || 0; halo.visible = k > 0; halo.material.color.setRGB(2.4 * k, 2.4 * k, 2.4 * k); halo.scale.setScalar(29.5); halo.position.copy(L.tgt).addScaledVector(back, -34); halo.quaternion.copy(cam.quaternion); }
  dust.position.copy(L.tgt).add(v3(0, t * d * .006, 0)); dust.scale.set(hw * 3.2, hw * 5, hw * 4); dust.rotation.y = t * .05; dust.material.size = hw * .011;
  root.updateMatrixWorld(true); return { s, L, d };
}

const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');

// ---------- one frame ----------
function frame(t, quick = false) {
  const s0 = shots.find(q => t < q.t1) || shots.at(-1), n = quick ? 1 : s0.whip && (t - s0.t0 < .22 || s0.t1 - t < .22) || t > (s0.fastFrom ?? 99) ? Math.max(12, s0.n) : /explode|assemble/.test(s0.name) && (Math.abs(t - 5.8) < .3 || Math.abs(t - 8.3) < .45 || t > 25.4) && t < 28 ? 9 : s0.n, FPS = 30, sh = .55 / FPS;
  R.setRenderTarget(acc); R.clear(); let r;
  const steps = Array.from({ length: n }, (_, i) => n === 1 ? 0 : (i / (n - 1) - .5) * sh).sort((a, b) => Math.abs(b) - Math.abs(a));
  for (const [i, o] of steps.entries()) { const tt = clamp(t + o, s0.t0, s0.t1 - 1e-4); r = pose(tt); const j = [[0, 0], [.25, -.25], [-.25, .25], [.3, .2], [-.3, -.2], [.1, .35], [-.1, -.35], [.35, -.05], [-.35, .05]][i % 9]; cam.setViewOffset(W, H, j[0], j[1], W, H); sun.shadow.autoUpdate = true; R.setRenderTarget(main); R.toneMapping = T.NoToneMapping; R.clear(); R.render(scene, cam); add.uniforms.k.value = 1 / n; add.uniforms.a.value = main.texture; draw(add, acc, false); cam.clearViewOffset(); }
  for (const m of [dof, grade]) { const q = m.uniforms; q.n.value = cam.near; q.f.value = cam.far; q.zf.value = r.d; q.ap.value = r.L.ap; }
  draw(dof, soft); draw(bright, b1); for (let i = 0; i < 2; i++) { blur.uniforms.a.value = b1.texture; blur.uniforms.s.value.set(4 * (1 + i) / W, 0); draw(blur, b2); blur.uniforms.a.value = b2.texture; blur.uniforms.s.value.set(0, 4 * (1 + i) / H); draw(blur, i ? soft2 : b1); } blur.uniforms.a.value = soft2.texture; blur.uniforms.s.value.set(1e-6, 0); draw(blur, b2);
  Object.assign(grade.uniforms.ex, { value: (r.L.ex ?? .9) * .82 }); grade.uniforms.fade.value = r.L.fade ?? 1; grade.uniforms.glow.value = r.L.glow || 0; grade.uniforms.seed.value = (t * 97.3) % 10; draw(grade, null);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(R.domElement, 0, 0); const fd = r.L.fade ?? 1; if (fd < 1) { g.globalAlpha = 1 - fd; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  return new Promise(ok => cv.toBlob(ok, 'image/jpeg', .95));
}
const soft2 = rt(W / 4, H / 4, { depthBuffer: false });
window.film = { frame, shots, length: 30, fps: 30 };
