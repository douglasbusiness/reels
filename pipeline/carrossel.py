# Gera os slides de um carrossel 4:5 (1080x1350, JPEG) no estilo do perfil.
# Uso: python3 carrossel.py slides.json pasta_saida [tema]
# slides.json: [{"titulo": "...", "texto": "...", "destaque": "..."}]  (1º = capa, último = CTA)
# tema: verde | azul | amarelo | roxo (varie entre carrosséis)
import json, sys, os, textwrap
from PIL import Image, ImageDraw, ImageFont
TEMAS = {"verde": ("#07140f", "#2BD98A"), "azul": ("#0a1222", "#4FC3FF"), "amarelo": ("#14110a", "#FFC23A"), "roxo": ("#120a21", "#B388FF")}
slides = json.load(open(sys.argv[1], encoding="utf-8")); out = sys.argv[2]; bg, ac = TEMAS[sys.argv[3] if len(sys.argv) > 3 else "verde"]
os.makedirs(out, exist_ok=True)
B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; R = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
def bloco(d, txt, font, x, y, w, cor, esp=1.25):
    x0, w0 = x, w
    for par in txt.split("\n"):
        cur = ""; x, w = x0, w0
        if par.startswith("☐ "):  # item de checklist: caixinha colorida, texto alinhado e respiro entre itens
            y += 22; d.text((x, y), "☐", font=font, fill=ac); par = par[2:]; x += 62; w -= 62
        for pal in par.split():
            t = (cur + " " + pal).strip()
            if d.textlength(t, font=font) > w and cur:
                d.text((x, y), cur, font=font, fill=cor); y += int(font.size * esp); cur = pal
            else: cur = t
        d.text((x, y), cur, font=font, fill=cor); y += int(font.size * esp)
    return y
N = len(slides)
for i, s in enumerate(slides):
    im = Image.new("RGB", (1080, 1350), bg); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1080, 14], fill=ac)
    capa = i == 0
    tt = ImageFont.truetype(B, 92 if capa else 64)
    y = 300 if capa else 150
    if s.get("destaque"):
        y = bloco(d, s["destaque"].upper(), ImageFont.truetype(B, 120 if capa else 96), 80, y, 920, ac, 1.1) + 20
    y = bloco(d, s.get("titulo", "").upper() if capa else s.get("titulo", ""), tt, 80, y, 920, "white", 1.15) + 30
    if s.get("texto"):
        bloco(d, s["texto"], ImageFont.truetype(R, 46), 80, y, 920, "#d9d9d9", 1.4)
    f = ImageFont.truetype(B, 34)
    d.text((80, 1250), "@douglas.business00", font=f, fill="#bdbdbd")
    pag = "ARRASTA →" if capa else f"{i + 1}/{N}"
    d.text((1000 - d.textlength(pag, font=f), 1250), pag, font=f, fill=ac)
    im.save(f"{out}/{i + 1:02d}.jpg", quality=90)
print(N, "slides em", out)
