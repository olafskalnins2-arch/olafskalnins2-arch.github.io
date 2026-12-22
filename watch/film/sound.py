"""Sound effects for the watch film, synthesised and timed from the same formulas as film.js.
python3 film/sound.py out.wav"""
import sys, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR, LEN = 48000, 30.0; N = int(SR*LEN); rng = np.random.default_rng(7)
dry = np.zeros((N+SR*4, 2)); room = np.zeros_like(dry); hall = np.zeros_like(dry)
T = lambda d: np.arange(int(d*SR))/SR
def filt(x, kind, f, o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x)
def ss(a, b, x): u = np.clip((x-a)/(b-a), 0, 1); return u*u*(3-2*u)
def put(x, t, g=1., pan=0., r=.15, h=0.):
    """place a mono sound: pan -1..1, r = room send, h = hall send"""
    i = int(t*SR); x = np.asarray(x)
    if i < 0: x = x[-i:]; i = 0
    x = x[:len(dry)-i]; p = (np.clip(pan, -1, 1)+1)*np.pi/4
    st = np.stack([x*np.cos(p), x*np.sin(p)], 1)*g*1.3; j = slice(i, i+len(x)); dry[j] += st; room[j] += st*r; hall[j] += st*h
noise = lambda d: rng.standard_normal(int(d*SR))
def ring(f, d, ratios=(1, 2.76, 5.4, 8.93, 13.3), bright=.6, att=.0004):
    """struck metal: a handful of inharmonic, decaying partials"""
    t = T(d*1.6); y = np.zeros_like(t)
    for k, r in enumerate(ratios):
        if f*r < 20000: y += bright**k*np.sin(2*np.pi*f*r*(1+rng.uniform(-.004, .004))*t+rng.uniform(0, 6))*np.exp(-t/(d*.32/(1+.55*k)))
    return y*np.clip(t/att, 0, 1)*np.clip((t[-1]-t)/.01, 0, 1)*.5
def tick(f=3600, body=1., d=.05):
    """one watch beat: unlock, impulse, drop within a few milliseconds"""
    y = np.zeros(int(.12*SR))
    for dt, g, k in ((0, .45, 1.25), (.0045, .35, .8), (.0105, 1., 1.)):
        c = ring(f*k, d, (1, 1.62, 2.41, 3.9), .7)*g; c[:int(.0015*SR)] += noise(.0015)*.35*g; i = int(dt*SR); m = min(len(c), len(y)-i); y[i:i+m] += c[:m]
    t = T(.12); return y+body*.5*np.sin(2*np.pi*310*t)*np.exp(-t/.012)
def boom(d=2.2, f0=120, f1=34, drive=2.4):
    t = T(d); f = f1+(f0-f1)*np.exp(-t/.07); y = np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/(d*.3)); y = np.tanh(y*drive)
    return y*np.clip(t/.002, 0, 1)+filt(noise(d), 'low', 240)*np.exp(-t/.16)*1.6
def sweep(x, fc, q=.9):
    """noise through a band-pass whose centre moves (state-variable filter, block-wise)"""
    lo = bp = 0.; out = np.empty_like(x); g = 2*np.sin(np.pi*np.clip(fc, 30, 7500)/SR)
    for i in range(len(x)): lo += g[i]*bp; hp = x[i]-lo-q*bp; bp += g[i]*hp; out[i] = bp
    return out
def whoosh(d, peak=.5, lo=250, hi=2600, sharp=2.2):
    t = T(d)/d; e = np.where(t < peak, (t/peak)**sharp, ((1-t)/(1-peak))**(sharp*.8)); return sweep(noise(d), lo+(hi-lo)*e, .7)*e*.8
def fly(t, d, g, a, b, peak=.5, lo=250, hi=2600, h=.25):
    y = whoosh(d, peak, lo, hi); n = len(y); p = (np.linspace(a, b, n)+1)*np.pi/4; i = max(0, int((t-d*peak)*SR)); st = np.stack([y*np.cos(p), y*np.sin(p)], 1)*g; dry[i:i+n] += st; hall[i:i+n] += st*h; room[i:i+n] += st*.2
def hum(t0, t1, g, f=100):
    t = T(t1-t0); y = sum(a*np.sin(2*np.pi*f*k*t+k) for k, a in ((1, 1), (2, .7), (3, .35), (6, .16), (11, .06))); y *= np.clip(t/.03, 0, 1)*np.clip((t[-1]-t)/.35, 0, 1); put(y*(1+.05*np.sin(2*np.pi*7*t)), t0, g, 0, .1, .05)
def strike(t0, g=1., pan=0., big=0.):
    """a lamp striking: same stutter pattern as the picture"""
    for i, v in enumerate((1, .15, .8, .1, .55, 1)):
        x = filt(noise(.05), 'band', (900, 9000))*np.exp(-T(.05)/.007)*v; z = np.sign(np.sin(2*np.pi*100*T(.05)))*filt(noise(.05), 'high', 2500)*.18*v; put(x+z, t0+i*.05, g*.5, pan, .3, .35); put(ring(2100+300*i, .12, bright=.5)*v, t0+i*.05, g*.12, pan, .3, .3)
    if big: put(boom(1.6, 90, 42, 2), t0+.25, big, 0, .1, .4)

# ---------- the air in the room ----------
t = T(LEN); bed = filt(rng.standard_normal(N), 'low', 160, 2)*.5+filt(rng.standard_normal(N), 'band', (300, 900), 1)*.05
lvl = np.interp(t, [0, .25, 1.6, 5.2, 5.5, 5.7, 7.6, 8.7, 17.8, 18.1, 20.6, 21, 24.8, 27.55, 27.68, 27.9, 29.3, 30], [.15, .3, .5, .55, .1, 1.5, 1.2, .5, .45, 1.3, 1.2, .5, .5, 1, .05, .8, .4, 0]); put(bed*lvl, 0, .07, 0, 0, .05)
low = sum(np.sin(2*np.pi*f*t+f)*(1+.3*np.sin(2*np.pi*r*t+f)) for f, r in ((41, .13), (61.7, .21), (87.3, .17), (131, .11)))*.25; put(np.tanh(low*1.5)*lvl, 0, .045)

# ---------- 0-5.2  lights, dial, whole watch ----------
strike(.25, .9, -.35, .35); hum(.5, 1.7, .012)
x = T(1.5); sh = sum(np.sin(2*np.pi*f*x+f)*np.sin(np.pi*np.clip((x-i*.09)/1.0, 0, 1))**2 for i, f in enumerate((1870, 2543, 3391, 4467, 6113))); put(sh*.2, .3, .055, .2, .2, 1.)   # light running along the edge
fly(.95, 1.3, .16, -.7, .6, .55, 400, 3000)
for k in range(9, 17): put(tick(3500 if k % 2 else 4100, 1.4, .07), k*.2, .52 if k > 8 else .3, .15*(-1)**k, .35, .22)   # each beat of the seconds hand
strike(2.15, .45, .3); hum(2.4, 3.4, .008)
fly(3.55, 1.5, .55, -.9, .8, .35, 180, 1900); fly(3.75, .9, .3, .8, -.7, .4, 300, 3400)
strike(3.95, 1.1, 0, .85); hum(4.2, 5.5, .016)
for k in range(21, 28): put(tick(3500 if k % 2 else 4100, 1), k*.2, .17, 0, .3, .25)

# ---------- 5.2-8.8  wind-up, burst, slow swarm, snap ----------
d = .75; x = T(d); r = sweep(noise(d), 200+5200*(x/d)**3)*(x/d)**3.2; put(r, 5.55-d-.02, .95, 0, .1, .2)
put(np.sin(2*np.pi*np.cumsum(70+420*(x/d)**3)/SR)*(x/d)**3, 5.55-d-.02, .16)
put(boom(3.2, 170, 31, 3.4), 5.55, 1.25, 0, .15, .5); put(filt(noise(.5), 'high', 900)*np.exp(-T(.5)/.06), 5.55, .55, 0, .3, .7); put(whoosh(1.1, .06, 200, 5200), 5.55, .7, 0, .2, .5)
for i in range(70):   # metal scattering
    a = rng.exponential(.22); put(ring(rng.uniform(900, 6800), rng.uniform(.12, .7)), 5.56+a, rng.uniform(.03, .13)*np.exp(-a), rng.uniform(-1, 1), .3, .6)
for i in range(16):   # slow motion: long, low, bowed-sounding rings
    q = ring(rng.uniform(190, 760), 2.4, (1, 2.32, 4.25, 6.63), .55, .12); put(q, 5.9+i*.105+rng.uniform(-.03, .03), .045, rng.uniform(-.9, .9), .1, .9)
fly(6.55, 1.5, .8, .9, -.8, .5, 90, 760, .5); fly(6.95, 1.1, .42, -.6, .9, .5, 120, 1100, .5); fly(7.35, .9, .45, -.9, .5, .5, 150, 1500, .5)   # case and buckle passing the lens
fly(8.05, .9, .75, 0, 0, .75, 160, 3600, .3)
for i in range(40):   # each part reaching its place in the stack
    r = i/39; q = ring(1500+2600*rng.random(), .1, bright=.55); q[:90] += noise(90/SR)*.6; put(q, 7.75+(1-r)*.4+.58, .15, -.5+rng.random(), .35, .2)
strike(8.55, .8, 0, 0); put(boom(1.8, 130, 40, 3), 8.76, .85, 0, .2, .4); put(ring(410, 1.1, (1, 1.51, 2.74, 4.1, 5.9), .7), 8.76, .2, 0, .2, .7); hum(8.8, 11.2, .015)
for k in range(45, 56): put(tick(3500 if k % 2 else 4100, .8), k*.2, .13, .1*(-1)**k, .3, .3)

# ---------- cuts ----------
for i, c in enumerate((1.7, 11.2, 12.9, 14.3, 17.8, 21.9, 23.4, 24.8)):
    s = (-1)**i; fly(c, .55, .7, -.9*s, .9*s, .5, 260, 4200, .25); put(boom(.7, 95, 45, 2), c, .28, 0, .1, .15)

# ---------- 11.2-14.3  winding, mainspring ----------
def crossings(f, a, b, n=60000): u = np.linspace(a, b, n); v = np.floor(f(u)); return u[1:][np.diff(v) != 0]
wind = lambda q: (.88+.11*ss(-.15, 1.1, (q-11.2)/1.7))*7*50
for i, c in enumerate(crossings(wind, 11.25, 12.86)):   # one click per ratchet tooth
    q = ring(2300+140*(i % 3), .06, (1, 1.7, 2.9, 4.4), .75); q[:140] += noise(140/SR)*.9; put(q, c, .36, -.25, .4, .12); put(ring(620, .05), c+.006, .2, -.2, .3)
coil = lambda q: ss(.04, .92, (q-12.9)/1.4)*7*50
for i, c in enumerate(crossings(coil, 12.95, 14.25)):
    if i % 2 == 0: put(ring(1700+7*i, .045, (1, 1.7, 2.9), .7), c, .11, .2*np.sin(i), .3, .1)
x = T(1.3); u = ss(.0, 1, x/1.3); f = 95+310*u**1.6; cr = np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)*(1+.6*np.sin(2*np.pi*np.cumsum(f*.253)/SR)))*u*(1-ss(.93, 1, x/1.3)); put(filt(cr, 'band', (180, 2600)), 12.93, .1, 0, .3, .35)   # steel under tension

# ---------- 14.3-17.8  gear train, one layer per wheel ----------
for t0, rate, f, g, pan in ((14.4, 4, 520, .2, .3), (15, 8, 900, .13, -.4), (15.6, 15, 1500, .085, .4), (16.1, 30, 2700, .075, .1), (16.6, 30, 4300, .06, -.6)):
    for c in np.arange(t0, 17.75, 1/rate): put(ring(f*rng.uniform(.98, 1.02), .05 if rate > 8 else .11, (1, 1.8, 3.1), .6), c, 2.2*g*min(1, (c-t0)/.4+.25), pan+.1*rng.standard_normal(), .4, .12)
x = T(3.4); put(filt(noise(3.4), 'band', (500, 1500))*(.4+.6*(.5+.5*np.sin(2*np.pi*15*x)))*ss(0, 3.2, x), 14.35, .045, 0, .2, .1)

# ---------- 17.8-21.9  the tick, slowed right down, then real time ----------
def slowtick(a, m, b, put=lambda x, t, g, *k: put(x, t, g*.62, *k)):   # tooth unlocks, slides across the ruby, drops
    put(ring(230, .9, (1, 2.1, 3.7, 6.2, 9.1), .68), a, .5, -.3, .3, .7); put(boom(.9, 110, 52, 2.5), a, .35, 0, .1, .3)
    d = b-a; x = T(d); put(filt(noise(d), 'band', (700, 2600))*(.35+.65*rng.random(len(x)).round())*np.sin(np.pi*x/d)**1.4, a, .06, .1, .3, .5)
    put(boom(1.8, 150, 36, 3.2), b, .95, .15, .15, .5); put(ring(165, 1.5, (1, 2.76, 5.4, 8.9, 13.3, 18.6), .74), b, .7, .25, .3, .8); put(filt(noise(.06), 'high', 1200)*np.exp(-T(.06)/.008), b, .45, .2, .3, .5)
slowtick(18.576, 18.87, 19.167); slowtick(20.003, 20.25, 20.497)
def beat(q): r = q-20.9; return 1.6+5*r-1.2*(1-np.exp(-r/.5))
for i, c in enumerate(crossings(beat, 20.9, 21.88)): put(tick(3300 if i % 2 else 3900, 2., .08), c, .6, .2*(-1)**i, .4, .3)

# ---------- 21.9-24.8  balance, hands ----------
for k in range(8):
    c = 21.9+.2*k; s = (-1)**k
    if k: put(tick(3300 if k % 2 else 3900, 2.4, .09), c, .62, .25*s, .45, .3); put(boom(.3, 110, 60, 2), c, .22)
    fly(c+.1, .2, .2, -.8*s, .8*s, .5, 300, 1500, .1)
for c in np.arange(23.45, 24.78, 1/34): put(ring(2400+500*rng.random(), .035, (1, 1.8, 3.1), .6), c, .1, .3*np.sin(c*40), .35, .1)
for i in range(4): fly(23.55+i*.38, .4, .34, -.9*(-1)**i, .9*(-1)**i, .5, 260, 2200, .2)

# ---------- 24.8-30  vortex, slam, silence ----------
d = 2.8; x = T(d); u = x/d; sw = .5+.5*np.sin(2*np.pi*np.cumsum(1.2+6*u**2)/SR); put(sweep(noise(d), 160+3600*u**2*(.35+.65*sw))*u**1.5*(.45+.55*sw), 27.68-d, .8, 0, .15, .3)
put(np.tanh(2*np.sin(2*np.pi*np.cumsum(48+190*u**2.6)/SR))*u**2.4, 27.68-d, .16)
for i in range(6): fly(25.3+i*.42-i*i*.015, .7, .3+.05*i, .95*(-1)**i, -.95*(-1)**i, .5, 160, 1500+350*i, .3)
for i in range(40):   # parts seating, inside first
    r = i/39; c = 25+r*1.75+.78; q = ring(700+2300*r+300*rng.random(), .16, bright=.62); q[:120] += noise(120/SR)*.7; put(q, c, .13+.16*r, .7*np.sin(i*2.4), .35, .25)
    if i % 6 == 5: put(boom(.4, 120, 60, 2), c, .2+.25*r)
for a in (dry, room, hall): a[int(27.62*SR):int(27.69*SR)] *= np.linspace(1, .03, int(27.69*SR)-int(27.62*SR))[:, None]   # breath before the hit
put(boom(3.6, 190, 29, 4), 27.7, 1.5, 0, .2, .6); put(filt(noise(.4), 'high', 700)*np.exp(-T(.4)/.035), 27.7, .7, 0, .3, .6)
for f, g in ((196, .5), (293, .32), (523, .26), (1180, .16), (2650, .09)): put(ring(f, 2.6, (1, 1.503, 2.76, 5.4, 8.9), .62), 27.7, g, rng.uniform(-.4, .4), .2, .8)
strike(27.7, .8, 0, 0); hum(28, 29.9, .014)
for k in range(143, 149): put(tick(3500 if k % 2 else 4100, 1.6, .07), k*.2, .4*(1-ss(29, 30.1, k*.2)*.5), .1*(-1)**k, .4, .5)

# ---------- spaces and master ----------
def space(d, lo, hi, pre):
    n = int(d*SR); x = np.arange(n)/SR; ir = np.stack([filt(rng.standard_normal(n), 'band', (lo, hi), 1) for _ in range(2)], 1)*np.exp(-x/(d*.19))[:, None]; ir = np.vstack([np.zeros((int(pre*SR), 2)), ir]); return ir/np.sqrt((ir**2).sum(0))
mix = dry.copy()
for bus, ir, g in ((room, space(.5, 300, 9000, .004), .9), (hall, space(3.6, 140, 5200, .022), .75)):
    for c in (0, 1): mix[:, c] += fftconvolve(bus[:, c], ir[:, c])[:len(mix)]*g
mix = mix[:N]; mix = np.stack([filt(mix[:, c], 'high', 34) for c in (0, 1)], 1)
# gentle levelling so ticks and slams both read on a phone speaker, then a look-ahead limiter
e = np.sqrt(np.maximum(filt((mix**2).mean(1), 'low', 6, 1), 1e-9)); mix *= (np.clip(.12/np.maximum(e, .02), .6, 2.2)**.25)[:, None]
mix = np.stack([filt(mix[:, c], 'low', 15000, 4) for c in (0, 1)], 1)*float(sys.argv[2] if len(sys.argv) > 2 else .8)
from scipy.ndimage import minimum_filter1d, uniform_filter1d
g = np.minimum(1, .72/np.maximum(np.abs(mix).max(1), 1e-6)); g = uniform_filter1d(minimum_filter1d(g, 480), 480); mix *= g[:, None]
mix *= (1-ss(29.6, 30, t))[:, None]; mix[:240] *= np.linspace(0, 1, 240)[:, None]
wavfile.write(sys.argv[1], SR, (np.clip(mix, -1, 1)*32767).astype(np.int16)); print('peak', np.abs(mix).max().round(3))
