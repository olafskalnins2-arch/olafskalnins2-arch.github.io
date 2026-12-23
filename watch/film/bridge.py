"""Joins two shots of the 20 second cut without a jump: new frames in which the camera and the light run on smoothly, while parts that move keep their own speed.
python bridge.py <export dir> <new dir> [on|off]   on = the strap goes on (25 frames between film frames 1106 and 1165), off = it comes off (30 between 300 and 361)
Frames 0-1 and the last two are the neighbours, for grade.py; trace.py renders the ones between"""
import sys, os, json, numpy as np
src, dst = map(os.path.abspath, sys.argv[1:3]); os.makedirs(dst, exist_ok=True); OFF = sys.argv[3:] == ['off']; A, B, N = (300, 361, 31) if OFF else (1106, 1165, 26); G = (1., .8) if OFF else (.9, 1.)   # exposure of the two shots in grade.py
M = json.load(open(f'{src}/meta.json')); F, names = M['frames'], M['nodes']; n = len(names); C = np.fromfile(f'{src}/cams.bin', 'f4').reshape(-1, 2, 16).astype(float); X = np.memmap(f'{src}/mats.bin', 'f4', 'r').reshape(-1, 2, n, 16)
herm = lambda u, a, b, da, db: (2*u**3-3*u*u+1)*a+(u**3-2*u*u+u)*N*da+(3*u*u-2*u**3)*b+(u**3-u*u)*N*db   # value and speed match on both sides
def sph(f): m = C[f, 0]; b, p, d = m[8:11], m[12:15], F[f]['d']; return np.array([np.arctan2(b[0], b[2]), np.arcsin(b[1]), d, *(p-b*d)])
def cam(q):
    b = np.array([np.sin(q[0])*np.cos(q[1]), np.sin(q[1]), np.cos(q[0])*np.cos(q[1])]); r = np.cross((0, 1, 0), b); r /= np.linalg.norm(r); m = np.eye(4); m[:3, 0], m[:3, 1], m[:3, 2], m[:3, 3] = r, np.cross(b, r), b, q[3:]+b*q[2]; return m.T.ravel()
print('camera check', np.abs(cam(sph(A))-C[A, 0]).max().round(4), np.abs(cam(sph(B))-C[B, 0]).max().round(4))
fr, cs, ms = [], [], []
for i in range(N+3):
    k = i-1; s = A+k if k <= 0 else B+k-N if k >= N else None
    if s is not None: q = dict(F[s]); c = C[s, 0]; m = np.array(X[s, 0]); g = G[k > 0]
    else:
        u = k/N; h = lambda f: herm(u, f(A), f(B), f(A)-f(A-1), f(B+1)-f(B)); q = dict(F[A]); v = h(sph); c = cam(v); o = max(339, B-N+k) if OFF else min(A+k, 1121); m = np.array(X[o, 0]); g = G[0]+(G[1]-G[0])*u*u*(3-2*u); w = int(round(A+(B-A)*u))
        for x in ('Minute hand', 'Hour hand', 'Small seconds hand'): j = names.index(x); m[j] = X[w, 0, j]
        for x in ('env', 'ei', 'sun', 'glow', 'fade'): q[x] = float(h(lambda f: F[f][x]))
        z = h(lambda f: np.array(F[f]['sd'], float)); q['sd'] = (z/np.linalg.norm(z)).tolist(); q['d'] = float(v[2])
    q['shot'] = 'close'; q['ex'] = F[A]['ex']*g/.9; fr.append(q); cs += [c, c]; ms += [m, m]
for f in os.listdir(src):
    if f not in ('meta.json', 'mats.bin', 'cams.bin') and not os.path.lexists(f'{dst}/{f}'): os.symlink(f'{src}/{f}', f'{dst}/{f}')
M['frames'] = fr; json.dump(M, open(f'{dst}/meta.json', 'w')); np.array(cs, 'f4').tofile(f'{dst}/cams.bin'); np.array(ms, 'f4').tofile(f'{dst}/mats.bin')
P = np.array(cs)[::2, 12]; print('camera x', P.round(1).tolist()); print('env', [round(q['env'], 2) for q in fr]); print('sun', [round(q['sun'], 2) for q in fr], 'ei', [round(q['ei'], 2) for q in fr]); print('strap', [round(float(x[names.index('Strap, hole side'), 13]), 2) for x in ms[::2]][:14])
