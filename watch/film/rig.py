"""Studio, materials, camera and shutter for realistic product films, on Blender's Cycles (bpy). Imported by render.py; scene files get a Rig."""
import bpy, math, os, sys, json, hashlib, numpy as np
from mathutils import Matrix, Vector
sys.path.append(bpy.utils.resource_path('LOCAL')+'/python/lib/python3.13/site-packages')   # oslquery ships inside Blender but off the path
import cycles.osl
HERE = os.path.dirname(os.path.abspath(__file__))
def lin(h): return tuple((((h >> s & 255)/255+.055)/1.055)**2.4 if (h >> s & 255) > 10 else (h >> s & 255)/255/12.92 for s in (16, 8, 0))
def ss(a, b, x): u = min(1, max(0, (x-a)/(b-a))); return u*u*(3-2*u)
def smoother(u): u = min(1, max(0, u)); return u**3*(u*(6*u-15)+10)
def mix(a, b, u): return a+(b-a)*u
FINISH = dict(turned=1, stripes=2, perlage=3, sunburst=4, brushed=5)   # what the tool left behind
# soft boxes: x, y, z of the centre, width, height, strength, colour, 1 = a large soft box, .5 = a thin strip. y is up, z towards the camera's front side
RIMS = [(-9, 2, -5, 1.6, 13, 17, 0xe4eeff, 1), (9, 3, -4, 1.2, 13, 12, 0xffeedd, 1)]
TOP = [(0, 10, 1.5, 11, 4.5, 6.5, 0xffffff, 1), (-7.5, 4, 6, 3.4, 10, 4.6, 0xfff5ea, 1)]
FILL = [(8, 1, 6, 4, 9, 2.1, 0xe6f0ff, 1), (0, -9, 4, 10, 4, .9, 0xffdcc4, 1), (1, 5, 10, 5, 2.6, 1.5, 0xffffff, 1)]
ROOM = [(-4, 9, -5, .5, 7, 2.2, 0xffffff, .5), (4.5, 9, -3, .4, 6, 1.6, 0xffffff, .5), (-9, -2, 2, 2, 2, .7, 0xffe2c8, .9), (9, -4, 1, 2.5, 1.2, .6, 0xdfeaff, .9), (-6, 7, 5, .35, 5, 2.4, 0xffffff, .4), (6, 6, 7, 3, .4, 1.3, 0xffffff, .5), (0, 0, -10, 9, 1.2, .5, 0xe8f0ff, 1)]
FRONT = [(-3.2, 2.6, 9, 3.4, 5, 3.4, 0xffffff, 1), (4.5, -2, 9, 1.6, 6, 1.6, 0xe8f0ff, 1)]
def softboxes(boxes, base=(.005, .006, .007), w=4096):
    # photographers' soft boxes: a clean edge, brightest where the lamp sits behind the cloth, falling off towards the corners. Polished metal shows all of it
    h = w//2; ph = (-((np.arange(w)+.5)/w-.5)*2*np.pi).astype('f4'); th = (((np.arange(h)+.5)/h-.5)*np.pi).astype('f4'); ph, th = np.meshgrid(ph, th); D = np.stack([np.cos(th)*np.cos(ph), np.cos(th)*np.sin(ph), np.sin(th)], -1); I = np.ones((h, w, 4), 'f4')*np.array([*base, 1], 'f4')
    for x, y, z, bw, bh, k, c, s in boxes:
        C = np.array([x, y, z], 'f4'); nz = C/np.linalg.norm(C); up = np.array([0, 1., 0], 'f4') if abs(nz[1]) < .99 else np.array([0, 0, 1.], 'f4'); ax = np.cross(up, nz); ax /= np.linalg.norm(ax); ay = np.cross(nz, ax); den = D@nz; m = den > 1e-3; H = D[m]*((C@nz)/den[m])[:, None]-C; X, Y = np.abs(H@ax*2/bw), np.abs(H@ay*2/bh); short = min(bw, bh); soft = lambda q, side: (lambda t: 1-t*t*(3-2*t))(np.clip((q-(1-e))/e, 0, 1)) if (e := min(.5, .16*short/side+.03)) else 0
        I[m, :3] += (k*(.62 if s > .7 else 1)*soft(X, bw)*soft(Y, bh)*(.3+.95*np.exp(-1.1*(X*X+Y*Y))))[:, None]*np.array(lin(c), 'f4')
    im = bpy.data.images.new('env', w, h, float_buffer=True, alpha=False); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(I.ravel()); im.pack(); return im

class Rig:
    def __init__(s, width=720, aspect=(9, 16), fps=30, spp=48, noise=.02, bounces=8, threads=0, unit=1.):
        """unit = millimetres per scene unit (it sets how fine the machining marks are)"""
        bpy.ops.wm.read_factory_settings(use_empty=True); s.sc = sc = bpy.context.scene; s.unit = unit; s.fps = fps; s.mats = {}; s.lights = {}; s.anim = {}
        sc.render.engine = 'CYCLES'; c = sc.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = noise; c.adaptive_min_samples = min(spp, 32)
        c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; c.denoising_prefilter = 'ACCURATE'; c.denoising_quality = 'HIGH'; c.shading_system = True
        c.max_bounces = bounces; c.diffuse_bounces = 2; c.glossy_bounces = 8; c.transmission_bounces = 8; c.transparent_max_bounces = 12; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 12; c.blur_glossy = .05
        r = sc.render; r.resolution_x, r.resolution_y = width, width*aspect[1]//aspect[0]; r.film_transparent = True; r.use_persistent_data = True; r.use_motion_blur = True; r.motion_blur_shutter = .5   # half the frame: 1/60 s at 30 fps
        r.threads_mode = 'FIXED'; r.threads = threads or os.cpu_count(); f = r.image_settings; f.file_format = 'OPEN_EXR'; f.color_depth = '16'; f.color_mode = 'RGBA'; f.exr_codec = 'DWAA'; sc.view_settings.view_transform = 'Raw'
        w = bpy.data.worlds.new('studio'); sc.world = w; w.use_nodes = True; t = w.node_tree; s.bg = t.nodes['Background']; s.en = t.nodes.new('ShaderNodeTexEnvironment'); tc = t.nodes.new('ShaderNodeTexCoord'); s.mp = t.nodes.new('ShaderNodeMapping'); t.links.new(tc.outputs['Generated'], s.mp.inputs[0]); t.links.new(s.mp.outputs[0], s.en.inputs[0]); t.links.new(s.en.outputs[0], s.bg.inputs[0]); w.cycles.sampling_method = 'MANUAL'; w.cycles.sample_map_resolution = 2048
        l = bpy.data.lights.new('key', 'SUN'); l.angle = math.radians(7); s.key = bpy.data.objects.new('key', l); s.key.rotation_mode = 'QUATERNION'; sc.collection.objects.link(s.key)   # 7 degrees wide: shadows sharp at the contact, soft far away
        c = bpy.data.cameras.new('cam'); s.cam = bpy.data.objects.new('cam', c); s.cam.rotation_mode = 'QUATERNION'; sc.collection.objects.link(s.cam); sc.camera = s.cam; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; c.dof.use_dof = True; c.dof.aperture_blades = 9; c.dof.aperture_rotation = .2; c.clip_start = .01; c.clip_end = 1e5
        for n, b in dict(rims=RIMS, top=RIMS+TOP+ROOM, studio=RIMS+TOP+FILL+ROOM, front=RIMS+TOP+FILL+ROOM+FRONT).items(): s.lights[n] = softboxes(b)
    def light(s, name, boxes, base=(.005, .006, .007)): s.lights[name] = softboxes(boxes, base)
    # ---------- materials ----------
    def _new(s, name): m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); s.mats[name] = m; return m, t, t.nodes.new('ShaderNodeOutputMaterial')
    def image(s, t, path, color=True): n = t.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(os.path.abspath(path), check_existing=True); n.image.colorspace_settings.name = 'sRGB' if color else 'Non-Color'; return n
    def metal(s, name, color, finish='turned', rough=.22, aniso=.5, groove=.006, marks=.2, scratches=.02, tint=None):
        """finish: turned, stripes, perlage, sunburst, brushed. Polished = rough .08, aniso .1, groove .001, marks .04. tint = path of an image printed on it (needs UVs)"""
        m, t, o = s._new(name); p = t.nodes.new('ShaderNodeBsdfPrincipled'); n = t.nodes.new('ShaderNodeScript'); n.mode = 'INTERNAL'; n.script = bpy.data.texts.get('metal.osl') or bpy.data.texts.load(f'{HERE}/metal.osl')
        if not cycles.osl.update_script_node(n, lambda ty, ms: print(ty, ms) if 'ERROR' in str(ty) else None): raise SystemExit('metal.osl did not compile')
        for k, v in dict(unit=s.unit, hairs=scratches, mode=FINISH[finish], aniso=aniso, rough=rough, amp=groove, cutm=marks, base=(*lin(color), 1)).items(): n.inputs[k].default_value = v
        if tint: t.links.new(s.image(t, tint).outputs[0], n.inputs['tint'])
        p.inputs['Metallic'].default_value = 1
        for a, b in (('Color', 'Base Color'), ('Rough', 'Roughness'), ('Aniso', 'Anisotropic'), ('Tangent', 'Tangent'), ('Normal', 'Normal')): t.links.new(n.outputs[a], p.inputs[b])
        t.links.new(p.outputs[0], o.inputs[0]); return m
    def surface(s, name, color=0x808080, rough=.5, color_map=None, bump_map=None, bump=.05, normal_map=None, rough_map=None, pores=0., pore_size=1., **principled):
        """anything that is not bare metal: plastic, rubber, leather, fabric, paint, gems. Maps come from photos or are painted. pores = procedural unevenness when there is no map. Extra arguments are Principled inputs with _ for spaces, e.g. Coat_Weight=1, Sheen_Weight=.5, Subsurface_Weight=.1, Transmission_Weight=1, IOR=1.5"""
        m, t, o = s._new(name); p = t.nodes.new('ShaderNodeBsdfPrincipled'); p.inputs['Base Color'].default_value = (*lin(color), 1); p.inputs['Roughness'].default_value = rough; L = t.links.new
        for k, v in principled.items(): p.inputs[k.replace('_', ' ')].default_value = v
        if color_map: L(s.image(t, color_map).outputs[0], p.inputs['Base Color'])
        if rough_map: L(s.image(t, rough_map, False).outputs[0], p.inputs['Roughness'])
        if normal_map: q = t.nodes.new('ShaderNodeNormalMap'); L(s.image(t, normal_map, False).outputs[0], q.inputs['Color']); L(q.outputs[0], p.inputs['Normal'])
        if bump_map or pores:
            b = t.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .8; b.inputs['Distance'].default_value = (bump if bump_map else pores)/s.unit
            if bump_map: L(s.image(t, bump_map, False).outputs[0], b.inputs['Height'])
            else: c = t.nodes.new('ShaderNodeTexCoord'); z = t.nodes.new('ShaderNodeTexNoise'); z.inputs['Scale'].default_value = s.unit/pore_size; z.inputs['Detail'].default_value = 6; L(c.outputs['Object'], z.inputs['Vector']); L(z.outputs[0], b.inputs['Height'])
            L(b.outputs[0], p.inputs['Normal'])
        L(p.outputs[0], o.inputs[0]); return m
    def clear(s, name='clear', ior=1.33):
        """thin window, lens or watch crystal: lets the light straight through and only adds the reflection, so what is behind stays clean"""
        m, t, o = s._new(name); mx = t.nodes.new('ShaderNodeMixShader'); f = t.nodes.new('ShaderNodeFresnel'); f.inputs[0].default_value = ior; g = t.nodes.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = .01
        ge = t.nodes.new('ShaderNodeNewGeometry'); out = t.nodes.new('ShaderNodeMath'); out.operation = 'SUBTRACT'; out.inputs[0].default_value = 1; t.links.new(ge.outputs['Backfacing'], out.inputs[1]); k = t.nodes.new('ShaderNodeMath'); k.operation = 'MULTIPLY'; t.links.new(f.outputs[0], k.inputs[0]); t.links.new(out.outputs[0], k.inputs[1])   # only the outside reflects, or a slanted view turns into a mirror
        for a, b in ((k, 0), (t.nodes.new('ShaderNodeBsdfTransparent'), 1), (g, 2)): t.links.new(a.outputs[0], mx.inputs[b])
        t.links.new(mx.outputs[0], o.inputs[0]); return m
    # ---------- shapes ----------
    def add(s, name, mesh, mat=None, parent=None, loc=(0, 0, 0), bevel=0, smooth=40, sub=0):
        """bevel in scene units: every real edge has one, and it is what catches the light. smooth = largest angle still shaded round"""
        o = bpy.data.objects.new(name, mesh); s.sc.collection.objects.link(o); o.rotation_mode = 'QUATERNION'; o.location = loc; o.parent = parent
        if mat: mesh.materials.clear(); mesh.materials.append(mat if not isinstance(mat, str) else s.mats[mat])
        if sub: x = o.modifiers.new('sub', 'SUBSURF'); x.levels = x.render_levels = sub
        if bevel: x = o.modifiers.new('bevel', 'BEVEL'); x.width = bevel; x.segments = 4; x.limit_method = 'ANGLE'; x.angle_limit = math.radians(35); x.harden_normals = True
        mesh.polygons.foreach_set('use_smooth', np.ones(len(mesh.polygons), bool)); mesh.set_sharp_from_angle(angle=math.radians(smooth)); return o
    def group(s, name, parent=None, loc=(0, 0, 0)): o = bpy.data.objects.new(name, None); s.sc.collection.objects.link(o); o.rotation_mode = 'QUATERNION'; o.parent = parent; o.location = loc; return o
    @staticmethod
    def mesh(v, f, name='m'): m = bpy.data.meshes.new(name); m.from_pydata([tuple(p) for p in v], [], f); m.validate(); m.update(calc_edges=True); return m
    @staticmethod
    def lathe(profile, n=256):
        """turn [(radius, z), ...] about z. Start and end at radius 0 for a closed solid. n >= 256, or close-ups show corners"""
        v, f, rows = [], [], []
        for r, z in profile:
            if r < 1e-6: rows.append([len(v)]*n); v.append((0, 0, z))
            else: rows.append(range(len(v), len(v)+n)); v += [(r*math.cos(2*math.pi*i/n), r*math.sin(2*math.pi*i/n), z) for i in range(n)]
        for a, b in zip(rows, rows[1:]):
            for i in range(n):
                q = list(dict.fromkeys((a[i], a[(i+1) % n], b[(i+1) % n], b[i])))
                if len(q) > 2: f.append(q)
        return Rig._out(Rig.mesh(v, f))
    @staticmethod
    def extrude(outline, z0, z1, holes=()):
        """a flat outline [(x, y), ...] with holes, given thickness"""
        c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = (z1-z0)/2
        for ring in (outline, *holes): sp = c.splines.new('POLY'); sp.points.add(len(ring)-1); sp.points.foreach_set('co', np.array([(x, y, 0, 1) for x, y in ring], 'f4').ravel()); sp.use_cyclic_u = True
        o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); m = bpy.data.meshes.new_from_object(o); bpy.data.objects.remove(o); m.transform(Matrix.Translation((0, 0, (z0+z1)/2))); return Rig._out(m)
    @staticmethod
    def loft(rings, close=True):
        """skin a list of equal-length rings of points: soles, bottles, handles, straps, anything whose section changes along its length"""
        n = len(rings[0]); v = [p for r in rings for p in r]; f = [(k*n+i, k*n+(i+1) % n, (k+1)*n+(i+1) % n, (k+1)*n+i) for k in range(len(rings)-1) for i in range(n)]
        if close: f += [tuple(range(n))[::-1], tuple(range((len(rings)-1)*n, len(rings)*n))]
        return Rig._out(Rig.mesh(v, f))
    @staticmethod
    def _out(m):
        import bmesh; b = bmesh.new(); b.from_mesh(m); bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-6); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(m); b.free(); return m   # faces turned the wrong way trace black
    @staticmethod
    def circle(x, y, r, n=192): return [(x+r*math.cos(2*math.pi*i/n), y+r*math.sin(2*math.pi*i/n)) for i in range(n)]
    def cut(s, o, tool, op='DIFFERENCE'): x = o.modifiers.new('cut', 'BOOLEAN'); x.object = tool; x.operation = op; x.solver = 'EXACT'; tool.hide_render = True; tool['tool'] = True; o.modifiers.move(len(o.modifiers)-1, 0); return o
    def screw(s, name, r, h, mat, parent=None, loc=(0, 0, 0), angle=0., slot=True):
        """a head with a really cut slot, chamfered; sits on z = 0. Vary the angle: screws never line up"""
        o = s.add(name, s.lathe([(0, -h), (r*.55, -h), (r*.55, 0), (r, 0), (r, h*.72), (r*.86, h), (0, h)], 128), mat, parent, loc, bevel=r*.05); o.rotation_quaternion = (math.cos(angle/2), 0, 0, math.sin(angle/2))
        if slot: w = r*.13; t = s.add(name+' slot', s.extrude([(-r*1.2, -w), (r*1.2, -w), (r*1.2, w), (-r*1.2, w)], h*.5, h*1.5), None, o); s.cut(o, t)
        return o
    # ---------- close-up fabric and leather ----------
    def thread(s, name, color=0xd9cfbc, rough=.62): return s.surface(name, color, rough, Sheen_Weight=.35, Sheen_Roughness=.4, Subsurface_Weight=.06, Subsurface_Scale=.1/s.unit)
    def leather(s, name, color=0x5a3626, grain=.55, depth=.038, rough=.46, worn=.12):
        """grain = size in mm of the pebbles, depth in mm. Three sizes of relief (pebbles, wrinkles, pores), duller in the creases, colour that is never quite even"""
        m, t, o = s._new(name); N = t.nodes.new; L = t.links.new; p = N('ShaderNodeBsdfPrincipled'); c = N('ShaderNodeTexCoord'); k = s.unit
        def noise(size, detail, inp=None): z = N('ShaderNodeTexNoise'); z.inputs['Scale'].default_value = k/size; z.inputs['Detail'].default_value = detail; L(inp or c.outputs['Object'], z.inputs['Vector']); return z
        def math2(op, a, b): q = N('ShaderNodeMath'); q.operation = op; [L(x, q.inputs[i]) if hasattr(x, 'links') else setattr(q.inputs[i], 'default_value', x) for i, x in enumerate((a, b))]; return q.outputs[0]
        w = N('ShaderNodeVectorMath'); w.operation = 'MULTIPLY_ADD'; L(noise(grain*1.6, 4).outputs['Color'], w.inputs[0]); w.inputs[1].default_value = (grain*.9/k,)*3; L(c.outputs['Object'], w.inputs[2])   # bends the cells, so they do not look like cracked glass
        def pebbles(size): v = N('ShaderNodeTexVoronoi'); v.feature = 'DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value = k/size; L(w.outputs[0], v.inputs['Vector']); r = N('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHERSTEP'; r.inputs['From Max'].default_value = .3; L(v.outputs['Distance'], r.inputs['Value']); return r.outputs[0]
        cell = pebbles(grain); h = math2('ADD', math2('ADD', math2('MULTIPLY', cell, .8), math2('MULTIPLY', pebbles(grain*.37), .28)), math2('ADD', math2('MULTIPLY', noise(grain*.12, 3).outputs[0], .22), math2('MULTIPLY', noise(grain*7, 2).outputs[0], .9)))   # flat-topped pebbles between fine creases, smaller creases across them, pores, slow waviness
        b = N('ShaderNodeBump'); b.inputs['Strength'].default_value = 1; b.inputs['Distance'].default_value = depth/k; L(h, b.inputs['Height']); L(b.outputs[0], p.inputs['Normal'])
        r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = 0; r.inputs['From Max'].default_value = 1; r.inputs['To Min'].default_value = rough+.2; r.inputs['To Max'].default_value = rough-.04; L(cell, r.inputs['Value']); L(r.outputs[0], p.inputs['Roughness'])
        x = N('ShaderNodeMix'); x.data_type = 'RGBA'; a = lin(color); x.inputs['A'].default_value = (*[q*(1-worn*3) for q in a], 1); x.inputs['B'].default_value = (*[min(1, q*(1+worn*2)) for q in a], 1); L(noise(grain*9, 5).outputs[0], x.inputs['Factor']); L(x.outputs['Result'], p.inputs['Base Color']); L(p.outputs[0], o.inputs[0]); return m
    def stitch(s, name, body, path, mat, length=3., gap=.8, thread=.6, slant=9., plies=3, fibres=11, sink=.62, fuzz=5, seed=1):
        """Real sewing along a path [(x, y, z), ...] near the surface of `body` (its own coordinates, all sizes in scene units). Bakes the body's modifiers, refines its mesh along the seam and presses a groove and needle holes into it, then lays twisted multi-strand thread that dives into the holes.
        sink = how much of the thread's thickness lies below the surface. fuzz = loose fibres per stitch. Call it last, after bevels and cuts. Give one call per seam."""
        from scipy.spatial import cKDTree
        rng = np.random.default_rng(seed); dg = bpy.context.evaluated_depsgraph_get(); dg.update(); me = bpy.data.meshes.new_from_object(body.evaluated_get(dg)); body.modifiers.clear(); body.data = me
        P = np.array(path, float); cum = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; at = lambda q: np.array([np.interp(q, cum, P[:, i]) for i in range(3)]); n = max(1, int((cum[-1]+gap)/(length+gap))); lead = (cum[-1]-n*(length+gap)+gap)/2
        from mathutils.bvhtree import BVHTree
        tree = BVHTree.FromPolygons([v.co for v in me.vertices], [q.vertices for q in me.polygons]); snap = lambda q: [np.array(x) for x in tree.find_nearest(Vector(at(q)))[:2]]
        D, S, holes = thread, [], []
        for i in range(n):
            a = lead+i*(length+gap); (A, na), (B, nb) = snap(a), snap(a+length); u = na+nb; u /= np.linalg.norm(u); d = B-A; d /= np.linalg.norm(d); b = np.cross(u, d); k = math.tan(math.radians(slant+rng.normal(0, 1.2)))*length/2; j = rng.normal(0, D*.05, 2); A = A+b*(k+j[0]); B = B-b*(k+j[1]); S.append((A, B, u)); holes += [A, B]
        seam = [(A+(B-A)*q, 1.) for A, B, _ in S for q in np.linspace(0, 1, max(8, int(length/D*5)))]+[(B+(A2-B)*q, .55) for (_, B, _), (A2, _, _) in zip(S, S[1:]) for q in (.25, .5, .75)]
        sp = np.array([q for q, _ in seam]); sk = np.array([k for _, k in seam]); ups = np.array([u for _, _, u in S for _ in range(max(8, int(length/D*5)))]+[u for _, _, u in S[:-1] for _ in range(3)]); kd = cKDTree(sp); hd = cKDTree(np.array(holes))
        me.calc_loop_triangles(); T = np.empty(len(me.loop_triangles)*3, 'i4'); me.loop_triangles.foreach_get('vertices', T); T = T.reshape(-1, 3); X = np.empty(len(me.vertices)*3, 'f4'); me.vertices.foreach_get('co', X); X = X.reshape(-1, 3).astype(float); TL = np.empty(T.size, 'i4'); me.loop_triangles.foreach_get('loops', TL); tm = np.empty(len(T), 'i4'); me.loop_triangles.foreach_get('material_index', tm); uv = None
        if me.uv_layers.active: uv = np.empty(len(me.loops)*2, 'f4'); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)[TL].reshape(-1, 3, 2)
        X, back = np.unique(np.round(X, 5), axis=0, return_inverse=True); T = back.ravel()[T]; ok = (T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 2] != T[:, 0]); T, tm, uv = T[ok], tm[ok], uv[ok] if uv is not None else None
        for _ in range(18):   # cut long edges near the seam in half until the groove has enough points to bend
            e = np.sort(np.stack([T, np.roll(T, -1, 1)], -1).reshape(-1, 2), 1); key, inv = np.unique(e[:, 0].astype('i8')*len(X)+e[:, 1], return_inverse=True); e = np.stack([key//len(X), key % len(X)], 1); l = np.linalg.norm(X[e[:, 0]]-X[e[:, 1]], axis=1); mid = (X[e[:, 0]]+X[e[:, 1]])/2; big = np.flatnonzero(l > D*.16); r = kd.query(mid[big])[0]-l[big]/2; big = big[(r < D*5) & (l[big] > D*.16*(1+np.maximum(0, r-D)*2.5/D))]
            if not len(big): break
            new = np.full(len(e), -1); new[big] = len(X)+np.arange(len(big)); X = np.concatenate([X, mid[big]]); M = new[inv].reshape(-1, 3); cnt = (M >= 0).sum(1); rot = np.where(cnt == 1, np.argmax(M >= 0, 1), np.where(cnt == 2, (np.argmin(M >= 0, 1)+1) % 3, 0)); ix = (rot[:, None]+np.arange(3)) % 3; row = np.arange(len(T))[:, None]; T, M = T[row, ix], M[row, ix]; U = uv[row, ix] if uv is not None else np.zeros((len(T), 3, 2)); h2 = (U+np.roll(U, -1, 1))/2; c6 = np.concatenate([T, M], 1); u6 = np.concatenate([U, h2], 1)
            out = [(k, p) for k, ps in {0: [(0, 1, 2)], 1: [(0, 3, 2), (3, 1, 2)], 2: [(3, 1, 4), (0, 3, 4), (0, 4, 2)], 3: [(0, 3, 5), (3, 1, 4), (5, 4, 2), (3, 4, 5)]}.items() for p in ps]; pick = [cnt == k for k, _ in out]; T = np.concatenate([c6[q][:, p] for q, (_, p) in zip(pick, out)]); uv = np.concatenate([u6[q][:, p] for q, (_, p) in zip(pick, out)]) if uv is not None else None; tm = np.concatenate([tm[q] for q in pick])
        fn = np.cross(X[T[:, 1]]-X[T[:, 0]], X[T[:, 2]]-X[T[:, 0]]); nv = np.stack([sum(np.bincount(T[:, c], fn[:, a], len(X)) for c in range(3)) for a in range(3)], 1); nv /= np.maximum(np.linalg.norm(nv, axis=1), 1e-12)[:, None]; r, i = kd.query(X); go = (r < D*4) & ((nv*ups[i]).sum(1) > .2); x = r/D; h = hd.query(X)[0]
        X -= nv*(go*D*(sink*1.05*sk[i]*np.exp(-(x/.55)**4)+.12*np.exp(-(x/1.7)**2)+1.3*np.exp(-np.minimum(h/D/.42, 9)**4)))[:, None]   # the bed of the thread, the leather pulled down around it, the needle hole
        old = me; me = bpy.data.meshes.new(old.name); [me.materials.append(q) for q in old.materials]; me.vertices.add(len(X)); me.vertices.foreach_set('co', X.astype('f4').ravel()); me.loops.add(T.size); me.loops.foreach_set('vertex_index', T.ravel().astype('i4')); me.polygons.add(len(T)); me.polygons.foreach_set('loop_start', np.arange(len(T), dtype='i4')*3); me.polygons.foreach_set('material_index', tm.astype('i4')); me.update(calc_edges=True)
        if uv is not None: me.uv_layers.new(name='uv').data.foreach_set('uv', uv.astype('f4').ravel())
        me.polygons.foreach_set('use_smooth', np.ones(len(T), bool)); me.set_sharp_from_angle(angle=math.radians(85)); body.data = me
        V, F, c0 = [], [], 0; ts = np.linspace(0, 1, 72)
        def tube(C, r, m=7):
            nonlocal c0
            T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; X = np.cross(T, up0); X /= np.linalg.norm(X, axis=1)[:, None]; Y = np.cross(T, X); q = np.arange(m)*2*np.pi/m; r = np.broadcast_to(r, len(C))[:, None, None]
            V.append((C[:, None]+r*(np.cos(q)[None, :, None]*X[:, None]+np.sin(q)[None, :, None]*Y[:, None])).reshape(-1, 3)); i, j = np.meshgrid(np.arange(len(C)-1), np.arange(m), indexing='ij'); k = (j+1) % m; F.append((np.stack([i*m+j, i*m+k, (i+1)*m+k, (i+1)*m+j], -1)+c0).reshape(-1, 4)); c0 += len(C)*m
        for A, B, u in S:
            up0 = u; d = (B-A)/np.linalg.norm(B-A); b = np.cross(u, d); L0 = np.linalg.norm(B-A); w = np.abs(2*ts-1); high = D*(.5-sink+rng.normal(0, .02)); C = A+np.outer(ts, B-A)+np.outer(high-D*1.7*w**9-D*.12*w**2, u); ph = rng.uniform(0, 7); turns = L0/(D*3.3)*rng.uniform(.94, 1.06); R = D*.27; pinch = 1-.14*w**4
            f2 = lambda ang, r: np.cos(ang)[:, None]*b*r[:, None]+np.sin(ang)[:, None]*u*r[:, None]
            for p in range(plies):
                a = ph+2*np.pi*(p/plies+turns*ts); Q = C+f2(a, R*pinch); tube(Q, D*.205*pinch)
                for q in range(fibres): g = 2*np.pi*(q/fibres-turns*1.7*ts)+rng.normal(0, .12); tube(Q+f2(g, D*.2*pinch*(1+.05*np.sin(ts*rng.uniform(5, 14)+q))), D*.052*rng.uniform(.8, 1.15), 5)
            for q in range(fuzz):   # loose fibres: hair-thin, short, they catch the rim light
                c = rng.integers(8, 60); e = np.linspace(0, 1, 9)[:, None]; g = rng.uniform(.1, 3.04); o = math.cos(g)*b+math.sin(g)*u; tube(C[c]+o*D*.46+e*D*rng.uniform(.3, .9)*(d*rng.choice((-1, 1))+o*.5)-e**2*D*.35*o+e**2*rng.normal(0, .15)*D*b, D*.011*(1-.6*e[:, 0]), 4)
        V = np.concatenate(V).astype('f4'); F = np.concatenate(F); m = bpy.data.meshes.new(name); m.vertices.add(len(V)); m.vertices.foreach_set('co', V.ravel()); m.loops.add(F.size); m.loops.foreach_set('vertex_index', F.ravel().astype('i4')); m.polygons.add(len(F)); m.polygons.foreach_set('loop_start', np.arange(len(F), dtype='i4')*4); m.update(calc_edges=True); return s.add(name, m, mat, body, smooth=180)
    def weave(s, name, mat, width, height, pitch=.5, thread=.46, floats=1, shape=None, parent=None, seed=1):
        """Real cloth: every yarn is a twisted two-ply thread going over and under. floats = 1 plain weave or canvas, 2 twill or denim. shape(x, y) -> ((px, py, pz), (nx, ny, nz)) lays it over a body, else it is flat. Put a dark surface just under it. For close-ups of a patch: about 700 vertices per crossing, use bump maps for whole garments"""
        rng = np.random.default_rng(seed); nx, ny = int(width/pitch), int(height/pitch); V, F, c0 = [], [], 0; D = thread; per = 10; m = 6; sm = lambda q: np.convolve(np.pad(q, per//2, 'edge'), np.hanning(per+3)[1:-1]/np.hanning(per+3)[1:-1].sum(), 'same')[per//2:-(per//2)]
        for warp in (0, 1):
            for i in range(ny if warp == 0 else nx):
                n = nx if warp == 0 else ny; t = np.arange(n*per+1)/per; j = np.minimum(t.astype(int), n-1); over = ((i+j)//floats % 2 if floats == 1 else ((i+j) % 4 < 2).astype(int)); z = sm((over*2.-1) if warp == 0 else -(over*2.-1))*D*.42; wob = np.interp(t, np.linspace(0, n, 2+n//4), rng.normal(0, .05*D, 2+n//4)); ph = rng.uniform(0, 7); a = t*pitch; c = (i+.5)*pitch+wob
                for p in range(2):
                    g = ph+p*np.pi+a/(D*2.6)*2*np.pi
                    for q in range(6):
                        e = 2*np.pi*q/6-a/(D*2.2)*2*np.pi; l = c+np.cos(g)*D*.21+np.cos(e)*D*.16; h = z+np.sin(g)*D*.15+np.sin(e)*D*.14; r = D*.085*rng.uniform(.85, 1.15); X, Y = (a, l) if warp == 0 else (l, a); w = np.arange(m)*2*np.pi/m
                        x = X[:, None]+(r*np.cos(w) if warp else 0)-width/2; y = Y[:, None]+(0 if warp else r*np.cos(w))-height/2; v = np.stack(np.broadcast_arrays(x, y, h[:, None]+r*np.sin(w)), -1); V.append(v.reshape(-1, 3)); A, B = np.meshgrid(np.arange(len(a)-1), np.arange(m), indexing='ij'); k = (B+1) % m; f = np.stack([A*m+B, A*m+k, (A+1)*m+k, (A+1)*m+B], -1); F.append(((f[..., ::-1] if warp else f)+c0).reshape(-1, 4)); c0 += len(a)*m
        V = np.concatenate(V); F = np.concatenate(F)
        if shape: q = [shape(x, y) for x, y in V[:, :2]]; V = np.array([a for a, _ in q])+np.array([b for _, b in q])*V[:, 2:]
        o = bpy.data.meshes.new(name); o.vertices.add(len(V)); o.vertices.foreach_set('co', V.astype('f4').ravel()); o.loops.add(F.size); o.loops.foreach_set('vertex_index', F.ravel().astype('i4')); o.polygons.add(len(F)); o.polygons.foreach_set('loop_start', np.arange(len(F), dtype='i4')*4); o.update(calc_edges=True); return s.add(name, Rig._out(o), mat, parent, smooth=180)
    # ---------- one frame ----------
    def look(s, eye, target, fov=26, roll=0.):
        z = (Vector(eye)-Vector(target)).normalized(); x = Vector((0, 1, 0)).cross(z); x = x.normalized() if x.length > 1e-4 else Vector((1, 0, 0)); y = z.cross(x); M = Matrix((x, y, z)).transposed().to_4x4()@Matrix.Rotation(roll, 4, 'Z'); s.cam.matrix_basis = Matrix.Translation(eye)@M; s.cam.data.lens = 18/math.tan(math.radians(fov/2))
    def _state(s): return {o: (o.location.copy(), o.rotation_quaternion.copy() if o.rotation_mode == 'QUATERNION' else o.matrix_basis.to_quaternion(), o.scale.copy()) for o in s.sc.objects if o is not s.key}
    def frame(s, scene, f, path):
        shot, u, t, t0, t1 = locate(scene, f); h = .25/s.fps; st = []
        def go(x):
            x = min(t1-1e-4, max(t0, x)); r = scene.pose(s, shot, (x-t0)/(t1-t0), x); tg = r.get('target', (0, 0, 0)); s.look(r['eye'], tg, r.get('fov', 26), r.get('roll', 0)); return r
        for x in (t-h, t+h): go(x); st.append(s._state())
        r = go(t); L = dict(light='studio', env=0., ei=1., key=.8, key_from=(-.5, .8, .6), ap=1.); L.update(r)
        for o in st[0]: s._keys(o, st[0][o], st[1][o])
        s.en.image = s.lights[L['light']]; s.mp.inputs['Rotation'].default_value = (0, -L['env'], 0); s.bg.inputs[1].default_value = L['ei']; s.key.data.energy = L['key']*1.6; s.key.rotation_quaternion = Vector(L['key_from']).to_track_quat('Z', 'Y')
        d = L.get('focus') or (Vector(L['eye'])-Vector(L.get('target', (0, 0, 0)))).length; c = s.cam.data; c.dof.focus_distance = d; c.dof.aperture_fstop = (c.lens*1e-3)/(2*max(1e-4, L['ap'])*d*.0074)
        s.sc.cycles.seed = f+int(os.environ.get('SEED', 0)); s.sc.frame_set(1); s.sc.render.filepath = path+'.tmp.exr'; bpy.ops.render.render(write_still=True); os.replace(path+'.tmp.exr', path)
    def _keys(s, o, A, B):
        same = all((a-b).magnitude < 1e-7 if hasattr(a-b, 'magnitude') else False for a, b in zip(A, B))
        if same and o not in s.anim: o.location, o.scale = A[0], A[2]; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = A[1]; return
        if o not in s.anim:
            o.rotation_mode = 'QUATERNION'; o.animation_data_clear()
            for q in (.75, 1.25):
                for p in ('location', 'rotation_quaternion', 'scale'): o.keyframe_insert(p, frame=q)
            fc = {(c.data_path, c.array_index): c for c in o.animation_data.action.layers[0].strips[0].channelbags[0].fcurves}; s.anim[o] = fc
            for c in fc.values():
                for k in c.keyframe_points: k.interpolation = 'LINEAR'
        fc = s.anim[o]; q1 = B[1] if A[1].dot(B[1]) >= 0 else -B[1]
        for i, v in enumerate((A, (B[0], q1, B[2]))):
            for p, w in zip(('location', 'rotation_quaternion', 'scale'), v):
                for k, x in enumerate(w): fc[(p, k)].keyframe_points[i].co = (.75+.5*i, x)
        for c in fc.values(): c.update()
        o.animation_data.action.update_tag()
    def fingerprint(s, scene):
        """the same on every machine, or their frames will flicker against each other"""
        h = hashlib.sha256(); n = total(scene)
        for o in sorted(s.sc.objects, key=lambda o: o.name):
            if o.type == 'MESH': a = np.empty(len(o.data.vertices)*3, 'f4'); o.data.vertices.foreach_get('co', a); h.update(o.name.encode()+np.round(a, 4).tobytes())
        for f in range(0, n, max(1, n//40)):
            shot, u, t, *_ = locate(scene, f); r = scene.pose(s, shot, u, t); h.update(json.dumps([shot, [round(float(x), 4) for x in r['eye']]]).encode())
        return h.hexdigest()[:16]
def total(scene): return round(sum(d for _, d in scene.SHOTS)*scene.FPS)
def locate(scene, f):
    t = f/scene.FPS; a = 0.
    for i, (n, d) in enumerate(scene.SHOTS):
        if t < a+d-1e-6 or i == len(scene.SHOTS)-1: return n, (t-a)/d, t, a, a+d
        a += d
