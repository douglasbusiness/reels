# Narração no ritmo do estilo Mundo 3D + tempo de cada palavra.
# uso: python3 -I voz.py <pasta do vídeo> [homem|mulher] [velocidade]     (lê fala.txt; grava voz.wav e tempos.json)
# Narração própria (gravada): salve como voz.wav na pasta e rode com a opção "gravada".
import sys, re, os, json, glob, difflib, unicodedata, subprocess, numpy as np, soundfile as sf
pasta = sys.argv[1]; qual = sys.argv[2] if len(sys.argv) > 2 else "homem"; vel = float(sys.argv[3]) if len(sys.argv) > 3 else 1.14
PRON = {r"\bWhatsApp\b": "uótsápi", r"\bBusiness\b": "bíznis", r"\bchat\b": "tchét", r"\bCPM\b": "cê pê ême", r"\bCTR\b": "cê tê érre", r"\bCPA\b": "cê pê á", r"\bROAS\b": "róas", r"\bCPM\b": "cê pê ême", r"\bCPC\b": "cê pê cê", r"\bCTA\b": "cê tê á", r"\bROI\b": "rói", r"\bticket\b": "tíquet", r"\b[Pp]ixel\b": "píksel", r"\bThreads\b": "trédis", r"\bMosseri\b": "Mosséri", r"\b[Hh]eadline\b": "réd laine", r"\b[Mm]ockup\b": "mócape", r"\bReel Overlay\b": "ríl ôverlei", r"\bIA\b": "i á", r"\b[Uu]psells?\b": "ápiçéus", r"\border bumps?\b": "órder bâmps", r"\b[Cc]heckout\b": "tchécaut", r"\braio-x\b": "raio xis", r"\bAdam\b": "Édam", r"\blive\b": "láive", r"\bkart\b": "cárti", r"\bWhite\b": "Uáite", r"\bDare\b": "Dér", r"\bRoanoke\b": "Roanôuk", r"\bCroatoan\b": "Croatôan", r"\bWalter Raleigh\b": "Uólter Ráli", r"\bRaleigh\b": "Ráli", r"\bRalph Lane\b": "Rálf Lêin", r"\bLane\b": "Lêin", r"\bFrancis Drake\b": "Frâncis Drêik", r"\bRichard Grenville\b": "Rítchard Grénvil", r"\bGrenville\b": "Grénvil", r"\bGeorge Howe\b": "Djórdj Ráu", r"\bEdward Spicer\b": "Éduard Spáicer", r"\bJamestown\b": "Djêimstaun", r"\bMark Horton\b": "Márk Rórton", r"\bHatteras\b": "Ráteras", r"\bChesapeake\b": "Tchésapik", r"\bEleanor\b": "Élenor", r"\bJohn Lawson\b": "Djón Lóçon", r"\bJohn\b": "Djón", r"\bAlbemarle\b": "Albemárl", r"\bWingina\b": "Uinguina", r"\bPowhatan\b": "Pauatã", r"\bAnanias\b": "Ananías"}
VOZES = {"homem": "pm_alex:0.6,pm_santa:0.4", "mulher": "pf_dora:0.7,af_heart:0.3"}
linhas = [l.strip() for l in open(f"{pasta}/fala.txt", encoding="utf-8") if l.strip()]
def fala(t):
    for a, b in PRON.items(): t = re.sub(a, b, t)
    return t
limites = []
if qual != "gravada":
    from kokoro_onnx import Kokoro
    h = os.path.expanduser("~/tts/"); k = Kokoro(h + "kokoro-v1.0.onnx", h + "voices-v1.0.bin")
    voz = sum(k.get_voice_style(n) * float(w) for n, w in (p.split(":") for p in VOZES[qual].split(",")))
    out, acc = [], 0
    for i, l in enumerate(linhas):
        a, sr = k.create(fala(l), voice=voz, speed=vel, lang="pt-br")
        n = np.flatnonzero(np.abs(a) > .012); a = a[max(0, n[0] - 600): n[-1] + 1800]      # sem silêncio nas pontas
        # respiro curto; maior depois de "Essa é a..." (fecha o bloco)
        pausa = .26 if re.match(r"Ess[ea]s? (é|são)", l) else .11
        limites.append((acc / sr, (acc + len(a)) / sr)); s = np.zeros(int(sr * pausa), a.dtype); out += [a, s]; acc += len(a) + len(s)
    sf.write(f"{pasta}/voz.wav", np.concatenate(out), sr)
norm = lambda w: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", w.lower()).encode("ascii", "ignore").decode())
def proporcional(ws, a, b):
    p = [len(norm(w)) + 2 + (3 if re.search(r"[.,!?:]$", w) else 0) for w in ws]; s, t, r = sum(p), a, []
    for x in p: r.append([t, t + (b - a) * x / s]); t = r[-1][1]
    return r
# Alinhamento: Parakeet v3 (sherpa-onnx), se existir em ~/tts/parakeet; senão, proporcional.
palavras = []; d = os.path.expanduser("~/tts/parakeet"); rec = None
if os.path.exists(d + "/encoder.int8.onnx"):
    import sherpa_onnx
    rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=d + "/encoder.int8.onnx", decoder=d + "/decoder.int8.onnx", joiner=d + "/joiner.int8.onnx", tokens=d + "/tokens.txt", model_type="nemo_transducer", num_threads=2)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{pasta}/voz.wav", "-ac", "1", "-ar", "16000", "/tmp/_v16.wav"], check=True)
au, sr16 = sf.read("/tmp/_v16.wav", dtype="float32")
def ouvir(a, b):
    s = rec.create_stream(); s.accept_waveform(sr16, np.concatenate([au[int(a * sr16):int(b * sr16)], np.zeros(8000, "float32")])); rec.decode_stream(s)
    r = []
    for tk, t in zip(s.result.tokens, s.result.timestamps):
        if tk.startswith((" ", "▁")) or not r: r.append([tk.strip(" ▁"), a + t])
        else: r[-1][0] += tk
    return [x for x in r if norm(x[0])]
def alinhar(ws, a, b):
    base = proporcional(ws, a, b)
    if not rec: return base
    ou = ouvir(a, b); m = difflib.SequenceMatcher(None, [norm(w) for w in ws], [norm(x[0]) for x in ou], autojunk=False)
    anc = {i + j: ou[k + j][1] for i, k, n in m.get_matching_blocks() for j in range(n)}
    pts = [(0, a)] + [(i, t) for i, t in sorted(anc.items()) if i > 0] + [(len(ws), b)]; r = []
    for (i, t), (j, u) in zip(pts, pts[1:]): r += proporcional(ws[i:j], t, max(u, t + .04))
    return r
if qual == "gravada":                                   # acha os limites de cada frase ouvindo o áudio inteiro
    ou = []; D = len(au) / sr16; t = 0
    while t < D: ou += [x for x in ouvir(t, min(D, t + 24)) if not ou or x[1] > ou[-1][1]]; t += 22
    tudo = [(i, w) for i, l in enumerate(linhas) for w in l.split()]; m = difflib.SequenceMatcher(None, [norm(w) for _, w in tudo], [norm(x[0]) for x in ou], autojunk=False)
    ini = {}
    for i, k, n in m.get_matching_blocks():
        for j in range(n): ini.setdefault(tudo[i + j][0], ou[k + j][1])
    st = [ini.get(i) for i in range(len(linhas))]; st[0] = st[0] or 0
    for i in range(1, len(st)):
        if st[i] is None: st[i] = st[i - 1] + len(linhas[i - 1]) / 15
    limites = list(zip(st, st[1:] + [D]))
res = []
for l, (a, b) in zip(linhas, limites):
    ws = l.split(); res.append({"texto": l, "ini": round(a, 3), "fim": round(b, 3), "palavras": [{"w": w, "s": round(s, 3), "e": round(e, 3)} for w, (s, e) in zip(ws, alinhar(ws, a, b))]})
json.dump({"dur": round(limites[-1][1] + .9, 2), "linhas": res}, open(f"{pasta}/tempos.json", "w"), ensure_ascii=False, indent=0)
print("duração", limites[-1][1], "alinhado" if rec else "proporcional")
for x in res: print(x["ini"], x["texto"], [p["s"] for p in x["palavras"]][:14])
