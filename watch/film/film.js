/* 40-second film of the watch. Every frame is a pure function of time, so frames can be rendered in any order.
   film/render.cjs opens the normal page with window.FILM set, loads this file and calls film.frame(t). */
const { T, R, scene, root, sun, rim, mat, S, spin, parts, mechanism, pinionAngle, cam, ESC, BR, TH, FO, ES, PA, BA, CW, MI } = window.watch;
const PI = Math.PI, TAU = PI * 2, D = PI / 180, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const io = t => { t = clamp(t); return t < .5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2; }, out = t => 1 - (1 - clamp(t)) ** 4;
const P = n => { const p = parts.find(q => q.name === n); if (!p) throw Error('no part ' + n); return p; };
const W = window.FILM_W || 1080, H = W * 16 / 9;
R.setPixelRatio(1); R.setSize(W, H, false); R.setClearColor(0, 0); scene.background = null; sun.shadow.mapSize.set(2048, 2048);

// ---------- black studio: soft boxes that fade towards their edges, as real ones do ----------
const studio = list => { const q = new T.Scene(); q.background = new T.Color(.014, .016, .018); for (const [x, y, z, w, h, k, c, soft = .8] of list) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, blending: T.AdditiveBlending, depthWrite: false, uniforms: { c: { value: new T.Color(c || 0xffffff).multiplyScalar(k) }, s: { value: soft } }, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform vec3 c;uniform float s;void main(){vec2 e=1.-smoothstep(vec2(1.-s),vec2(1.),abs(v));gl_FragColor=vec4(c*e.x*e.y,1.);}' })); m.position.set(x, y, z); m.lookAt(0, 0, 0); q.add(m); }
  const cube = new T.WebGLCubeRenderTarget(512, { type: T.HalfFloatType }); new T.CubeCamera(.1, 100, cube).update(R, q); return new T.PMREMGenerator(R).fromCubemap(cube.texture).texture; };
const ROOM = [[-4, 9, -5, .5, 7, 2.2, 0xffffff, .5], [4.5, 9, -3, .4, 6, 1.6, 0xffffff, .5], [-9, -2, 2, 2, 2, .7, 0xffe2c8, .9], [9, -4, 1, 2.5, 1.2, .6, 0xdfeaff, .9], [3, -7, 7, 5, .5, .7, 0xffffff, .6], [-6, 7, 5, .35, 5, 2.4, 0xffffff, .4], [6, 6, 7, 3, .4, 1.3, 0xffffff, .5], [0, 0, -10, 9, 1.2, .5, 0xe8f0ff, 1], [-2, 8, 7, 1.2, 1.2, 1.6, 0xffffff, .6]], RIMS = [[-9, 2, -5, 1.6, 13, 17, 0xe4eeff, 1], [9, 3, -4, 1.2, 13, 12, 0xffeedd, 1]], TOP = [[0, 10, 1.5, 11, 4.5, 6.5, 0xffffff, 1], [-7.5, 4, 6, 3.4, 10, 4.6, 0xfff5ea, 1]], FILL = [[8, 1, 6, 4, 9, 2.1, 0xe6f0ff, 1], [0, -9, 4, 10, 4, .9, 0xffdcc4, 1], [1, 5, 10, 5, 2.6, 1.5, 0xffffff, 1]];
const ENV = [studio(RIMS), studio([...RIMS, ...TOP, ...ROOM]), studio([...RIMS, ...TOP, ...FILL, ...ROOM]), studio([...RIMS, ...TOP, ...FILL, ...ROOM, [-3.2, 2.6, 9, 3.4, 5, 3.4, 0xffffff, 1], [4.5, -2, 9, 1.6, 6, 1.6, 0xe8f0ff, 1]])];
const dust = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ color: new T.Color(.5, .56, .6), size: .012, transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, '#fff'); q.addColorStop(.4, '#888'); q.addColorStop(1, '#000'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })() })); { const a = []; let q = 7; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 260; i++) a.push(rnd() - .5, rnd() - .5, rnd() - .5); dust.geometry.setAttribute('position', new T.Float32BufferAttribute(a, 3)); dust.frustumCulled = false; scene.add(dust); }

// Machined metal, computed in millimetres from each part's shape. The finish decides which way the grooves run, and the grooves stretch every
// reflection across them, which is what makes brushed, sunburst, striped and circular-grained steel look the way they do. Rounded edges stay mirror polished.
// kinds: 1 turned round the axis, 2 Geneva stripes, 3 perlage, 4 sunburst, 5 straight brushing
const FINISH = new Map([[mat.brass, [1, .62, .27, .01, .34]], [mat.gilt, [1, .45, .24, .006, .16]], [mat.balance, [1, .45, .18, .005, .14]], [mat.steel, [1, .55, .22, .007, .2]], [mat.dark, [5, .5, .26, .008, .25]], [mat.case, [1, .1, .1, .002, .06]], [mat.lug, [5, .15, .12, .003, .08]], [mat.brushed, [1, .7, .3, .012, .35]], [mat.bridge, [2, .6, .26, .01, .42]], [mat.plate, [3, .45, .28, .012, .42]], [mat.blue, [1, .3, .14, .003, .14]], [mat.dial, [4, .8, .36, .006, .16]], [mat.sub, [1, .82, .34, .02, .3]]]);
for (const [m, [mode, aniso, rough, amp, cutm]] of FINISH) { if (!m) continue; m.anisotropy = aniso; m.roughness = rough; if (mode === 2 || mode === 3) m.map = null; m.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO,vN0;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vN0=normal;');
  q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vO,vN0;uniform mat3 normalMatrix;vec3 dirO;float edge,shade,marks;vec2 gv;
float hh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float keep(float x){return 1.-smoothstep(.35,1.1,fwidth(x));}
void finish(){vec3 n=normalize(vN0);float az=abs(n.z),up=step(.7,az);edge=smoothstep(.1,.3,az)*(1.-smoothstep(.93,.99,az));shade=1.;float rr=length(vO.xy);vec2 rd=vO.xy/max(rr,1e-3),d=rd;float cd=rr,al=atan(vO.y,vO.x)*3.;
${{ 1: '',
  2: 'vec2 ax=normalize(vec2(1.,.35));float s=dot(vO.xy,ax)/1.7,k=fract(s);float a=mix(-.3,.3,k);d=vec2(ax.x*cos(a)-ax.y*sin(a),ax.x*sin(a)+ax.y*cos(a));d=vec2(-d.y,d.x);{float w=(k-.5)*1.7,lg=dot(vO.xy,vec2(-ax.y,ax.x));cd=lg+w*w*.28+w*.12;al=w*.5+floor(s)*9.;}shade=(1.-.42*(1.-smoothstep(0.,.03,k)))*mix(.86,1.06,k);',
  3: 'vec2 c0=vO.xy/1.05,cb=floor(c0),b=vec2(0.);float hit=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=cb+vec2(float(x),float(y))+.5,q=c0-c;q.x+=mod(c.y-.5,2.)*.5-.25;float l=length(q);if(l<.74){b=q;hit=l;}}d=normalize(b+1e-4);cd=hit*1.05;al=atan(b.y,b.x)*2.+dot(floor(c0),vec2(3.,7.));shade=(1.-.5*smoothstep(.69,.74,hit))*(1.-.35*smoothstep(.09,.0,hit));',
  4: 'd=vec2(-rd.y,rd.x);cd=atan(vO.y,vO.x)*rr*1.4;al=rr*.25;',
  5: 'd=normalize(vec2(1.,.35));cd=dot(vO.xy,d);al=dot(vO.xy,vec2(-d.y,d.x))*.4;' }[mode]}
dirO=mix(vec3(0.,0.,1.),vec3(d,0.),up);gv=mix(vec2(vO.z,atan(vO.y,vO.x)*3.),vec2(cd,al),up);}`)
  .replace('#include <map_fragment>', `#include <map_fragment>\nfinish();{float a=gv.x,b=gv.y;marks=(vn(vec2(a*17.,b*.7))-.5)*.28*keep(a*17.)+(vn(vec2(a*52.,b*1.1))-.5)*.75*keep(a*52.)+(vn(vec2(a*120.,b*1.7))-.5)*keep(a*120.);
 float hair=0.;for(int i=0;i<3;i++){float t=float(i)*1.9+.6;vec2 q=mat2(cos(t),-sin(t),sin(t),cos(t))*(vO.xy+vO.z*.7);float k=vn(vec2(q.x*9.+vn(q*.4)*3.,q.y*.35+float(i)*17.));hair+=smoothstep(.965,.995,k)*keep(q.x*9.);}
 diffuseColor.rgb*=mix(shade*(1.+marks*${cutm.toFixed(2)}),1.,edge)*(1.+hair*.1*(1.-edge));marks+=hair*.5;}`)
  .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
{float s=vn(vO.xy*1.1+vO.z)*.6+vn(vO.xy*4.3+vO.z*2.)*.4,spot=smoothstep(.55,.9,vn(vO.xy*.55+3.)*.6+vn(vO.xy*2.7)*.4);roughnessFactor=mix(clamp(roughnessFactor*(1.+(s-.5)*.12+marks*.55+spot*.12),.05,1.),.08,edge);}`)
  .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{float g1=(vn(vec2(gv.x*16.,gv.y))-.5)*keep(gv.x*16.)+(vn(vec2(gv.x*48.,gv.y*1.7))-.5)*keep(gv.x*48.);normal=normalize(normal+normalize(normalMatrix*dirO)*(g1+marks*.5)*(1.-edge)*${(amp * 2).toFixed(4)});}`)
  .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
#ifdef USE_ANISOTROPY
{vec3 q=normalMatrix*dirO;q-=normal*dot(q,normal);float l=length(q);if(l>.05){q/=l;float an=${aniso.toFixed(2)}*(1.-edge);material.anisotropyT=q;material.anisotropyB=normalize(cross(normal,q));material.anisotropy=an;material.alphaT=mix(pow2(material.roughness),1.,pow2(an));}}
#endif`); }; m.customProgramCacheKey = () => 'h' + mode + aniso + amp + cutm; m.needsUpdate = true; }
mat.glass.envMapIntensity = 1.2; mat.ruby.envMapIntensity = 2.4; mat.ruby.color.set(0x7d0620); mat.ruby.roughness = .03; mat.ruby.emissive.set(0xa3052c); mat.ruby.emissiveIntensity = 1; mat.ruby.ior = 1.76;
mat.ruby.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{float f=1.-abs(dot(normalize(vViewPosition),normal));vec3 rf=refract(-normalize(vViewPosition),normal,.57);float g=.5+.5*sin(dot(rf,vec3(9.,13.,7.))+dot(vO,vec3(3.1,2.3,4.7)));totalEmissiveRadiance*=.05+.3*g*g+.5*f*f*f;}'); }; mat.hair.color.set(0x7f9bd0); mat.thread.color.set(0xb9b4aa);
mat.brass.color.set(0xd8b26a); mat.gilt.color.set(0xd9a87c); mat.balance.color.set(0xdcb183); mat.blue.color.set(0x2c4f8e); mat.spring.color.set(0x8fa6d2); mat.spring.roughness = .2;
// the film's own colourway: black strap, steel hands
root.traverse(o => { if (o.material?.map === mat.leather.map) { o.material.color.set(0x35312f); o.material.roughness = .52; o.material.bumpScale = 2.2; } });
// steel hands and markers, polished but bright enough to read against the dial
const satin = new T.MeshPhysicalMaterial({ color: 0xf4f5f6, roughness: .2, metalness: .85, envMapIntensity: 1.7, emissive: 0xdfe6ee, emissiveIntensity: .05 });
for (const n of ['Hour hand', 'Minute hand', 'Small seconds hand']) P(n).g.traverse(o => { if (o.isMesh) o.material = satin; });
P('Dial').g.traverse(o => { if (o.isMesh && o.material === mat.case) o.material = satin; });
mat.dial.envMapIntensity = 1.5; mat.sub.envMapIntensity = 1.2; mat.glass.color.set(0x0c0e10); mat.glass.opacity = .09; mat.glass.envMapIntensity = 3; mat.spring.envMapIntensity = mat.hair.envMapIntensity = 2.6;

// ---------- lens: motion-blur accumulation, depth of field, bloom, grade ----------
const rt = (w, h, o = {}) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, ...o });
const main = rt(W, H, { samples: 4 }); main.depthTexture = new T.DepthTexture(W, H, T.UnsignedIntType);
const acc = rt(W, H, { depthBuffer: false }), soft = rt(W / 2, H / 2, { depthBuffer: false }), b1 = rt(W / 4, H / 4, { depthBuffer: false }), b2 = rt(W / 4, H / 4, { depthBuffer: false });
const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; qs.add(quad);
const pass = (fs, u, o = {}) => new T.ShaderMaterial({ uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])), vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;\n#define RES vec2(${W}.,${H}.)\n` + fs, depthTest: false, depthWrite: false, toneMapped: false, ...o });
const add = pass('uniform sampler2D a;uniform float k;void main(){vec4 c=texture2D(a,v);if(!(c.r+c.g+c.b<1e5&&c.r+c.g+c.b>=0.))c=vec4(0.,0.,0.,1.);gl_FragColor=min(c,vec4(9.))*k;}', { a: main.texture, k: 1 }, { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor, transparent: true });
const depthFn = 'uniform sampler2D d;uniform float n,f,th,as;float lin(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*n*f/(f+n-z*(f-n));}vec3 wp(vec2 p){p=(floor(p*RES+.25)+.5)/RES;float z=lin(p);return vec3((p*2.-1.)*vec2(th*as,th)*z,-z);}';
const aoT = rt(W / 2, H / 2, { depthBuffer: false }), lit = rt(W, H, { depthBuffer: false });
const ao = pass(depthFn + `uniform float rad,seed;float h(vec2 p){return fract(52.9829189*fract(dot(floor(p),vec2(.06711056,.00583715))));}
 void main(){vec3 p=wp(v);if(-p.z>f*.9){gl_FragColor=vec4(1.);return;}vec2 e=1./RES;vec3 a=wp(v+vec2(e.x,0.))-p,b=p-wp(v-vec2(e.x,0.)),c=wp(v+vec2(0.,e.y))-p,g=p-wp(v-vec2(0.,e.y));vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(g.z)?c:g));
 float o=0.,j=h(gl_FragCoord.xy);float px=rad/(-p.z*th);for(int i=0;i<20;i++){float k=(float(i)+j)/20.,t=float(i)*2.39996+j*6.2832;vec3 s=wp(v+vec2(cos(t)/as,sin(t))*.5*px*(.04+.96*k*k))-p;float l=length(s);o+=max(0.,dot(s/max(l,1e-4),N)-.06)*smoothstep(rad*1.3,rad*.2,l);}
 gl_FragColor=vec4(vec3(clamp(1.-o/20.*3.1,0.,1.)),1.);}`, { d: main.depthTexture, n: 1, f: 2000, th: .2, as: W / H, rad: 1, seed: 0 });
const aoMul = pass(depthFn + 'uniform sampler2D a,o;void main(){float z=lin(v),w=0.,s=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){vec2 q=v+vec2(float(i),float(j))*2./RES;float k=exp(-abs(lin(q)-z)/z*160.)+1e-4;s+=texture2D(o,q).r*k;w+=k;}s/=w;vec4 c=texture2D(a,v);gl_FragColor=vec4(c.rgb*mix(.1,1.,pow(s,1.25)),c.a);}', { a: acc.texture, o: aoT.texture, d: main.depthTexture, n: 1, f: 2000, th: .2, as: W / H });
const COC = 'uniform sampler2D d;uniform float n,f,zf,ap;float lin(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*n*f/(f+n-z*(f-n));}float coc(float z){return clamp(ap*(1./zf-1./z)*zf,-1.,1.)*26.;}';
const dof = pass(COC + `uniform sampler2D a;uniform vec2 px;void main(){float zc=lin(v),cc=abs(coc(zc));vec4 s=texture2D(a,v);float w=1.;
 for(int i=1;i<72;i++){float fi=float(i),r=sqrt(fi/72.)*26.,t=fi*2.39996;vec2 q=v+vec2(cos(t),sin(t))*r*px;float z=lin(q),c=abs(coc(z));if(z>zc)c=min(c,cc);float k=smoothstep(r-2.,r+1.,c);s+=texture2D(a,q)*k;w+=k;}gl_FragColor=s/w;}`, { a: lit.texture, d: main.depthTexture, n: 1, f: 2000, zf: 50, ap: 1, px: new T.Vector2(2 / W, 2 / H) });
const bright = pass('uniform sampler2D a;void main(){vec3 c=texture2D(a,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.4,5.,l),1.);}', { a: soft.texture });
const blur = pass('uniform sampler2D a;uniform vec2 s;void main(){vec4 c=vec4(0.);float w=0.;for(int i=-12;i<=12;i++){float k=exp(-float(i*i)/52.);c+=texture2D(a,v+s*float(i))*k;w+=k;}gl_FragColor=c/w;}', { a: b1.texture, s: new T.Vector2() });
const grade = pass(COC + `uniform sampler2D a,b,g;uniform float ex,seed,fade,glow;uniform vec3 c0,c1;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){float c=abs(coc(lin(v)));vec4 sb=vec4(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)sb+=texture2D(b,v+vec2(float(i),float(j))*3./RES)*(i==0?2.:1.)*(j==0?2.:1.)/16.;vec4 s0=texture2D(a,v);{vec4 bl=(texture2D(a,v+vec2(1.2,0.)/RES)+texture2D(a,v-vec2(1.2,0.)/RES)+texture2D(a,v+vec2(0.,1.2)/RES)+texture2D(a,v-vec2(0.,1.2)/RES))*.25;vec3 df=s0.rgb-bl.rgb;s0.rgb=max(vec3(0.),s0.rgb+clamp(df,-.25*bl.rgb-.01,.25*bl.rgb+.01)*.7);}vec4 s=mix(s0,sb,smoothstep(1.,2.6,c));vec2 q=(v-vec2(.5,.52))*vec2(.8,1.);vec3 bg=mix(c1,c0,smoothstep(.02,.62,length(q)))*(1.+glow);
 vec3 o=s.rgb+bg*(1.-clamp(s.a,0.,1.))+texture2D(g,v).rgb*.13;o*=ex*(1.-.55*smoothstep(.35,.85,length(q)));o=aces(o);o=pow(o,vec3(1./2.2));o=mix(o,o*o*(3.-2.*o),.32);{float y=dot(o,vec3(.3,.59,.11)),ruby=smoothstep(.18,.5,o.r-max(o.g,o.b));o=mix(vec3(y)*vec3(.985,1.,1.02),o,mix(.55,.85,ruby));}o+=(h(v*1000.)-.5)*.01;gl_FragColor=vec4(o*fade,1.);}`,
  { a: lit.texture, b: soft.texture, g: b2.texture, d: main.depthTexture, n: 1, f: 2000, zf: 50, ap: 1, ex: .8, seed: 0, fade: 1, glow: 0, c0: new T.Color(0, 0, 0), c1: new T.Color(.0035, .005, .006) });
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
const smoother = k => { k = clamp(k); return k * k * k * (k * (6 * k - 15) + 10); };
// open 0 -> 1: the strap glides out of frame, then the watch opens layer by layer, outside first. Nothing tumbles; each part only turns a little as it floats.
function opened(o, t) { for (const p of parts) { if (p.group === 'Strap') { const k = smoother(o / .42), dy = p.name === 'Strap, hole side' ? -1 : 1; p.g.visible = k < .995; pin(p, v3(0, dy * 150 * k, 0), 0); continue; } const r = rank.get(p), k = smoother((o - .2 - r * .26) / .54); p.g.visible = true; const fl = k * (1 - k) * 4; Q.setFromAxisAngle(v3(0, 0, 1), fl * (p.w - 2.6) * .16); p.g.quaternion.copy(Q); p.g.position.copy(p.mid).applyQuaternion(Q).negate().add(p.mid).addScaledVector(p.off, k); p.g.position.z += Math.sin(t * .9 + p.ang) * .35 * k; } }
const at = (x, y, z) => root.localToWorld(v3(x, y, z));

// ---------- the shots: slow, steady camera moves, one idea each ----------
const TRAIN = ['Mainspring barrel', 'Barrel cover', 'Barrel arbor', 'Centre wheel', 'Third wheel', 'Fourth wheel', 'Escape wheel'];
const INSIDE = parts.filter(p => p.group !== 'Case' && p.group !== 'Strap' && p.group !== 'Hands and dial').map(p => p.name), without = (...n) => parts.map(p => p.name).filter(x => !n.includes(x));
const FRONT = () => root.rotation.set(0, 0, 0), BACKUP = () => root.rotation.set(PI / 2, 0, 0), DIALUP = () => root.rotation.set(-PI / 2, 0, 0);
// camera glides from one place to another at an even pace
const glide = (u, c0, c1, [a0, a1], [e0, e1], [d0, d1], o) => { const c = v3(...c0).lerp(v3(...c1), u); return look(sph(mix(a0, a1, u), mix(e0, e1, u), mix(d0, d1, u), c), c, o); };
const tickAt = [[0, -.4], [.5, -.06], [1.3, .055], [1.7, .945], [2.5, 1.055], [3.21, 1.7]];
const list = [
  ['edge', 2.4, (u, t) => { FRONT(); show(null); S.t = T0 + t; return glide(u, [15, -2, 0], [14, 1, 0], [76, 66], [10, 16], [62, 58], { ap: 1.4, light: 30, sun: 0, set: 0, env: mix(-1.1, .1, u), ei: 1.9 * ss(.1, 1.5, t) }); }],
  ['crown', 1.6, (u, t) => { FRONT(); show(null); S.t = T0 + t; return glide(u, [22, .6, -2], [22, -.4, -2], [50, 43], [17, 21], [40, 37], { ap: 1.7, light: 20, sun: .5, set: 1, env: mix(-.9, .1, u), ei: .85 }); }],
  ['seconds', 1.8, (u, t) => { FRONT(); show(without('Sapphire crystal')); S.t = T0 + t; const c = v3(mix(-.8, .4, u), -7.9, 1.9); return look(c.clone().add(v3(mix(-6, -2.5, u), -17, mix(13, 14.5, u))), c, { ap: 1.7, light: 24, sun: .6, set: 2, env: mix(-.5, .5, u), ei: .8 }); }],
  ['markers', 1.6, (u, t) => { FRONT(); show(without('Sapphire crystal')); S.t = T0 + t; const c = v3(mix(7, 8.6, u), mix(6.4, 7.2, u), 2.3); return look(c.clone().add(v3(mix(-15, -13, u), mix(-15, -17, u), 8.5)), c, { ap: 2.1, light: 24, sun: .6, set: 2, env: mix(.4, 1.4, u), ei: .5 }); }],
  ['strap', 1.5, (u, t) => { FRONT(); show(null); S.t = T0 + t; const c = v3(mix(9.4, 9.8, u), mix(-24, -22.6, u), -4.2); return look(c.clone().add(v3(mix(33, 30, u), mix(-15, -17, u), mix(19, 22, u))), c, { ap: 1.4, light: 26, sun: 1, set: 3, env: mix(1.5, 2.3, u), ei: 1.1 }); }],
  ['hero', 2.4, (u, t) => { FRONT(); show(null); S.t = T0 + t; return glide(u, [0, 0, 0], [0, 0, 0], [-19, -9], [4, 6], [226, 214], { ap: .5, sun: .7, set: 3, env: mix(-.7, .1, u), ei: ss(-.25, .4, u), glow: 5 * ss(0, .6, u) }); }],
  ['open', 3.6, (u, t) => { S.t = T0 + t; const o = clamp((u - .02) / .96), e = smoother((o - .16) / .72); opened(o, t); root.rotation.set(-PI / 2 * e, 0, 0); return look(sph(mix(-9, 24, ss(0, 1, u)), mix(6, 13, e), mix(214, 392, e), v3(0, mix(0, 4, e), 0)), v3(0, mix(0, 4, e), 0), { ap: .45, light: 95, sun: .8, set: 3, env: mix(.1, 1.1, u), ei: 1, glow: 5 }); }],
  ['descend', 2.8, (u, t) => { S.t = T0 + t; opened(1, t); DIALUP(); return glide(u, [0, 62, 0], [0, -46, 0], [30, 48], [17, 13], [112, 118], { ap: 1.5, light: 60, sun: .8, set: 2, env: mix(.6, 1.7, u), ei: .95, glow: 2 }); }],
  ['winding', 1.7, (u, t) => { BACKUP(); show(INSIDE); S.t = T0 + t; S.p = mix(.86, .95, ss(-.1, 1.05, u)); return glide(u, [5.6, 5.4, 4.6], [5, 5.4, 4.8], [36, 26], [35, 40], [52, 49], { ap: 1.4, light: 26, sun: .8, set: 2, env: mix(.5, 1.4, u), ei: .9 }); }],
  ['click', 1.4, (u, t) => { BACKUP(); show(INSIDE); S.t = T0 + t; S.p = mix(.7, .735, u); return glide(u, [-2.9, 5.4, 9.8], [-2.6, 5.4, 9.8], [-40, -32], [36, 40], [27, 25], { ap: 1.3, light: 14, sun: .8, set: 2, env: mix(-.6, .3, u), ei: .9 }); }],
  ['mainspring', 1.6, (u, t) => { BACKUP(); show(['Mainspring barrel', 'Mainspring', 'Barrel arbor']); S.t = T0 + t; S.p = ss(-.05, 1.05, u) * .92; return glide(u, [BR[0], 2.4, BR[1]], [BR[0], 2.4, BR[1]], [-18, 2], [47, 42], [56, 52], { ap: 1.3, light: 20, sun: .8, set: 2, env: mix(-.2, .9, u), ei: .95 }); }],
  ['train', 2.2, (u, t) => { BACKUP(); show(TRAIN); S.t = T0 + (t - 20) * 5; return glide(u, [1.2, 3, 1.4], [.6, 3, -1.6], [30, 8], [44, 50], [84, 76], { ap: 1.1, light: 28, sun: .9, set: 2, env: mix(.3, 1.3, u), ei: .9 }); }],
  ['mesh', 1.5, (u, t) => { BACKUP(); show(['Mainplate', 'Pallet fork', ...TRAIN]); S.t = T0 + (t - 20) * 6; return glide(u, [2, 2.6, -5.6], [1.2, 2.6, -6], [62, 50], [24, 28], [30, 28], { ap: 1.9, light: 18, sun: .8, set: 2, env: mix(1.1, 1.9, u), ei: .9 }); }],
  ['escapement', 3.2, (u, t, x) => { BACKUP(); show(['Fourth wheel', 'Escape wheel', 'Pallet fork', 'Balance wheel', 'Hairspring']); let i = 0; while (i < tickAt.length - 2 && x > tickAt[i + 1][0]) i++; const [a0, v0] = tickAt[i], [a1, v1] = tickAt[i + 1]; beats(BASE + mix(v0, v1, (x - a0) / (a1 - a0))); return glide(u, [PA[0] + .2, 2, PA[1] - .3], [PA[0], 2, PA[1]], [-20, -4], [66, 58], [33, 30], { ap: 1.2, light: 14, sun: .9, set: 2, env: mix(-.3, .9, u), ei: .95, veil: .14 }); }],
  ['balance', 1.7, (u, t, x) => { BACKUP(); show(['Mainplate', ...TRAIN, 'Pallet fork', 'Pallet bridge', 'Balance wheel', 'Hairspring']); S.t = (BASE + 10) / 5 + x * .5; return glide(u, [BA[0] + .4, 4.6, BA[1]], [BA[0] + .4, 4.6, BA[1]], [-104, -90], [22, 27], [44, 41], { ap: 1.9, light: 22, sun: .8, set: 2, env: mix(1.2, 2.2, u), ei: .9 }); }],
  ['movement', 2, (u, t) => { BACKUP(); show(without('Display caseback', 'Back gasket', 'Strap, hole side', 'Strap, buckle side', 'Tang buckle')); S.t = T0 + t; return glide(u, [.5, 5, -1], [0, 5, 0], [-34, -20], [48, 56], [104, 98], { ap: .9, light: 44, sun: .9, set: 2, env: mix(-.7, .5, u), ei: .95 }); }],
  ['hands', 1.5, (u, t) => { DIALUP(); show(without('Sapphire crystal', 'Strap, hole side', 'Strap, buckle side', 'Tang buckle')); S.t = T0 + ss(-.1, 1.1, u) * 1.6 * 3600; return glide(u, [0, 2, 1], [0, 2, 0], [-30, -18], [30, 36], [96, 90], { ap: 1.1, light: 40, sun: .7, set: 3, env: mix(-.3, .6, u), ei: .85 }); }],
  ['close', 2.9, (u, t) => { S.t = T0 + t; const o = 1 - clamp(u / .86), e = smoother((o - .16) / .72); opened(o, t); root.rotation.set(-PI / 2 * e, 0, 0); const c = v3(0, mix(0, 4, e), 0); return look(sph(mix(-34, 6, ss(0, 1, u)), mix(5, 13, e), mix(218, 392, e), c), c, { ap: .45, light: 95, sun: .8, set: 3, env: mix(1.4, .2, u), ei: 1, glow: 5 }); }],
  ['final', 2.6, (u, t) => { FRONT(); show(null); S.t = T0 + t; return glide(u, [0, 0, 0], [0, 0, 0], [6, 11], [5, 6], [218, 208], { ap: .5, sun: .7 * (1 - ss(.45, .85, u)), set: 3, env: mix(.2, -.6, u), ei: 1 - ss(.45, .95, u), glow: 5 * (1 - ss(.4, .85, u)) }); }],
];
let clock = 0; const shots = list.map(([name, d, f]) => { const t0 = clock; clock = Math.round((clock + d) * 10) / 10; return { name, t0, t1: clock, n: /winding|mainspring|hands|balance|train|mesh/.test(name) ? 5 : /open|close|escapement/.test(name) ? 5 : 4, pose: (u, t) => { const L = f(u, t, t - t0); if (t0 > 0) L.ei = (L.ei ?? 1) * mix(.45, 1, ss(0, .45, t - t0)); return L; } }; }); // the light breathes in after each cut
function pose(t) {
  const s = shots.find(q => t < q.t1) || shots.at(-1), u = (t - s.t0) / (s.t1 - s.t0);
  S.speed = 0; S.hold = 0; S.out = false; S.pull = 0; S.off = 0; S.amp = 270; S.p = .8;
  const L = s.pose(u, t); mechanism(0); S.rho = pinionAngle(); S.gap = 0; mechanism(0);
  const vl = L.veil ?? 1; veil(mat.balance, vl); veil(mat.hair, vl === 1 ? 1 : .22); veil(mat.roller, vl === 1 ? 1 : .3);
  cam.fov = L.fov; cam.aspect = W / H; const d = L.pos.distanceTo(L.tgt); cam.near = Math.max(.5, d * .08); cam.far = d * 4 + 200; cam.position.copy(L.pos); cam.up.set(Math.sin(L.roll || 0), Math.cos(L.roll || 0), 0); cam.lookAt(L.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  scene.environment = ENV[L.set ?? 2]; scene.environmentRotation.set(0, L.env || 0, 0); scene.environmentIntensity = L.ei ?? 1; sun.intensity = 1.1 * (L.sun ?? 1) * Math.min(1, L.ei ?? 1);
  const l = L.light, right = v3(1, 0, 0).applyQuaternion(cam.quaternion), upv = v3(0, 1, 0).applyQuaternion(cam.quaternion), back = L.pos.clone().sub(L.tgt).normalize();
  sun.target.position.copy(L.tgt); sun.position.copy(L.tgt).addScaledVector(right, -l * 1.1).addScaledVector(upv, l * 1.7).addScaledVector(back, l * .9); Object.assign(sun.shadow.camera, { left: -l, right: l, top: l, bottom: -l, near: .1, far: l * 5 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = l * .0009; sun.target.updateMatrixWorld(); if (!sun.target.parent) scene.add(sun.target);
  rim.position.copy(L.tgt).addScaledVector(right, l).addScaledVector(upv, l * .4).addScaledVector(back, -l * 1.4); rim.target.position.copy(L.tgt); rim.target.updateMatrixWorld(); if (!rim.target.parent) scene.add(rim.target); rim.intensity = L.set === 0 ? 0 : 1.1 * (L.ei ?? 1);
  const hw = d * Math.tan(L.fov * D / 2) * W / H;
  dust.position.copy(L.tgt).add(v3(0, t * d * .006, 0)); dust.scale.set(hw * 3.2, hw * 5, hw * 4); dust.rotation.y = t * .05; dust.material.size = hw * .011;
  root.updateMatrixWorld(true); return { s, L, d };
}

const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');

// ---------- one frame ----------
function frame(t, quick = false) {
  const s0 = shots.find(q => t < q.t1) || shots.at(-1), n = quick ? 1 : s0.n, FPS = 30, sh = .14 / FPS;
  R.setRenderTarget(acc); R.clear(); let r;
  const steps = Array.from({ length: n }, (_, i) => n === 1 ? 0 : (i / (n - 1) - .5) * sh).sort((a, b) => Math.abs(b) - Math.abs(a));
  for (const [i, o] of steps.entries()) { const tt = clamp(t + o, s0.t0, s0.t1 - 1e-4); r = pose(tt); const j = [[0, 0], [.25, -.25], [-.25, .25], [.3, .2], [-.3, -.2], [.1, .35], [-.1, -.35], [.35, -.05], [-.35, .05]][i % 9]; cam.setViewOffset(W, H, j[0], j[1], W, H); sun.shadow.autoUpdate = true; R.setRenderTarget(main); R.toneMapping = T.NoToneMapping; R.clear(); R.render(scene, cam); add.uniforms.k.value = 1 / n; add.uniforms.a.value = main.texture; draw(add, acc, false); cam.clearViewOffset(); }
  const th = Math.tan(cam.fov * D / 2); for (const m of [ao, aoMul]) { m.uniforms.n.value = cam.near; m.uniforms.f.value = cam.far; m.uniforms.th.value = th; } ao.uniforms.rad.value = clamp(r.d * .035, .7, 4); draw(ao, aoT); draw(aoMul, lit);
  for (const m of [dof, grade]) { const q = m.uniforms; q.n.value = cam.near; q.f.value = cam.far; q.zf.value = r.d; q.ap.value = r.L.ap * (r.L.sharp ?? .34); }
  draw(dof, soft); draw(bright, b1); for (let i = 0; i < 2; i++) { blur.uniforms.a.value = b1.texture; blur.uniforms.s.value.set(4 * (1 + i) / W, 0); draw(blur, b2); blur.uniforms.a.value = b2.texture; blur.uniforms.s.value.set(0, 4 * (1 + i) / H); draw(blur, i ? soft2 : b1); } blur.uniforms.a.value = soft2.texture; blur.uniforms.s.value.set(1e-6, 0); draw(blur, b2);
  Object.assign(grade.uniforms.ex, { value: (r.L.ex ?? .9) * 1.12 }); grade.uniforms.fade.value = r.L.fade ?? 1; grade.uniforms.glow.value = r.L.glow || 0; grade.uniforms.seed.value = (t * 97.3) % 10; draw(grade, null);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(R.domElement, 0, 0); const fd = r.L.fade ?? 1; if (fd < 1) { g.globalAlpha = 1 - fd; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  return new Promise(ok => cv.toBlob(ok, 'image/jpeg', .95));
}
const soft2 = rt(W / 4, H / 4, { depthBuffer: false });
window.film = { frame, pose, sun, cam, satin, rootNode: root, shots, length: clock, fps: 30 };
