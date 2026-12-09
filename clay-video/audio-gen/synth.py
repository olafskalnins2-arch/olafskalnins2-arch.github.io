# Procedural SFX + background music. Run: python3 audio-gen/synth.py
import numpy as np, wave, os
SR = 44100
OUT = os.path.join(os.path.dirname(__file__), '..', 'public')
rng = np.random.default_rng(1)

def t(d): return np.arange(int(SR * d)) / SR
def env(n, a=0.005, r=None, curve=4):
    x = np.linspace(0, 1, n)
    e = np.exp(-curve * x) if r is None else np.clip((1 - x) / r, 0, 1)
    at = int(SR * a)
    if at > 0: e[:at] *= np.linspace(0, 1, at)
    return e
def lp(x, cut):  # one-pole lowpass, cut may be array
    cut = np.broadcast_to(np.asarray(cut, float), x.shape)
    a = 1 - np.exp(-2 * np.pi * cut / SR)
    y = np.zeros_like(x); s = 0.0
    for i in range(len(x)):
        s += a[i] * (x[i] - s); y[i] = s
    return y
def hp(x, cut): return x - lp(x, cut)
def sweep(f0, f1, d, shape='sin', curve='exp'):
    n = int(SR * d)
    f = f0 * (f1 / f0) ** np.linspace(0, 1, n) if curve == 'exp' else np.linspace(f0, f1, n)
    ph = 2 * np.pi * np.cumsum(f) / SR
    if shape == 'sin': return np.sin(ph)
    if shape == 'saw': return 2 * ((ph / (2 * np.pi)) % 1) - 1
    if shape == 'sq': return np.sign(np.sin(ph))
def noise(d): return rng.uniform(-1, 1, int(SR * d))
def norm(x, peak=0.9): return x / (np.max(np.abs(x)) + 1e-9) * peak
def save(name, x, stereo=False):
    x = np.clip(x, -1, 1)
    data = (x * 32767).astype(np.int16)
    if not stereo: data = np.stack([data, data], 1)
    with wave.open(os.path.join(OUT, name), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())
def mix(*parts):
    n = max(len(p) for p in parts); y = np.zeros(n)
    for p in parts: y[:len(p)] += p
    return y

S = 'sfx/'
# whooshes
d = 0.45; n = int(SR * d); x = np.linspace(0, 1, n)
save(S + 'whoosh.wav', norm(lp(noise(d), 300 + 5000 * np.sin(np.pi * x) ** 2) * np.sin(np.pi * x) ** 1.5))
d = 0.3; n = int(SR * d); x = np.linspace(0, 1, n)
save(S + 'whip.wav', norm(hp(lp(noise(d), 1500 + 9000 * x ** 0.5), 400) * np.sin(np.pi * x) ** 3))
# pops
save(S + 'pop.wav', norm(sweep(1000, 260, 0.09) * env(int(SR * .09), 0.001, curve=6)))
save(S + 'pop_up.wav', norm(sweep(350, 1300, 0.11) * env(int(SR * .11), 0.002, curve=3)))
save(S + 'bubble.wav', norm(mix(*[np.concatenate([np.zeros(int(SR * k * 0.07)), sweep(500 + 300 * k, 1400 + 200 * k, 0.06) * env(int(SR * .06), 0.002)]) for k in range(5)])))
# impact / slam
d = 0.7; n = int(SR * d)
body = sweep(140, 38, d) * env(n, 0.002, curve=5)
crack = lp(noise(d), 3000) * env(n, 0.001, curve=25)
save(S + 'impact.wav', norm(np.tanh(2.5 * (body + 0.6 * crack))))
d = 0.4; n = int(SR * d)
save(S + 'stamp.wav', norm(np.tanh(3 * (sweep(220, 60, d) * env(n, 0.001, curve=9) + 0.8 * lp(noise(d), 2500) * env(n, 0.001, curve=30)))))
# boing
d = 0.6; n = int(SR * d); tt = t(d)
f = 220 * (1 + 0.5 * np.sin(2 * np.pi * 14 * tt) * np.exp(-4 * tt)) * (1 + tt)
save(S + 'boing.wav', norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, curve=4)))
# ding / bell
d = 1.4; n = int(SR * d); tt = t(d)
save(S + 'ding.wav', norm(sum(a * np.sin(2 * np.pi * 1318 * r * tt) * np.exp(-tt * k) for a, r, k in [(1, 1, 3), (.5, 2.76, 5), (.3, 5.4, 8), (.2, 2.0, 4)])))
# tick (scale digits)
save(S + 'tick.wav', norm(sweep(3000, 2000, 0.02) * env(int(SR * .02), 0.0005, curve=10), 0.6))
# riser
d = 1.3; n = int(SR * d); x = np.linspace(0, 1, n)
save(S + 'riser.wav', norm((lp(noise(d), 500 + 8000 * x ** 2) * 0.7 + 0.3 * sweep(200, 1600, d, 'saw')) * x ** 2))
# sparkle
sp = np.zeros(int(SR * 1.0))
for k in range(14):
    st = int(SR * rng.uniform(0, 0.75)); dd = 0.2; fr = rng.uniform(2500, 6000)
    s = np.sin(2 * np.pi * fr * t(dd)) * env(int(SR * dd), 0.001, curve=12); sp[st:st + len(s)] += s
save(S + 'sparkle.wav', norm(sp))
# swish up (arrow)
save(S + 'rise_short.wav', norm(sweep(300, 2400, 0.45) * np.sin(np.pi * np.linspace(0, 1, int(SR * .45)))))
# rattle (salt shaker)
d = 1.2; n = int(SR * d); tt = t(d)
save(S + 'rattle.wav', norm(hp(noise(d), 3000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 9 * tt))) * env(n, 0.01, r=1)))
# buzzer (wrong)
d = 0.45; n = int(SR * d)
save(S + 'buzzer.wav', norm(lp(sweep(150, 140, d, 'sq') + sweep(155, 145, d, 'sq'), 1800) * env(n, 0.005, r=0.3)))
# record scratch
d = 0.35; n = int(SR * d); x = np.linspace(0, 1, n)
save(S + 'scratch.wav', norm(lp(noise(d), 600 + 4000 * np.abs(np.sin(np.pi * 3 * x))) * np.sin(np.pi * x)))
# glitch
g = np.zeros(int(SR * 0.5))
for k in range(8):
    st = int(SR * k * 0.06); s = np.round(sweep(rng.uniform(200, 900), rng.uniform(200, 900), 0.05, 'sq') * 4) / 4
    g[st:st + len(s)] += s * 0.6
save(S + 'glitch.wav', norm(g, 0.7))
# party horn
d = 0.7; n = int(SR * d); tt = t(d)
f = 520 * (1 + 0.03 * np.sin(2 * np.pi * 7 * tt))
save(S + 'horn.wav', norm(lp(2 * ((np.cumsum(f) / SR) % 1) - 1, 2500) * env(n, 0.02, r=0.4)))
# cash ka-ching
save(S + 'kaching.wav', norm(mix(lp(noise(0.08), 4000) * env(int(SR * .08), 0.001, curve=20), np.concatenate([np.zeros(int(SR * .07)), sum(np.sin(2 * np.pi * fr * t(0.9)) for fr in (2093, 2637, 3136)) * np.exp(-t(0.9) * 5)]))))
# water drop
save(S + 'drop.wav', norm(sweep(600, 1800, 0.08) * env(int(SR * .08), 0.001, curve=5)))
# heartbeat-ish thud for "crazy part"
th = sweep(90, 45, 0.25) * env(int(SR * .25), 0.002, curve=8)
save(S + 'thud.wav', norm(mix(th, np.concatenate([np.zeros(int(SR * .22)), th * 0.7]))))
# kick (foot hits scale)
save(S + 'kick.wav', norm(mix(np.tanh(3 * sweep(300, 70, 0.2) * env(int(SR * .2), 0.001, curve=10)), 0.5 * lp(noise(0.05), 5000))))

# ---------------- music: 122 bpm, C G Am F pluck pop loop ----------------
BPM = 122; beat = 60 / BPM; L = 33.0; n = int(SR * L)
music = np.zeros((n, 2))
def add(sig, start, pan=0.0, g=1.0):
    i = int(SR * start)
    if i >= n: return
    j = min(n, i + len(sig)); s = sig[:j - i] * g
    music[i:j, 0] += s * (1 - pan) ; music[i:j, 1] += s * (1 + pan)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
chords = [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]]
bassn = [36, 31, 33, 29]
kick = np.tanh(3 * sweep(150, 45, 0.3) * env(int(SR * .3), 0.001, curve=9))
hat = hp(noise(0.05), 7000) * env(int(SR * .05), 0.001, curve=20)
clap = lp(hp(noise(0.18), 900), 5000) * env(int(SR * .18), 0.001, curve=14)
def pluck(m, d=0.35):
    tt = t(d); f = mtof(m)
    s = 2 * ((f * tt) % 1) - 1
    return lp(s, 800 + 4000 * np.exp(-tt * 12)) * np.exp(-tt * 7)
plucks = {}
nb = int(L / beat) + 1
for b in range(nb):
    bar = (b // 4) % 4; st = b * beat
    add(kick, st, g=0.9)
    if b % 2 == 1: add(clap, st, g=0.35)
    add(hat, st + beat / 2, pan=0.3, g=0.25); add(hat, st, pan=-0.3, g=0.12)
    ch = chords[bar]
    for k in range(4):  # 16th arps
        m = ch[(b * 4 + k) % 4] + 12 * ((b + k) % 2 == 0)
        if m not in plucks: plucks[m] = pluck(m)
        add(plucks[m], st + k * beat / 4, pan=0.4 * np.sin(b + k), g=0.22)
    bt = t(beat * 0.9); bf = mtof(bassn[bar])
    bs = lp(np.tanh(2 * np.sin(2 * np.pi * bf * bt)), 400) * np.clip((1 - bt / (beat * .9)) * 4, 0, 1)
    add(bs, st, g=0.5)
# sidechain-ish pump
pump = np.ones(n)
for b in range(nb):
    i = int(SR * b * beat); m = int(SR * 0.18)
    pump[i:i + m] = np.minimum(pump[i:i + m], np.linspace(0.35, 1, len(pump[i:i + m])))
music[:, 0] *= pump; music[:, 1] *= pump
music /= np.max(np.abs(music)) + 1e-9
fade = int(SR * 1.5); music[-fade:] *= np.linspace(1, 0, fade)[:, None]
data = (np.clip(music * 0.9, -1, 1) * 32767).astype(np.int16)
with wave.open(os.path.join(OUT, 'music.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())
print('done')
