"""Sound effects for the watch film: soft, deep and wide, synthesised and timed from the same numbers as film.js.
python3 film/sound.py out.wav [gain]"""
import sys, os, json, numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from scipy.io import wavfile
CUT = [(a/30, (b+1)/30) for a, b in json.load(open(os.environ['CUT']))] if 'CUT' in os.environ else [(0., 40.)]   # the parts of the film that are kept, in seconds
OUT = np.concatenate([[0], np.cumsum([b-a for a, b in CUT])]); SR, LEN = 48000, round(float(OUT[-1]), 3); N = int(SR*LEN); rng = np.random.default_rng(5); TAU = 2*np.pi
dry, room, hall = (np.zeros((N+SR*8, 2)) for _ in range(3))
T = lambda d: np.arange(int(d*SR))/SR
def filt(x, kind, f, o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x, axis=0)
def ss(a, b, x): u = np.clip((np.asarray(x, float)-a)/(b-a), 0, 1); return u*u*(3-2*u)
def smoother(u): u = np.clip(u, 0, 1); return u**3*(u*(6*u-15)+10)
def moved(x, t):
    """where a sound goes in a shorter cut. What counts is its loudest moment: kept with its picture, moved along when it belongs to a cut, dropped otherwise"""
    if len(CUT) == 1 or len(x) >= N: return t
    e = np.abs(x if x.ndim == 1 else x.mean(1)); e = uniform_filter1d(e, 2400); p = t+np.argmax(e)/SR; n = [k for k, (a, b) in cuts.items() if a-.12 <= p < b-.12] or ['final']; a, b = cuts[n[0]]
    for (u, v), o in zip(CUT, OUT):
        if a-.01 <= u < b: return t-u+o if u-.05 <= p < v else t-a+o if p-a < .2 or (t <= a+.12 and len(x) > SR) else None
def put(x, t, g=1., pan=0., r=.2, h=0.):
    """place a mono or stereo sound; r = small room, h = long hall"""
    x = np.asarray(x); t = moved(x, t)
    if t is None: return
    i = int(t*SR)
    if i < 0: x = x[-i:]; i = 0
    if x.ndim == 1: p = (np.clip(pan, -1, 1)+1)*np.pi/4; x = np.stack([x*np.cos(p), x*np.sin(p)], 1)*1.41
    x = x[:len(dry)-i]*g; j = slice(i, i+len(x)); dry[j] += x; room[j] += x*r; hall[j] += x*h
def pink(d, ch=2):
    n = int(d*SR); f = np.fft.rfftfreq(n, 1/SR); f[0] = f[1]; y = np.stack([np.fft.irfft(np.fft.rfft(rng.standard_normal(n))/np.sqrt(f), n) for _ in range(ch)], 1); return y/y.std()
def air(d, lo, hi, peak=.5, a=2., width=1.):
    """a breath of air whose tone opens and closes with its loudness; stereo, no hard edges"""
    n = int(d*SR); u = np.arange(n)/n; e = np.where(u < peak, np.sin(np.pi/2*np.clip(u/peak, 0, 1)), np.cos(np.pi/2*np.clip((u-peak)/(1-peak), 0, 1))).clip(0, 1)**a; x = pink(d); out = np.zeros_like(x)
    bands = np.geomspace(lo, hi, 7)
    for k in range(6):   # louder = brighter
        out += filt(x, 'band', (bands[k], bands[k+1]), 1)*(e**(1+k*.75))[:, None]
    m = out.mean(1, keepdims=True); return filt(m+(out-m)*width, 'low', 1400, 1)*.36
def pan_move(x, a, b): p = (np.linspace(a, b, len(x))+1)*np.pi/4; return x*np.stack([np.cos(p), np.sin(p)], 1)*1.41
def sub(d=1.6, f0=62, f1=36, att=.012, warm=.6):
    """a soft low drop, felt more than heard, with a little warmth so small speakers show it"""
    t = T(d); ph = TAU*np.cumsum(f1+(f0-f1)*np.exp(-t/.11))/SR; e = (1-np.exp(-t/att))*np.exp(-t/(d*.26))*np.clip((d-t)/.1, 0, 1); return (np.sin(ph)+warm*np.tanh(2.2*np.sin(ph))*.5+.16*np.sin(2*ph)*np.exp(-t/.25))*e
def body(f, d, ratios, damp, att=.0012, seed=0):
    """a struck object as a bank of damped modes; high modes die first, which is what makes it sound solid and not like a beep"""
    r = np.random.default_rng(seed); t = T(d); y = np.zeros_like(t)
    for k, q in enumerate(ratios):
        fr = f*q*(1+r.uniform(-.012, .012))
        if fr < 14000: y += np.sin(TAU*fr*t+r.uniform(0, 6))*np.exp(-t/(damp/(1+.9*k)))*(.78**k)
    return y*(1-np.exp(-t/att))*np.clip((d-t)/.01, 0, 1)
def tap(ms, lo, hi, att=.0008): t = T(.06); return filt(rng.standard_normal(len(t)), 'band', (lo, hi), 1)*np.exp(-t/(ms/1000))*(1-np.exp(-t/att))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
METAL = (1, 1.58, 2.24, 2.92, 3.76, 4.9); SOLID = (1, 1.43, 1.98, 2.71)
STEEL = (1, 1.34, 1.87, 2.41, 3.12, 3.9)
def snap(f, g, ms, seed, lo=2600, hi=11000):
    """steel on ruby: a contact of a fraction of a millisecond that rings the pallet and the plate"""
    return add(tap(ms, lo, hi, .00006)*.9, body(f, .05, STEEL, .0045, .00008, seed)*.75)*g
def tick(k=0, deep=0.):
    """one beat as a close microphone hears it: unlock, impulse, drop within 11 ms, then the case answers. Tick and tock differ, and no two beats are equal"""
    alt = k % 2; q = np.random.default_rng(100+k); v = lambda s: 1+q.uniform(-s, s); at_ = lambda ms, x: np.concatenate([np.zeros(int(ms*v(.05)*SR/1000)), x])
    y = add(at_(0, snap(4300*v(.02), .3*v(.15), .35, k % 5)), at_(3.4 if alt else 3., snap(3500*v(.02), .42*v(.12), .5, 5+k % 5)), at_(10.6 if alt else 9.8, snap((2700 if alt else 3050)*v(.015), 1.*v(.07), .8, 10+k % 5, 1700, 9500)))
    case = add(at_(10.2, body(1180 if alt else 1290, .09, METAL, .013, .0003, 21)*.34), at_(10.2, body(540 if alt else 590, .12, SOLID, .02, .0005, 22)*.3), at_(10.4, body(205, .16, (1, 1.7), .026, .0012)*(.16+deep*.7)), at_(18, tap(7, 1500, 5200, .002)*.05))
    return add(y, case)*.8
def clack(f=520, w=1., seed=0):
    """two well-fitted parts meeting: short, heavy, damped"""
    return add(tap(2.2, 900, 5200)*.55, body(f*3.1, .2, METAL, .017, seed=seed)*.3, body(f, .25, SOLID, .03, seed=seed+1)*.6, body(118, .3, (1, 1.9), .05, .003)*.65*w)
def glass(t0, d, g, lo=1500, hi=5200, n=7, seed=1):
    """light sliding over polished steel: faint, slow-swelling, blurred"""
    r = np.random.default_rng(seed); t = T(d); y = np.zeros((len(t), 2)); x = pink(d)
    for f in np.exp(r.uniform(np.log(lo), np.log(hi), n)):
        c = r.uniform(.25, .75)*d; e = np.exp(-((t-c)/(d*.2))**2)*np.sin(np.pi*t/d)**2; z = filt(x, 'band', (f*.988, f*1.012), 1); y += z/z.std()*e[:, None]*(1500/f)**.6
    put(y*.1, t0, g, 0, .1, 1.)

# ---------- the shot list, as in film.js ----------
cuts = {}; c = 0.
for name, d in (('edge', 2.4), ('crown', 1.6), ('seconds', 1.8), ('markers', 1.6), ('strap', 1.5), ('hero', 2.4), ('open', 3.6), ('descend', 2.8), ('winding', 1.7), ('click', 1.4), ('mainspring', 1.6), ('train', 2.2), ('mesh', 1.5), ('escapement', 3.2), ('balance', 1.7), ('movement', 2.), ('hands', 1.5), ('close', 2.9), ('final', 2.6)): cuts[name] = (c, c+d); c = round(c+d, 1)
at = lambda n: cuts[n][0]; end = lambda n: cuts[n][1]
t = T(LEN); film = np.concatenate([a+np.arange(int(round((b-a)*SR)))/SR for a, b in CUT]); film = np.resize(film, len(t))   # film time of every sample

# ---------- the room: very low, slowly moving air ----------
lvl = np.interp(film, [0, 1.8, at('hero'), at('open')+.6, at('descend'), at('winding'), at('escapement'), at('escapement')+.3, end('escapement'), at('close'), 36.7, 36.95, 38.4, 40], [0, .8, .8, 1.25, 1.1, .75, .75, 1.35, .8, .9, 1.1, .7, .7, 0]); lvl = uniform_filter1d(lvl, SR//3)
put(filt(pink(LEN), 'low', 130)*(lvl*(1+.25*np.sin(TAU*.11*t)))[:, None], 0, .05, 0, 0, .1); put(filt(pink(LEN), 'band', (250, 1100), 1)*lvl[:, None], 0, .011, 0, 0, .3)

# one slow breath that carries across the cuts: tuned air, never a melody
for f0, sp, ph, pan in ((55, .043, 0, 0), (82.4, .061, 2, -.5), (110, .053, 4, .5), (164.8, .071, 1, -.3), (220.4, .083, 3, .4)):
    x = filt(filt(rng.standard_normal(N), 'band', (f0*.985, f0*1.015), 1), 'low', 600, 1); x /= x.std(); put(x*lvl*(.55+.45*np.sin(TAU*sp*t+ph)), 0, .011*(110/f0)**.5, pan, 0, .5)

# ---------- cuts: a soft low push under each new shot, a breath of air into the big ones ----------
for i, (n, (a, b)) in enumerate(cuts.items()):
    if n in ('edge', 'descend', 'close', 'final', 'open'): continue
    big = n in ('hero', 'winding', 'escapement', 'movement'); put(sub(2.4 if big else 1.8, 52, 38, .09 if big else .12), a-.05, .42 if big else .2, 0, .05, .18); w = air(2.4 if big else 1.9, 120, 1500 if big else 1000, .52, 2.)
    put(pan_move(w, -.45*(-1)**i, .45*(-1)**i), a-(1.25 if big else .99), .15 if big else .1, 0, .15, .45)

# ---------- outside ----------
put(sub(2.6, 50, 34, .12), .35, .42, 0, 0, .3); put(air(2.6, 150, 3200, .55, 2.2), .1, .1, 0, .1, .6); glass(.3, 2.3, .8, seed=1)
glass(at('crown')-.1, 1.8, .55, 1900, 6000, seed=2); glass(at('markers')-.1, 1.9, .6, seed=3); glass(at('hero')+.1, 2.6, .7, 1100, 4200, seed=4); glass(at('movement'), 2.2, .7, seed=6)
def ticks(a, b, g, h=.2, deep=0., r=.35):
    for k in range(int(np.ceil(a*5-1e-6)), int(np.ceil(b*5-1e-6))): put(tick(k, deep), k*.2-.0098, g, .08*(-1)**k, r, h)
ticks(at('edge')+1.2, at('seconds'), .16, .3); ticks(at('seconds'), end('seconds'), .8, .12, .15, .3); ticks(at('markers'), end('markers'), .5, .16); ticks(at('strap'), end('strap'), .22, .3); ticks(at('hero'), end('hero'), .3, .3)
x = T(1.3); lea = filt(pink(1.3), 'band', (300, 1900), 1)*(np.sin(np.pi*x/1.3)**2*(.55+.45*filt(rng.standard_normal(len(x)), 'low', 9)*16).clip(0, 1.4))[:, None]; put(lea, at('strap')+.1, .05, .1, .35, .1)   # hand over leather

# ---------- opening: release, then weightless ----------
a = at('open'); D = 3.6
def layers(rev):   # moment each part starts (or finishes) moving, from the same formula as the picture
    out = []
    for i in range(37):
        r = i/36; o = .2+r*.26; out.append((r, (o/.96+.02)*D+a if not rev else at('close')+.86*2.9*(1-o)))
    return out
put(air(1.1, 160, 2400, .9, 2.6), a-.55, .16, 0, .1, .4)
put(clack(300, 1.3, 4), a+.12, .5, 0, .3, .35); put(sub(3.2, 72, 33, .02), a+.13, .95, 0, .05, .4)
put(pan_move(air(2.2, 110, 1500, .4, 2.), -.2, .3), a+.1, .2, 0, .1, .5)
for r, q in layers(False):
    i = int(round(r*36)); put(clack(430+260*r+40*(i*7 % 5), .5, i), q, .17-.05*r, .6*np.sin(i*2.4), .3, .4)
    if i % 4 == 0: put(pan_move(air(1.1, 220, 2200+90*i, .45, 2.), .7*np.sin(i), -.7*np.sin(i)), q-.1, .075, 0, .1, .5)
glass(a+.9, 2.9, 1.1, 900, 4200, 9, seed=8); put(air(2.8, 90, 900, .5, 1.6), a+.8, .15, 0, 0, .4)

# ---------- travelling down through the layers: each large part passes with a soft weight ----------
a = at('descend')
for i, (u, w) in enumerate(((.1, .9), (.3, .8), (.42, .5), (.55, .6), (.66, 1.), (.8, .6), (.93, 1.))):
    q = a+u*2.8; s = (-1)**i; put(pan_move(air(.95, 90, 700+900*(1-w)+500, .5, 2.2), .75*s, -.75*s), q-.47, .2*w, 0, .1, .35); put(sub(.9, 54, 40, .05), q-.05, .22*w, 0, 0, .1)
glass(a+.1, 2.6, .8, 1000, 3800, 8, seed=9)

# ---------- winding: every ratchet tooth, clicked by a sprung steel pawl ----------
def crossings(f, a, b, n=80000): u = np.linspace(a, b, n); v = np.floor(f(u)); return u[1:][np.diff(v) != 0]
def ratchet(q, g, pan, k): put(add(clack(610, .55, k % 5), np.concatenate([np.zeros(int(.011*SR)), body(980, .12, METAL, .014, seed=k % 3)*.25])), q, g, pan, .35, .12)
a = at('winding')
for k, q in enumerate(crossings(lambda v: (.86+.09*ss(-.1, 1.05, (v-a)/1.7))*350, a+.02, end('winding')-.02)): ratchet(q, .34, -.12, k)
x = T(1.7); put(filt(pink(1.7), 'band', (180, 800), 1)*np.sin(np.pi*x/1.7)[:, None]**.7, a, .035, 0, .2, .1)
a = at('click')
for k, q in enumerate(crossings(lambda v: (.7+.035*(v-a)/1.4)*350, a+.01, end('click')-.01)): ratchet(q, .62, .05, k); put(sub(.35, 90, 60, .004), q, .22)
# mainspring: strip steel drawing tight, a slow deep creak under silk
a = at('mainspring'); d = 1.6; x = T(d); u = x/d; f = 58+46*u**1.5; cr = np.tanh(2.2*np.sin(TAU*np.cumsum(f)/SR+1.6*np.sin(TAU*np.cumsum(f*.501)/SR)))*(.7+.3*np.sin(TAU*np.cumsum(5+9*u)/SR)); put(filt(cr, 'low', 520)*np.sin(np.pi*u)**.8, a, .17, 0, .3, .25)
put(filt(pink(d), 'band', (900, 4200), 1)*(np.sin(np.pi*u)**1.4*(.6+.4*np.sin(TAU*np.cumsum(7+9*u)/SR)))[:, None], a, .028, 0, .2, .3)
for k, q in enumerate(crossings(lambda v: ss(-.05, 1.05, (v-a)/1.6)*322, a+.02, end('mainspring')-.02)):
    if k % 6 == 0: put(clack(700, .2, k % 4), q, .11, .25*np.sin(k), .35, .12)

# ---------- gear train: soft interlocking pulses, slow wheel low, fast wheel high ----------
a, b = at('train'), end('mesh')
for t0, rate, f, g, pan in ((a, 3, 260, .26, .2), (a+.35, 6, 420, .15, -.3), (a+.8, 12, 700, .085, .35), (a+1.2, 24, 1050, .04, -.1)):
    for k, q in enumerate(np.arange(t0, b-.02, 1/rate)): put(add(tap(1.6, 700, 3800)*.35, body(f, .14, SOLID, .02, seed=k % 4)*.6), q, g*(1.35 if q > at('mesh') else 1)*min(1, (q-t0)/.5+.2), pan, .4, .14)
put(filt(pink(b-a), 'band', (160, 620), 1)*np.sin(np.pi*T(b-a)/(b-a))[:, None]**.6, a, .05, 0, .1, .15)

# ---------- the tick, slowed down ----------
a = at('escapement'); keys = ((0, -.4), (.5, -.06), (1.3, .055), (1.7, .945), (2.5, 1.055), (3.21, 1.7)); when = lambda v: a+np.interp(v, [k[1] for k in keys], [k[0] for k in keys])
for n in (0, 1):
    p, q = when(n-.034), when(n+.034); d = q-p; s = -.15 if n else .15
    put(clack(210, .9, 2+n), p, .42, -s, .3, .5); put(body(196, 1.2, SOLID, .16, .004, 7), p, .1, -s, .1, .7)   # tooth lets go
    x = T(d); put(filt(pink(d), 'band', (500, 2300), 1)*(np.sin(np.pi*x/d)**1.6*(.75+.25*np.sin(TAU*23*x)))[:, None], p, .05, 0, .2, .5)   # steel sliding on ruby
    put(sub(2.6, 78, 34, .006, .5), q, .95, 0, .05, .4); put(clack(165, 1.5, 5+n), q, .85, s, .3, .55); put(body(131, 2.2, (1, 1.51, 2.27, 3.1, 4.3), .32, .003, 12+n), q, .15, s, .1, .9)   # and lands
    put(air(1.1, 120, 1300, .3, 2.), q-.3, .1, 0, .1, .5)

# ---------- balance: breathing at half speed ----------
a = at('balance'); w = np.pi*2.5   # swings at half speed
for k in range(5):
    q = a+.4*k+.03
    if q < end('balance')-.1: put(tick(k, .35), q, .85, .15*(-1)**k, .45, .3); put(pan_move(air(.42, 130, 1100, .5, 2.), -.7*(-1)**k, .7*(-1)**k), q, .17, 0, .1, .25)
ticks(at('movement'), end('movement'), .55, .2, .1)
a = at('hands')
for k in range(3): put(pan_move(air(.85, 150, 1700, .5, 2.), -.7*(-1)**k, .7*(-1)**k), a+.02+k*.4, .11, 0, .1, .35)
for k, q in enumerate(np.arange(a+.05, end('hands')-.05, 1/14)): put(add(tap(1.4, 900, 4200)*.3, body(640, .1, SOLID, .015, seed=k % 4)*.4), q, .16, .2*np.sin(k), .4, .15)

# ---------- closing: parts settle home, then one heavy, perfect lock ----------
a = at('close'); lock = a+.86*2.9*.662; strap = a+.86*2.9*.98   # the crystal closes the case, then the strap slides home
put(sub(2., 40, 52, .5), a, .3, 0, 0, .2); d = lock-a; put(air(d, 90, 2600, .97, 2.6), a-.02, .27, 0, .1, .35)
for r, q in layers(True):
    i = int(round(r*36)); put(clack(360+300*(1-r)+30*(i*5 % 7), .5+.5*(1-r), i+3), min(q, lock-.05), .15+.17*(1-r), .5*np.sin(i*2.4), .32, .2)
lk = next(lock-u+o for (u, v), o in zip(CUT, OUT) if u <= lock < v)
for z in (dry, room, hall): i, j = int((lk-.09)*SR), int(lk*SR); z[i:j] *= np.linspace(1, .15, j-i)[:, None]
put(add(clack(190, 1.8, 2), np.concatenate([np.zeros(int(.034*SR)), clack(255, 1.2, 6)*.7])), lock, 1.05, 0, .35, .55); put(sub(3.4, 88, 32, .005, .55), lock, 1.25, 0, .06, .45); put(body(147, 2.6, (1, 1.5, 2.26, 3.03, 4.2), .4, .003, 21), lock, .12, 0, .1, 1.); put(air(1.8, 110, 1900, .06, 1.6), lock-.02, .2, 0, .1, .6)
put(clack(230, 1.1, 8), strap, .4, 0, .35, .4); put(sub(1.2, 60, 38, .01), strap, .35, 0, 0, .2)
glass(at('final')-.1, 2.6, .6, 1100, 4000, seed=14)
for k in range(int(at('final')*5)+1, 199): put(tick(k, .15), k*.2-.0098, .62*(1-.55*ss(38.6, 39.8, k*.2)), .1*(-1)**k, .4, .4)
put(sub(1.4, 48, 34, .06), 39.15, .3, 0, 0, .3)   # lamps off

# ---------- spaces: highs fade faster than lows, as in a real hall ----------
def space(d, pre, bands, early=0):
    n = int(d*SR); x = np.arange(n)/SR; ir = np.zeros((n, 2))
    for lo, hi, rt, g in bands: ir += filt(rng.standard_normal((n, 2)), 'band', (lo, hi), 1)*(np.exp(-6.9*x/rt)*g)[:, None]
    ir *= (1-np.exp(-x/(pre*.6+.002)))[:, None]; ir = np.vstack([np.zeros((int(pre*SR), 2)), ir]); ir /= np.sqrt((ir**2).sum(0))
    for _ in range(early): ir[int(rng.uniform(.003, .03)*SR), rng.integers(2)] += rng.uniform(.1, .3)*rng.choice([-1, 1])
    return ir
mix = dry.copy()
for bus, ir, g in ((room, space(.6, .003, ((150, 600, .45, 1), (600, 2500, .32, .9), (2500, 8000, .18, .5)), 10), .85), (hall, space(5., .03, ((70, 250, 3.2, .7), (250, 900, 3.6, 1), (900, 2800, 2.5, .8), (2800, 7000, 1.2, .35))), .8)):
    bus = filt(bus, 'high', 90)
    for q in (0, 1): mix[:, q] += fftconvolve(bus[:, q], ir[:, q])[:len(mix)]*g
mix = mix[:N]
# ---------- master: warm, no harsh top, room to breathe ----------
mix = filt(mix, 'high', 28); top = mix-filt(mix, 'low', 8000, 1); mix = mix-.12*top; mud = filt(mix, 'band', (220, 420), 1); mix = mix-.18*mud
lo = filt(mix, 'low', 120, 1); m = lo.mean(1, keepdims=True); mix = mix-lo+.68*m   # keep the bass in the middle
e = np.sqrt(np.maximum(sosfiltfilt(butter(1, 5, 'low', fs=SR, output='sos'), (mix**2).mean(1)), 1e-9)); mix *= ((.1/np.maximum(e, .012)).clip(.55, 3.)**.2)[:, None]
mix *= float(sys.argv[2] if len(sys.argv) > 2 else 1.05); mix = np.tanh(mix*.8)/.8
g = np.minimum(1, .8/np.maximum(np.abs(mix).max(1), 1e-6)); mix *= uniform_filter1d(minimum_filter1d(g, 720), 720)[:, None]; mix *= (1-ss(LEN-.5, LEN, t))[:, None]
wavfile.write(sys.argv[1], SR, (np.clip(mix, -1, 1)*32767).astype(np.int16)); a = at('escapement'); print('lock', round(lock, 3), 'strap', round(strap, 3), 'land', round(when(.034), 3), round(when(1.034), 3), 'peak', np.abs(mix).max().round(3))
