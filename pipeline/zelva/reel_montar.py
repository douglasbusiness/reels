# Montagem do Reel no acabamento da skill animacao-cel-3d (legenda amarela no terço de baixo, grão, sons sintetizados).
# uso: python3 reel_montar.py <reel.json> <pasta_quadros> <legendas.json> <narracao.mp3> <saida.mp4> "<GANCHO L1>" "<GANCHO L2>" <gancho_ate_s>
import json, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, "/root/zproj/blender")
import som as SOM

R = json.load(open(sys.argv[1])); PASTA = sys.argv[2]; LEG = json.load(open(sys.argv[3]))
NARR, SAIDA, G1, G2, GATE = sys.argv[4], sys.argv[5], sys.argv[6], sys.argv[7], float(sys.argv[8])
import os
N, FPS, W, H = int(os.environ.get("LIMITE", R["n"])), 24, 1080, 1920
FONTE = "/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"
AMARELO, CONTORNO, SOMBRA = (226, 200, 24), (26, 20, 10), (18, 14, 8)


def texto_borda(d, xy, txt, f, cor, esp, sombra=5):
    x, y = xy
    d.text((x + sombra, y + sombra), txt, font=f, fill=SOMBRA, anchor="ms", stroke_width=esp, stroke_fill=SOMBRA)
    d.text((x, y), txt, font=f, fill=cor, anchor="ms", stroke_width=esp, stroke_fill=CONTORNO)


def quebrar(txt, f, larg, d):
    ps, ls, at = txt.split(), [], ""
    for p in ps:
        t = (at + " " + p).strip()
        if d.textlength(t, font=f) <= larg or not at:
            at = t
        else:
            ls.append(at); at = p
    return ls + ([at] if at else [])


def legenda(im, txt, idade):
    d = ImageDraw.Draw(im)
    esc = min(1.0, 0.90 + 0.05 * idade)
    tam = int(H * 0.040 * esc)
    f = ImageFont.truetype(FONTE, tam)
    linhas = quebrar(txt, f, W * 0.86, d)
    lh = int(tam * 1.18)
    y0 = H * 0.80 - lh * (len(linhas) - 1) / 2
    for i, l in enumerate(linhas):
        texto_borda(d, (W / 2, y0 + i * lh), l, f, AMARELO, 5)


def gancho(im, q):
    a = min(1.0, (GATE * FPS - q) / 6.0)
    if a <= 0:
        return
    d = ImageDraw.Draw(im)
    for txt, tam, y, cor in ((G1, 92, 0.115, (255, 255, 255)), (G2, 118, 0.185, AMARELO)):
        f = ImageFont.truetype(FONTE, tam)
        while d.textlength(txt, font=f) > W * 0.9:
            tam -= 6; f = ImageFont.truetype(FONTE, tam)
        texto_borda(d, (W / 2, H * y), txt, f, cor, 8, 7)


grupos = [(g[0]["s"], g[-1]["e"], " ".join(w["w"] for w in g)) for g in LEG]
fim_leg = R["tomadas"][-1]["falas"][0][1] / FPS + 0.6
rng = np.random.default_rng(7)
ff = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                       "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                       "-pix_fmt", "yuv420p", SAIDA + ".video.mp4"], stdin=subprocess.PIPE)
cache = {}
for q in range(N):
    qr = q - q % 2
    if qr not in cache:
        cache.clear()
        cache[qr] = Image.open(f"{PASTA}/q{qr:04d}.png").convert("RGB").resize((W, H), Image.LANCZOS)
    im = cache[qr].copy()
    arr = np.asarray(im, np.float32) + rng.normal(0, 3.0, (H, W, 1)).astype(np.float32)
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    t = q / FPS
    if q < GATE * FPS:
        gancho(im, q)
    else:
        for (s, e, txt) in grupos:
            if s <= t < e + 0.12 and t < fim_leg:
                legenda(im, txt, int((t - s) * FPS)); break
    ff.stdin.write(im.tobytes())
ff.stdin.close(); ff.wait()

# som: whoosh nos cortes, brilho no quadro-negro, tom de sala baixo
dur = R["n"] / FPS
mix = np.zeros(int(dur * SOM.SR) + SOM.SR)
sala = SOM._passa_baixa(SOM.ruido(dur, 3), 500) * 0.012
mix[:len(sala)] += sala
for k, tm in enumerate(R["tomadas"][1:], 1):
    s = int(tm["de"] / FPS * SOM.SR) - int(0.16 * SOM.SR)
    x = SOM.whoosh(0.32, seed=k) * 0.10
    if s > 0 and s + len(x) < len(mix):
        mix[s:s + len(x)] += x
    if tm["plano"] == "quadro":
        b = SOM.brilho_som(seed=k) * 0.05
        s2 = int((tm["de"] / FPS + 0.15) * SOM.SR)
        if s2 + len(b) < len(mix):
            mix[s2:s2 + len(b)] += b
with wave.open(SAIDA + ".fx.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SOM.SR)
    w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", SAIDA + ".video.mp4", "-i", NARR, "-i", SAIDA + ".fx.wav",
                "-filter_complex", "[1:a]volume=1.0[v];[2:a]volume=1.0[f];[v][f]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5[a]",
                "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ar", "48000",
                "-shortest", "-movflags", "+faststart", SAIDA], check=True)
print("ok", SAIDA)
