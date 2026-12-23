"""Path-traces the film with Blender's Cycles. Light, shadow, reflection, depth of field and motion blur are all simulated, none are painted on.
python trace.py <export dir> <out dir> <first> <last> [step] ; env: W (width), SPP, THREADS, DEVICE=GPU (NVIDIA)"""
import bpy, sys, os, glob, json, math, time, numpy as np
from mathutils import Matrix, Vector
sys.path += [os.path.dirname(p) for p in glob.glob(bpy.utils.resource_path('LOCAL')+'/python/**/site-packages/oslquery*', recursive=True)]  # oslquery ships inside Blender, in a different folder on each system
import cycles.osl
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from rig import Rig
ex, out, a, b = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); step = int(sys.argv[5]) if len(sys.argv) > 5 else 1
W = int(os.environ.get('W', 720)); SPP = int(os.environ.get('SPP', 6)); here = os.path.dirname(os.path.abspath(__file__)); os.makedirs(out, exist_ok=True)
meta = json.load(open(f'{ex}/meta.json')); F = meta['frames']; nn = len(meta['nodes']); mats = np.fromfile(f'{ex}/mats.bin', 'f4').reshape(len(F), 2, nn, 4, 4).transpose(0, 1, 2, 4, 3); cams = np.fromfile(f'{ex}/cams.bin', 'f4').reshape(len(F), 2, 4, 4).transpose(0, 1, 3, 2)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles
if os.environ.get('DEVICE') == 'GPU':   # the metal is an OSL shader, which on a graphics card needs OptiX
    pf = bpy.context.preferences.addons['cycles'].preferences; pf.compute_device_type = 'OPTIX'; pf.get_devices(); gpu = [d for d in pf.devices if d.type == 'OPTIX']
    if not gpu: raise SystemExit('no OptiX graphics card found: update the NVIDIA driver')
    for d in pf.devices: d.use = d.type == 'OPTIX'
    cy.device = 'GPU'; cy.denoising_use_gpu = True; print('GPU', gpu[0].name, flush=True)
else: cy.device = 'CPU'
cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = float(os.environ.get('NOISE', .1)); cy.adaptive_min_samples = int(os.environ.get('MIN', 4)); cy.denoising_quality = os.environ.get('DQ', 'BALANCED'); cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; cy.denoising_prefilter = os.environ.get('PF', 'FAST'); cy.shading_system = True
cy.max_bounces = int(os.environ.get('B', 8)); cy.diffuse_bounces = 2; cy.glossy_bounces = 8; cy.transmission_bounces = 8; cy.transparent_max_bounces = 12; cy.caustics_reflective = False; cy.caustics_refractive = False; cy.sample_clamp_indirect = 12; cy.blur_glossy = .05
r = sc.render; r.resolution_x, r.resolution_y = W, W*16//9; r.film_transparent = True; r.use_persistent_data = True; r.use_motion_blur = 'NOBLUR' not in os.environ; r.motion_blur_shutter = .5; r.threads_mode = 'FIXED'; r.threads = int(os.environ.get('THREADS', 4)); r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '16'; r.image_settings.exr_codec = 'DWAA'; r.image_settings.color_mode = 'RGBA'; sc.view_settings.view_transform = 'Raw'
# ---------- materials ----------
def lin(h): return tuple((((h >> s & 255)/255+.055)/1.055)**2.4 if (h >> s & 255) > 10 else (h >> s & 255)/255/12.92 for s in (16, 8, 0))
METAL = dict(brass=(1, .62, .24, .01, .3, 0xe3b968), gilt=(1, .45, .22, .006, .16, 0xe2b184), balance=(1, .45, .17, .005, .14, 0xe4b98a), steel=(1, .55, .2, .006, .2, 0xc9cdd0), dark=(5, .5, .26, .008, .25, 0x80888d), case=(1, .1, .035, .0006, .03, 0xd3d6d8), lug=(5, .6, .23, .008, .2, 0xcfd2d5), brushed=(1, .7, .28, .012, .3, 0xc3c7ca), bridge=(2, .6, .25, .01, .36, 0xdad6cf), plate=(3, .45, .27, .011, .4, 0xd6d1c6), blue=(1, .3, .09, .003, .14, 0x3a62b4), dial=(4, .8, .33, .006, .16, 0xffffff), sub=(1, .8, .33, .016, .3, 0xffffff), spring=(1, .3, .24, .004, .08, 0xaab4c0), hair=(1, .2, .16, .002, .05, 0x5f86d0), satin=(5, .3, .2, .002, .05, 0xeceef0))
text = bpy.data.texts.load(f'{here}/metal.osl'); MAT = {}
def new(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); MAT[name] = m; return m, t, o
def img(t, f, color=True):
    n = t.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(f'{ex}/{f}'); n.image.colorspace_settings.name = 'sRGB' if color else 'Non-Color'; return n
for k, (mode, an, ro, am, cu, col) in METAL.items():
    m, t, o = new(k); p = t.nodes.new('ShaderNodeBsdfPrincipled'); s = t.nodes.new('ShaderNodeScript'); s.mode = 'INTERNAL'; s.script = text
    cycles.osl.update_script_node(s, lambda ty, ms: print(ty, ms) if 'ERROR' in str(ty) else None)
    for q, v in dict(mode=mode, aniso=an, rough=ro, amp=am, cutm=cu, base=(*lin(col), 1)).items(): s.inputs[q].default_value = v
    for q in ('lo', 'ln'): at = t.nodes.new('ShaderNodeAttribute'); at.attribute_name = q; t.links.new(at.outputs['Vector'], s.inputs[q])
    if k in ('dial', 'sub'): t.links.new(img(t, k+'.png').outputs[0], s.inputs['tint'])
    p.inputs['Metallic'].default_value = 1
    for q, v in (('Color', 'Base Color'), ('Rough', 'Roughness'), ('Aniso', 'Anisotropic'), ('Tangent', 'Tangent'), ('Normal', 'Normal')): t.links.new(s.outputs[q], p.inputs[v])
    t.links.new(p.outputs[0], o.inputs[0])
def plain(name, col, rough, **kw):
    m, t, o = new(name); p = t.nodes.new('ShaderNodeBsdfPrincipled'); p.inputs['Base Color'].default_value = (*lin(col), 1); p.inputs['Roughness'].default_value = rough
    for k, v in kw.items(): p.inputs[k.replace('_', ' ')].default_value = v
    t.links.new(p.outputs[0], o.inputs[0]); return t, p
plain('ruby', 0xf01848, .02, Transmission_Weight=1, IOR=1.76); plain('rubber', 0x151719, .6); plain('slot', 0x101318, .6); plain('thread', 0xb5aea2, .8, Sheen_Weight=.4)
t, p = plain('leather', 0x222222, .46); c = img(t, 'hide.png'); mx = t.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; mx.inputs[7].default_value = (.16, .15, .15, 1); t.links.new(c.outputs[0], mx.inputs[6]); t.links.new(mx.outputs[2], p.inputs['Base Color']); bp = t.nodes.new('ShaderNodeBump'); bp.inputs['Distance'].default_value = .055; bp.inputs['Strength'].default_value = .8; t.links.new(img(t, 'bump.png', False).outputs[0], bp.inputs['Height']); t.links.new(bp.outputs[0], p.inputs['Normal'])
m, t, o = new('glass'); mx = t.nodes.new('ShaderNodeMixShader'); fr = t.nodes.new('ShaderNodeFresnel'); fr.inputs[0].default_value = 1.33; tr = t.nodes.new('ShaderNodeBsdfTransparent'); gl = t.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .01; ge = t.nodes.new('ShaderNodeNewGeometry'); mu = t.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY_ADD'; mu.inputs[1].default_value = -1; mu.inputs[2].default_value = 1; t.links.new(ge.outputs['Backfacing'], mu.inputs[0]); m2 = t.nodes.new('ShaderNodeMath'); m2.operation = 'MULTIPLY'; t.links.new(fr.outputs[0], m2.inputs[0]); t.links.new(mu.outputs[0], m2.inputs[1]); t.links.new(m2.outputs[0], mx.inputs[0]);   # only the outside reflects: from within, Fresnel would turn it into a mirror at a slant
t.links.new(tr.outputs[0], mx.inputs[1]); t.links.new(gl.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], o.inputs[0])   # coated sapphire
MAT['roller'] = MAT['steel']
sew = object.__new__(Rig); sew.unit = 1.; sew.mats = MAT; sew.sc = sc; sew.leather('hide', 0x4a3026, grain=.46, depth=.02, rough=.42); sew.thread('linen', 0xcfc4b0); sew.leather('edge', 0x2a1912, grain=.16, depth=.012, rough=.3, worn=.2)
def strap(o, P, sy, L):
    # real sewing: twisted three-strand thread in a pressed groove, down through needle holes. The path follows the bend of the strap (see half() in watch.js)
    import bmesh; b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-4); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(o.data); b.free(); o.data.materials.clear(); o.data.materials.append(MAT['hide']); o.data.materials.append(MAT['edge'])
    if sy < 0:   # seven holes punched through the tail, with a slightly pressed rim
        for v in (36, 41, 46, 51, 56, 61, 65.5):
            a = v/33; q = sew.add(f'punch{v}', Rig.lathe([(0, -2), (.8, -2), (.8, .42), (.98, .62), (.98, 2), (0, 2)], 96), None, o, (0, sy*(24.05+33*math.sin(a)), -5.2-33*(1-math.cos(a)))); q.rotation_quaternion = Matrix.Rotation(-a*sy, 4, 'X').to_quaternion(); sew.cut(o, q)
        sc.view_layers[0].update()
    w = lambda v: 9.9*(1-.16*min(1, v/45)); h = lambda v: .95-.4*min(1, v/22); mid = []
    for x in (-1, 1):
        path = []
        for v in np.arange(3.2, L-8, .5): a = v/33; path.append((x*w(v)*.85, sy*(24.05+33*math.sin(a))+sy*math.sin(a)*h(v), -5.2-33*(1-math.cos(a))+math.cos(a)*h(v)))
        sew.stitch(f'seam{sy}{x}', o, path, 'linen', length=2.05, gap=.62, thread=.46, slant=8, seed=int(3+x+2*sy))
    me = o.data; n = np.empty(len(me.polygons)*3, 'f4'); me.polygons.foreach_get('normal', n); c = np.empty(len(n), 'f4'); me.polygons.foreach_get('center', c); n, c = n.reshape(-1, 3), c.reshape(-1, 3); v = np.arcsin(np.clip((np.abs(c[:, 1])-24.05)/33, 0, 1))*33; W = 9.9*(1-.16*np.minimum(1, v/45)); me.polygons.foreach_set('material_index', ((np.abs(n[:, 0]) > .8) & (np.abs(c[:, 0]) > W*.93)).astype('i4')); me.update()
# ---------- geometry ----------
def mesh(name, pos, nor, lo, ln, uv, tri=None):
    ix = (np.arange(len(pos)) if tri is None else tri).reshape(-1, 3).astype('i4').copy(); q = pos[ix]; bad = (np.cross(q[:, 1]-q[:, 0], q[:, 2]-q[:, 0])*nor[ix].sum(1)).sum(1) < 0; ix[bad] = ix[bad][:, ::-1]; ix = ix.ravel()   # faces must agree with their normals, or they trace black
    me = bpy.data.meshes.new(name); n = len(pos); f = len(ix)//3; me.vertices.add(n); me.vertices.foreach_set('co', pos.ravel()); me.loops.add(f*3); me.polygons.add(f)
    me.loops.foreach_set('vertex_index', ix); me.polygons.foreach_set('loop_start', np.arange(0, f*3, 3, dtype='i4')); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.ones(f, bool))
    for k, v in (('lo', lo), ('ln', ln)): me.attributes.new(k, 'FLOAT_VECTOR', 'POINT').data.foreach_set('vector', v.astype('f4').ravel())
    u = me.uv_layers.new(name='uv'); u.data.foreach_set('uv', uv[ix].astype('f4').ravel()); me.normals_split_custom_set_from_vertices(nor.tolist()); return me
nodes = []; kids = [[] for _ in range(nn)]
for i in range(nn): e = bpy.data.objects.new(f'n{i}', None); e.rotation_mode = 'QUATERNION'; sc.collection.objects.link(e); nodes.append(e)
ribs = []; rk = 0
for g in meta['groups']:
    if g['mat'] == 'thread': continue
    d = np.fromfile(f"{ex}/{g['f']}", 'f4'); n = g['n']; P, Q, L, M = (d[i*3*n:(i+1)*3*n].reshape(n, 3) for i in range(4)); U = d[12*n:].reshape(n, 2)
    if g['rib']: ri = np.fromfile(f'{ex}/ri{rk}.bin', 'u4'); o = bpy.data.objects.new('rib', bpy.data.meshes.new('rib')); ribs.append((o, ri, np.array(meta['ribbons'][rk]['m']).reshape(4, 4).T, g, {})); rk += 1
    else:
        cut = [(slice(None), g['mat'])]
        if meta['nodes'][g['node']] == 'Balance wheel':   # the rim and its screws leave the frame when the camera looks at the escapement behind them
            far = np.repeat(np.hypot(P[:, 0], P[:, 1]).reshape(-1, 3).min(1) > 2.4, 3); cut = [(m, t) for m, t in ((far, 'balance'), (~far, g['mat'])) if m.any()]
        for m, tag in cut[1:]+cut[:1] if len(cut) > 1 else cut:
            me = mesh(g['f'], P[m], Q[m], L[m], M[m], U[m]); me.materials.append(MAT[g['mat']]); o = bpy.data.objects.new(g['f'], me); sc.collection.objects.link(o); o.parent = nodes[g['node']]; kids[g['node']].append((o, tag))
            if g['mat'] == 'leather': side = meta['nodes'][g['node']] == 'Strap, buckle side'; strap(o, P, 1 if side else -1, 44 if side else 72); kids[g['node']] += [(k, 'thread') for k in o.children if not k.get('tool')]
        continue
    sc.collection.objects.link(o); o.parent = nodes[g['node']]; kids[g['node']].append((o, g['mat']))
def ribbon(k, f):
    o, ri, M, g, st = ribs[k]
    if st.get('f') == f: return
    st['f'] = f; d = np.fromfile(f'{ex}/r{k}_{f}.bin', 'f4').reshape(2, -1, 3); P = d[0]@M[:3, :3].T+M[:3, 3]; Q = d[1]@M[:3, :3].T; old = o.data; o.data = mesh('rib', P, Q, d[0], d[1], np.zeros((len(P), 2)), ri); o.data.materials.append(MAT[g['mat']]); bpy.data.meshes.remove(old)
# ---------- light: the studio soft boxes, seen from every direction ----------
RIMS = [(-9, 2, -5, 1.6, 13, 17, 0xe4eeff, 1), (9, 3, -4, 1.2, 13, 12, 0xffeedd, 1)]; TOP = [(0, 10, 1.5, 11, 4.5, 6.5, 0xffffff, 1), (-7.5, 4, 6, 3.4, 10, 4.6, 0xfff5ea, 1)]; FILL = [(8, 1, 6, 4, 9, 2.1, 0xe6f0ff, 1), (0, -9, 4, 10, 4, .9, 0xffdcc4, 1), (1, 5, 10, 5, 2.6, 1.5, 0xffffff, 1)]
ROOM = [(-4, 9, -5, .5, 7, 2.2, 0xffffff, .5), (4.5, 9, -3, .4, 6, 1.6, 0xffffff, .5), (-9, -2, 2, 2, 2, .7, 0xffe2c8, .9), (9, -4, 1, 2.5, 1.2, .6, 0xdfeaff, .9), (-6, 7, 5, .35, 5, 2.4, 0xffffff, .4), (6, 6, 7, 3, .4, 1.3, 0xffffff, .5), (0, 0, -10, 9, 1.2, .5, 0xe8f0ff, 1)]; FRONT = [(-3.2, 2.6, 9, 3.4, 5, 3.4, 0xffffff, 1), (4.5, -2, 9, 1.6, 6, 1.6, 0xe8f0ff, 1)]
def studio(boxes, w=4096):
    # photographers' soft boxes: a clean edge, brightest where the lamp sits behind the cloth, falling off towards the corners. Polished metal shows all of it
    h = w//2; ph = (-((np.arange(w)+.5)/w-.5)*2*np.pi).astype('f4'); th = (((np.arange(h)+.5)/h-.5)*np.pi).astype('f4'); ph, th = np.meshgrid(ph, th); D = np.stack([np.cos(th)*np.cos(ph), np.cos(th)*np.sin(ph), np.sin(th)], -1); I = np.ones((h, w, 4), 'f4')*np.array([.005, .006, .007, 1], 'f4')
    for x, y, z, bw, bh, k, c, s in boxes:
        C = np.array([x, y, z], 'f4'); nz = C/np.linalg.norm(C); up = np.array([0, 1., 0], 'f4'); ax = np.cross(up, nz); ax /= np.linalg.norm(ax); ay = np.cross(nz, ax); den = D@nz; m = den > 1e-3; H = D[m]*((C@nz)/den[m])[:, None]-C; X, Y = np.abs(H@ax*2/bw), np.abs(H@ay*2/bh); short = min(bw, bh); soft = lambda q, side: (lambda t: 1-t*t*(3-2*t))(np.clip((q-(1-e))/e, 0, 1)) if (e := min(.5, .16*short/side+.03)) else 0
        I[m, :3] += (k*(.62 if s > .7 else 1)*soft(X, bw)*soft(Y, bh)*(.3+.95*np.exp(-1.1*(X*X+Y*Y))))[:, None]*np.array(lin(c), 'f4')
    im = bpy.data.images.new('env', w, h, float_buffer=True, alpha=False); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(I.ravel()); im.pack(); return im
ENV = [studio(RIMS), studio(RIMS+TOP+ROOM), studio(RIMS+TOP+FILL+ROOM), studio(RIMS+TOP+FILL+ROOM+FRONT)]
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; t = wd.node_tree; bg = t.nodes['Background']; en = t.nodes.new('ShaderNodeTexEnvironment'); en.image = ENV[0]; tc = t.nodes.new('ShaderNodeTexCoord'); mp = t.nodes.new('ShaderNodeMapping'); t.links.new(tc.outputs['Generated'], mp.inputs[0]); t.links.new(mp.outputs[0], en.inputs[0]); t.links.new(en.outputs[0], bg.inputs[0]); wd.cycles.sampling_method = 'MANUAL'; wd.cycles.sample_map_resolution = 2048
sl = bpy.data.lights.new('key', 'SUN'); sl.angle = math.radians(7); so = bpy.data.objects.new('key', sl); so.rotation_mode = 'QUATERNION'; sc.collection.objects.link(so); KEY = float(os.environ.get('KEY', 1.6))
cd = bpy.data.cameras.new('cam'); co = bpy.data.objects.new('cam', cd); co.rotation_mode = 'QUATERNION'; sc.collection.objects.link(co); sc.camera = co; cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 36; cd.lens = 18/math.tan(math.radians(13)); cd.dof.use_dof = 'NOBLUR' not in os.environ; cd.dof.aperture_blades = 9; cd.dof.aperture_rotation = .2; cd.clip_end = 5000
# ---------- movement: two keys per object, shutter open and shutter close ----------
anim = {}
for o in nodes+[co]:
    for q in (.75, 1.25): o.keyframe_insert('location', frame=q); o.keyframe_insert('rotation_quaternion', frame=q)
    ac = o.animation_data.action; fc = {(c.data_path, c.array_index): c for c in ac.layers[0].strips[0].channelbags[0].fcurves}
    for c in fc.values():
        for kp in c.keyframe_points: kp.interpolation = 'LINEAR'
    anim[o] = (ac, fc)
def put(o, A, B):
    ac, fc = anim[o]; v = [Matrix(M.tolist()).decompose()[:2] for M in (A, B)]
    if v[0][1].dot(v[1][1]) < 0: v[1][1].negate()
    for i in (0, 1):
        for k in range(3): fc[('location', k)].keyframe_points[i].co = (.75+.5*i, v[i][0][k])
        for k in range(4): fc[('rotation_quaternion', k)].keyframe_points[i].co = (.75+.5*i, v[i][1][k])
    for c in fc.values(): c.update()
    ac.update_tag()
FST = float(os.environ.get('LENS', 1.2))
for f in ([int(x) for x in os.environ['FR'].split()] if 'FR' in os.environ else range(a, b+1, step)):
    fn = f'{out}/f{f:04d}.exr'
    if os.path.exists(fn): continue
    t0 = time.time(); q = F[f]
    for i, o in enumerate(nodes): put(o, mats[f, 0, i], mats[f, 1, i])
    put(co, cams[f, 0], cams[f, 1]); k = 0
    for i in range(nn):
        for o, m in kids[i]: o.hide_render = not q['vis'][i] or (q['shot'] == 'escapement' and m in ('balance', 'hair'))
    for k, z in enumerate(q['rib']):
        if z >= 0: ribbon(k, z)
    en.image = ENV[q['set']]; mp.inputs['Rotation'].default_value = (0, -q['env'], 0); bg.inputs[1].default_value = q['ei']; sl.energy = q['sun']*KEY; so.rotation_quaternion = Vector(q['sd']).to_track_quat('Z', 'Y')
    cd.dof.focus_distance = q['d']
    # aperture as a real opening in scene millimetres: Cycles uses lens/(2*fstop) scaled to metres
    cd.dof.aperture_fstop = (cd.lens*1e-3)/(2*q['ap']*q['d']*.0062*FST); cy.seed = f+int(os.environ.get('SEED', 0)); sc.frame_set(1); r.filepath = fn+'.tmp.exr'; bpy.ops.render.render(write_still=True); os.replace(fn+'.tmp.exr', fn); print('FRAME', f, q['shot'], round(time.time()-t0, 1), 's', flush=True)
