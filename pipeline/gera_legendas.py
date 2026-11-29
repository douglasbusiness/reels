# uso: python3 gera_legendas.py fala.txt narracao.mp3.tempos.json saida.json
# Divide cada linha em palavras com tempo proporcional e agrupa em 2-3 palavras (estilo CapCut).
import json, re, sys
linhas = [l for l in open(sys.argv[1], encoding="utf-8").read().splitlines() if l.strip()]
tempos = json.load(open(sys.argv[2])); words = []
for l, (a, b) in zip(linhas, tempos):
    ws = l.split(); pesos = [len(re.sub(r"\W", "", w)) + 2 for w in ws]; tot = sum(pesos); t = a
    for w, p in zip(ws, pesos):
        d = (b - a) * p / tot; words.append({"w": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d
grupos, g = [], []
for w in words:
    g.append(w)
    if len(g) == 3 or re.search(r"[.,:!?]$", w["w"]): grupos.append(g); g = []
if g: grupos.append(g)
json.dump(grupos, open(sys.argv[3], "w"), ensure_ascii=False); print(len(grupos), "grupos")
