# Mixagem: voz + trilha leve + efeitos (tudo sintetizado aqui, sem direitos autorais).
# uso: python3 -I sons.py <pasta do vídeo> <video_sem_som.mp4> <final.mp4>
import sys, json, subprocess, numpy as np, soundfile as sf
pasta, vid, fim = sys.argv[1:4]; SR = 44100; rng = np.random.default_rng(7)
tm = json.load(open(f"{pasta}/tempos.json")); sons = json.load(open(f"{pasta}/sons.json")); N = int(tm["dur"] * SR)
T = lambda d: np.arange(int(d * SR)) / SR
def sweep(f0, f1, d, k=1.): t = T(d); return np.sin(2 * np.pi * np.cumsum(f0 + (f1 - f0) * (t / d) ** k) / SR)
def ruido(d, lo, hi):
    n = int(d * SR); X = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR); X *= np.exp(-((np.log(f + 1) - np.log((lo * hi) ** .5)) / (np.log(hi / lo) / 1.6)) ** 2); y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def sino(f, d, dec=6): t = T(d); return sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * dec * (1 + i * .6)) for i, (m, a) in enumerate([(1, 1), (2.01, .45), (3.02, .2), (4.8, .1)]))
def junta(*ps):
    n = max(int(a * SR) + len(y) for a, y in ps); o = np.zeros(n)
    for a, y in ps: i = int(a * SR); o[i:i + len(y)] += y
    return o
K = {
 "pop": lambda: sweep(320, 900, .09) * np.exp(-T(.09) * 28) * .55,
 "etiqueta": lambda: sweep(700, 1250, .06) * np.exp(-T(.06) * 45) * .4,
 "tum": lambda: junta((0, sweep(150, 48, .24, .5) * np.exp(-T(.24) * 13)), (0, ruido(.09, 300, 2500) * np.exp(-T(.09) * 45) * .4)) * .85,
 "vento": lambda: ruido(.34, 500, 3600) * np.sin(np.pi * T(.34) / .34) ** 2 * .3,
 "brilho": lambda: junta((0, sino(1568, .5, 8) * .25), (.07, sino(2093, .6, 8) * .25)),
 "selo": lambda: junta((0, sweep(200, 90, .1) * np.exp(-T(.1) * 25) * .7), (.04, sino(1046, .7, 6) * .3), (.1, sino(1318, .7, 6) * .28)),
 "moeda": lambda: junta((0, sino(1975, .12, 14) * .26), (.06, sino(2637, .35, 10) * .28)),
 "susto": lambda: junta((0, sweep(520, 820, .12) * .3 * np.exp(-T(.12) * 9)), (.1, sweep(820, 640, .16) * .28 * np.exp(-T(.16) * 9))),
 "erro": lambda: junta((0, np.sign(np.sin(2 * np.pi * 165 * T(.13))) * .18), (.17, np.sign(np.sin(2 * np.pi * 123 * T(.24))) * .18 * np.exp(-T(.24) * 4))),
 "estoura": lambda: ruido(.11, 600, 6500) * np.exp(-T(.11) * 42) * .95,
 "trovao": lambda: ruido(1.1, 45, 260) * np.exp(-T(1.1) * 3.2) * .75,
 "tristeza": lambda: junta(*[(i * .27, sweep(f, f * (.93 if i == 2 else .99), .27 if i < 2 else .6) * (1 + .3 * np.sign(np.sin(2 * np.pi * f * T(.27 if i < 2 else .6)))) * .17 * np.exp(-T(.27 if i < 2 else .6) * 2.5)) for i, f in enumerate([311, 294, 262])]),
 "rebobina": lambda: (sweep(420, 2300, .5, 1.6) * .14 * (1 + np.sin(2 * np.pi * 34 * T(.5))) + ruido(.5, 900, 5200) * .12) * np.sin(np.pi * T(.5) / .5),
 "tcharam": lambda: junta(*[(i * .05, sino(f, .9, 4) * .22) for i, f in enumerate([523, 659, 784, 1046])]),
 "vitoria": lambda: junta(*[(a, sino(f, .8, 4.5) * .2) for a, f in [(0, 523), (.11, 659), (.22, 784), (.33, 1046), (.33, 784), (.33, 1318)]], (.3, ruido(1.2, 2500, 9000) * np.exp(-T(1.2) * 3) * .1)),
}
fx = np.zeros(N + SR * 2)
for s in sons:
    if s["nome"] not in K: print("som desconhecido:", s["nome"]); continue
    y = K[s["nome"]](); i = max(0, int(s["t"] * SR)); y = y[:max(0, len(fx) - i)]; fx[i:i + len(y)] += y * s["vol"]
TRILHA = sys.argv[4] if len(sys.argv) > 4 else "ukulele"
if TRILHA == "misterio":
    # trilha de suspense para vídeos longos: tapete grave em lá menor + pulso lento, 70 bpm
    mus = np.zeros(N + SR * 2); bat = 60 / 70; AC = [[110, 130.8, 164.8], [87.3, 110, 130.8], [98, 123.5, 146.8], [82.4, 103.8, 123.5]]
    seg_ = bat * 8; k = 0
    while k * seg_ * SR < N:
        ac = AC[k % 4]; t = T(seg_ + 1.5); env_ = np.minimum(1, t / 1.2) * np.minimum(1, (seg_ + 1.5 - t) / 1.5)
        y = sum(np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.003 * t) for f in ac) * env_ * .16
        i = int(k * seg_ * SR); mus[i:i + len(y)] += y[:len(mus) - i]
        for b2 in range(8):
            if b2 % 2 == 0:
                y = np.sin(2 * np.pi * 55 * T(.35)) * np.exp(-T(.35) * 9) * .55; i2 = i + int(b2 * bat * SR); n2 = max(0, min(len(y), len(mus) - i2)); mus[i2:i2 + n2] += y[:n2]
            if b2 in (3, 7):
                y = sino(ac[2] * 4, 1.4, 3) * .07; i2 = i + int(b2 * bat * SR); n2 = max(0, min(len(y), len(mus) - i2)); mus[i2:i2 + n2] += y[:n2]
        k += 1
else:
    # trilha: ukulele dedilhado + baixo + palminha, 104 bpm
    bat = 60 / 104; mus = np.zeros(N + SR * 2); AC = [[261.6, 329.6, 392, 523.3], [196, 246.9, 293.7, 392], [220, 261.6, 329.6, 440], [174.6, 220, 261.6, 349.2]]
    def corda(f, d=.5):
        t = T(d); return sum(np.sin(2 * np.pi * f * h * t + .2 * h) * np.exp(-t * (6 + 3.2 * h)) / h ** 1.2 for h in range(1, 7)) * .3
    b = 0
    while b * bat * .5 * SR < N:
        ac = AC[(b // 8) % 4]; t0 = b * bat * .5; i = int(t0 * SR); y = corda(ac[[0, 2, 1, 3, 2, 1, 3, 2][b % 8]] * 2); mus[i:i + len(y)] += y[:len(mus) - i] * .8
        if b % 4 == 0: y = np.sin(2 * np.pi * ac[0] / 2 * T(.45)) * np.exp(-T(.45) * 6) * .5; mus[i:i + len(y)] += y[:len(mus) - i]
        if b % 4 == 2: y = ruido(.07, 1200, 4500) * np.exp(-T(.07) * 50) * .3; mus[i:i + len(y)] += y[:len(mus) - i]
        b += 1
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{pasta}/voz.wav", "-ac", "1", "-ar", str(SR), "-af", "highpass=f=75,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=4", "/tmp/_voz.wav"], check=True)
v, _ = sf.read("/tmp/_voz.wav"); voz = np.zeros(N); voz[:min(N, len(v))] = v[:N]; voz /= np.abs(voz).max()
env = np.convolve(np.abs(voz), np.ones(4410) / 4410, "same"); duck = 1 - .5 * np.clip(env / .12, 0, 1)
mix = voz * .82 + fx[:N] * .42 * (.65 + .35 * duck) + mus[:N] * .105 * duck; f = int(.5 * SR); mix[-f:] *= np.linspace(1, 0, f) ** .7
sf.write("/tmp/_mix.wav", np.tanh(mix * 1.05), SR)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", vid, "-i", "/tmp/_mix.wav", "-af", "loudnorm=I=-14:TP=-1.2:LRA=7", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-movflags", "+faststart", "-shortest", fim], check=True); print("ok", fim)
