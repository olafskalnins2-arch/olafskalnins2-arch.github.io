"""The film lab: joins noise-free neighbours in time, then lens glow, exposure, tone curve, grain.
python grade.py <export dir> <exr dir> <out dir> <first> <last> [step]"""
import os, sys, json, cv2, OpenEXR, numpy as np; from multiprocessing import Pool
cv2.setNumThreads(1); ex, src, out, a, b = *sys.argv[1:4], int(sys.argv[4]), int(sys.argv[5]); step = int(sys.argv[6]) if len(sys.argv) > 6 else 1
F = json.load(open(f'{ex}/meta.json'))['frames']; W = int(os.environ.get('OUTW', 1080)); H = W*16//9; os.makedirs(out, exist_ok=True); EX = float(os.environ.get('EX', 1.45)); GAIN = dict(open=.8, markers=2.7, seconds=1.4, escapement=1.35, crown=1.15, close=.9, descend=1.1)
def rd(f):   # blue, green, red, alpha
    p = f'{src}/f{f:04d}.exr'
    if not os.path.exists(p): return None
    x = OpenEXR.File(p).channels(); x = x['RGBA'].pixels[..., [2, 1, 0, 3]] if 'RGBA' in x else np.stack([x[k].pixels for k in 'BGRA'], -1); return np.nan_to_num(np.clip(x, 0, 200)).astype('f4')
lum = lambda x: x[..., 0]*.11+x[..., 1]*.59+x[..., 2]*.3
enc = lambda x: x/(1+x); dec = lambda x: x/np.maximum(1-x, 1e-3)
def lab(f):
    c = rd(f)
    if c is None: return
    q = F[f]; e = enc(c); acc, wt = e.copy(), np.ones(e.shape[:2], 'f4'); g8 = lambda z: (np.clip(lum(z), 0, 1)**.5*255).astype('u1'); G = g8(e); h, w = G.shape; X, Y = np.meshgrid(np.arange(w, dtype='f4'), np.arange(h, dtype='f4')); dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    for d in (-2, -1, 1, 2):
        if not (0 <= f+d < len(F) and F[f+d]['shot'] == q['shot']): continue
        n = rd(f+d)
        if n is None: continue
        n = enc(n); fl = dis.calc(G, g8(n), None); m = cv2.remap(n, X+fl[..., 0], Y+fl[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); df = cv2.GaussianBlur(np.abs(m-e).max(2), (0, 0), 1.2); k = (.9 if abs(d) == 1 else .6)*np.exp(-(df/(.012+.10*lum(e)))**2); acc += m*k[..., None]; wt += k
    e = acc/wt[..., None]; e = cv2.resize(e, (W, H), interpolation=cv2.INTER_CUBIC) if w != W else e; e = np.clip(e, 0, .9999); s = W/1080
    e = np.clip(e+np.clip(e-cv2.GaussianBlur(e, (0, 0), 1.3*s), -.05, .05)*float(os.environ.get('SHARP', 0)), 0, .9999); x = dec(e); al = x[..., 3:].copy(); al = np.clip(e[..., 3:]*2, 0, 1); x = x[..., :3]
    # glass in front of the sensor: a tight halo and a wide faint veil, both from the real highlights
    sm = cv2.resize(np.minimum(x, 12), (W//4, H//4), interpolation=cv2.INTER_AREA); veil = sum(cv2.GaussianBlur(sm, (0, 0), r*s)*k for r, k in ((1.5, .035), (5, .02), (18, .014), (50, .008))); x = x*.95+cv2.resize(veil, (W, H), interpolation=cv2.INTER_LINEAR)
    yy, xx = np.mgrid[0:H, 0:W].astype('f4'); u, v = xx/W-.5, (yy/H-.5)*16/9; r = np.hypot(u, v); bg = np.array([.0060, .0050, .0035], 'f4')*(.35+q['glow']*.25)*np.exp(-((u/.55)**2+((v+.05)/.75)**2))[..., None]
    x = (x+bg*(1-al))*(EX*GAIN.get(q['shot'], 1)*q.get('ex', .9)/.9)*(1-.42*np.clip((r-.35)/.65, 0, 1)**1.5)[..., None]
    o = np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0, 1)**(1/2.2); o = o+(o*o*(3-2*o)-o)*.22; y = lum(o)[..., None]; gold = np.clip((o[..., 1:2]-o[..., 0:1])*2.2, 0, 1); o = y+(o-y)*(.82-.2*gold)
    rng = np.random.default_rng(f); gr = cv2.GaussianBlur(rng.standard_normal((H, W)).astype('f4'), (0, 0), .65*s)*1.9; o = o+(gr*(.004+.010*np.sqrt(np.clip(y[..., 0], 0, 1))*(1-y[..., 0])))[..., None]
    cv2.imwrite(f'{out}/f{f:04d}.png', (np.clip(o*q['fade'], 0, 1)*255+rng.random((H, W, 1))-.0).clip(0, 255).astype('u1'), [cv2.IMWRITE_PNG_COMPRESSION, 1])
if __name__ == '__main__':
    fs = [int(x) for x in os.environ['FR'].split()] if 'FR' in os.environ else range(a, b+1, step)
    with Pool(int(os.environ.get('P', 4))) as p: p.map(lab, fs, 4)
