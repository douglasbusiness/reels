# Capa do Reel (aparece no feed). Uso:
# python3 capa.py <cena3d.mp4 (sem legenda; de preferência a cena do boneco 3D)> <segundo_do_fundo> "<LINHA 1>" "<LINHA 2 destaque>" <saida.jpg> [cor_destaque]
# O texto fica no centro (área que aparece no recorte 3:4 do grid). Linhas curtas: até ~14 caracteres.
import sys, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
v, t, l1, l2, out = sys.argv[1:6]; cor = sys.argv[6] if len(sys.argv) > 6 else "#FFD400"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", t, "-i", v, "-frames:v", "1", "/tmp/_capa.png"], check=True)
im = Image.open("/tmp/_capa.png").convert("RGB").resize((1080, 1920)).filter(ImageFilter.GaussianBlur(3))
ov = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
d.rectangle([0, 520, 1080, 1400], fill=(0, 0, 0, 150)); im = Image.alpha_composite(im.convert("RGBA"), ov)
d = ImageDraw.Draw(im); F = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def linha(txt, y, cor, tam):
    while True:
        f = ImageFont.truetype(F, tam); w = d.textlength(txt, font=f)
        if w <= 960 or tam < 60: break
        tam -= 6
    d.text(((1080 - w) / 2, y), txt, font=f, fill=cor, stroke_width=8, stroke_fill="black")
    return tam
linha(l1.upper(), 700, "white", 120); linha(l2.upper(), 880, cor, 150)
d.text((540 - d.textlength("@douglas.business00", font=ImageFont.truetype(F, 42)) / 2, 1290), "@douglas.business00", font=ImageFont.truetype(F, 42), fill=(230, 230, 230))
im.convert("RGB").save(out, quality=90); print(out)
