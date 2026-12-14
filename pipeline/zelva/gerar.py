# uso: python3 gerar.py <tempos.json> <spec.json> <saida.json> [fala_ed 0|1] [hora]
import json, sys, math
tempos = json.load(open(sys.argv[1])); spec = json.load(open(sys.argv[2]))
fala = sys.argv[4] == "1" if len(sys.argv) > 4 else True
hora = sys.argv[5] if len(sys.argv) > 5 else "tarde"
assert len(spec) == len(tempos), (len(spec), len(tempos))
n = math.ceil((tempos[-1][1] + 1.2) * 24)
tom = []
for i, (s, (a, b)) in enumerate(zip(spec, tempos)):
    de = 0 if i == 0 else round(a * 24)
    ate = n if i == len(spec) - 1 else round(tempos[i + 1][0] * 24)
    t = dict(s); t["de"], t["ate"] = de, ate
    t["falas"] = [(round(a * 24), round(b * 24))]
    tom.append(t)
json.dump({"n": n, "hora": hora, "fala_ed": fala, "tomadas": tom}, open(sys.argv[3], "w"), ensure_ascii=False, indent=1)
print(n, "quadros")
