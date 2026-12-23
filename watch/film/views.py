"""Stills of the finished watch from any angle, for checking the model: python views.py <export dir> <new dir>, then trace.py and grade.py on the new dir."""
import sys, os, json, math, numpy as np
src, dst = map(os.path.abspath, sys.argv[1:3]); os.makedirs(dst, exist_ok=True)
for f in os.listdir(src):
    if f not in ('meta.json', 'mats.bin', 'cams.bin') and not os.path.exists(f'{dst}/{f}'): os.symlink(f'{src}/{f}', f'{dst}/{f}')
M = json.load(open(f'{src}/meta.json')); n = len(M['nodes']); base = 325; mats = np.fromfile(f'{src}/mats.bin', 'f4').reshape(-1, 2, n, 16)
#        name        azimuth, height, distance, looking at, aperture, light turn, extra
VIEWS = [('front', 0, 2, 215, (0, 0, 0), .4, -.3, {}), ('three-quarter left', -32, 14, 200, (0, 0, 0), .5, -.2, {}), ('three-quarter right', 36, 10, 190, (2, 0, 0), .5, .3, {}), ('crown side', 84, 6, 120, (8, 0, -2), .7, .9, {}), ('from below', -14, -30, 180, (0, -6, 0), .5, .2, {}), ('lying low', 24, 58, 150, (0, 2, 0), .7, -.6, {}),
         ('back', 180, 2, 150, (0, 0, -6), .4, 2.9, {}), ('back three-quarter', 146, 22, 125, (0, 0, -6), .7, 2.6, {}), ('buckle', 16, 34, 95, (0, 52, -24), .8, .2, {}), ('stitches', 24, 8, 34, (8.2, -31, -5), 1.0, 1.6, dict(ei=1.1)), ('sub dial', -12, -28, 36, (0, -7, 1.5), 1.0, .3, dict(hide=1)), ('hands and markers', -30, -34, 40, (3, 4, 2), 1.1, .8, dict(hide=1)), ('lug and crown', 58, 24, 62, (17, 7, -1), 1.0, .4, {}), ('movement close', 164, 30, 62, (2, 3, -6), 1.1, 2.5, dict(back=1)), ('strap holes', -38, 6, 90, (0, -52, -38), .8, .2, {})]
F, C = [], []
for name, az, el, d, tg, ap, env, kw in VIEWS:
    a, e = math.radians(az), math.radians(el); back = np.array([math.sin(a)*math.cos(e), math.sin(e), math.cos(a)*math.cos(e)]); right = np.cross((0, 1, 0), back); right /= np.linalg.norm(right); up = np.cross(back, right); m = np.eye(4); m[:3, 0], m[:3, 1], m[:3, 2], m[:3, 3] = right, up, back, np.array(tg)+back*d
    sd = -1.1*right+1.7*up+.9*back; f = dict(M['frames'][base]); vis = list(f['vis'])
    if kw.get('hide'): vis = [0 if q == 'Sapphire crystal' else v for q, v in zip(M['nodes'], vis)]
    if kw.get('back'): vis = [0 if q in ('Display caseback', 'Back gasket') else v for q, v in zip(M['nodes'], vis)]
    f.update(shot=name, vis=vis, d=d, ap=ap, set=3, env=env, ei=kw.get('ei', 1.), sun=.8, sd=(sd/np.linalg.norm(sd)).tolist(), glow=5 if d > 110 else 0, fade=1.); F.append(f); C += [m.T.ravel()]*2
M['frames'] = F; json.dump(M, open(f'{dst}/meta.json', 'w')); np.repeat(mats[base:base+1, :1], 2, 1).repeat(len(F), 0).astype('f4').tofile(f'{dst}/mats.bin'); np.array(C, 'f4').tofile(f'{dst}/cams.bin'); print(len(F), 'views')
