# uso: python3 -I narrar.py texto.txt saida.mp3 [homem|mulher]
import sys, re, subprocess, soundfile as sf, numpy as np
import os
from kokoro_onnx import Kokoro
PRONUNCIA = {r"\bCTR\b": "cê tê érre", r"\bCPA\b": "cê pê á", r"\bROAS\b": "róas", r"\bIC\b": "finalização de compra", r"\bCPM\b": "cê pê ême", r"\bCPC\b": "cê pê cê", r"\bDM\b": "dê ême", r"\bUTMs\b": "u tê emes", r"\bWEBP\b": "uébi pê"}
VOZES = {"homem": ("pm_alex:0.6,pm_santa:0.4", 1.05), "mulher": ("pf_dora:0.7,af_heart:0.3", 1.05)}
k = Kokoro(os.path.expanduser("~/tts/") + "kokoro-v1.0.onnx", os.path.expanduser("~/tts/") + "voices-v1.0.bin")
linhas = [l for l in open(sys.argv[1], encoding="utf-8").read().splitlines() if l.strip() and not l.startswith(("Cena:", "Contexto da amostra:"))]
spec, sp = VOZES[sys.argv[3] if len(sys.argv) > 3 else "homem"]
voz = sum(k.get_voice_style(n) * float(w) for n, w in (p.split(":") for p in spec.split(",")))
partes = []; tempos = []; acc = 0
for l in linhas:
    t = re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", " ", l)).strip()
    for a_, b_ in PRONUNCIA.items(): t = re.sub(a_, b_, t)
    a, sr = k.create(t, voice=voz, speed=sp, lang="pt-br"); partes += [a, np.zeros(int(sr * .35), dtype=a.dtype)]; tempos.append((round(acc/sr,2), round((acc+len(a))/sr,2))); acc += len(a) + int(sr * .35)
sf.write("/tmp/_n.wav", np.concatenate(partes), sr)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", "/tmp/_n.wav", "-b:a", "160k", sys.argv[2]], check=True)
print(sum(len(p) for p in partes) / sr)
import json; open(sys.argv[2] + '.tempos.json','w').write(json.dumps(tempos)); print(tempos)
