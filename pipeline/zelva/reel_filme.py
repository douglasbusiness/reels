"""Motor de Reels narrados no estilo da skill animacao-cel-3d (molde opus_filme.py do exemplo do vidro).

Um Reel = uma cena só, no laboratório azul com a luz pêssego da janela. Édouard é quem explica (atrás da ponta direita
da bancada, perto do quadro-negro); Henri é o amigo que anuncia (atrás da ponta esquerda) e reage. Cada fala da
narração é uma tomada: um plano de câmera (sempre andando), a pose-chave de cada um, as expressões e, se pedido,
o texto em giz no quadro-negro.

    blender --factory-startup -b -P reel_filme.py -- <reel.json> preparar [pct]
    blender --factory-startup -b -P reel_filme.py -- <reel.json> render a:b[:passo] [pct]

reel.json: {"n": quadros a 24 q/s, "hora": "tarde"|"dourada", "fala_ed": true|false,
            "tomadas": [{"de": q, "ate": q, "plano": "geral|dois|medio_ed|close_ed|close_he|medio_he|quadro",
                         "ed": pose, "he": pose, "ed_r": {rosto}, "he_r": {rosto}, "quadro": "TEXTO|LINHA 2",
                         "ed_olha": "he|cam|quadro", "fala": true}]}
"""
import json
import math
import os
import sys

import bpy
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import camera_viva as CV  # noqa: E402
import cena_base as CB  # noqa: E402
import kit_blender as K  # noqa: E402
import movimento as MV  # noqa: E402
import opus_cenario as OC  # noqa: E402
import pegada as PGd  # noqa: E402
import personagem as PG  # noqa: E402
import poses_prontas as PP  # noqa: E402

args = sys.argv[sys.argv.index("--") + 1:]
ARQ, MODO = os.path.abspath(args[0]), args[1]
FAIXA = args[2] if MODO == "render" else None
PCT = int(args[-1]) if args[-1].isdigit() else 40
R = json.load(open(ARQ))
N = R["n"]
SAIDA = os.environ.get("SAIDA_REEL") or os.path.join(os.path.dirname(ARQ), os.path.splitext(os.path.basename(ARQ))[0])
ED, HE = "opus_edouard", "opus_henri"
ED_M, RUMO_ED = (0.62, 2.30), -22.0
HE_M, RUMO_HE = (-0.52, 2.06), 48.0
QX, QY, QZ = 1.75, OC.FUNDO - 0.125, 1.55


def expressao(a, q, ate=None, **rosto):
    a.camada(q, lambda qq, r=dict(rosto): {"rosto": r}, ate=ate)


def _ir(ctx, q):
    ctx["cmv"].aplicar(ctx["quadros"], q)
    bpy.context.view_layer.update()


def _cabeca(ctx, nome, q):
    _ir(ctx, q)
    at = ctx["p"][nome].ator
    cab = at.ponto("Head")
    topo = at.ponto("head_end") if "head_end" in at.arm.pose.bones else cab + Vector((0, 0, 0.2))
    return cab + (topo - cab) * 0.35


def _frente(ctx, nome, q):
    _ir(ctx, q)
    fr = ctx["p"][nome].arm.matrix_world.to_3x3().normalized() @ Vector((0, -1, 0))
    fr.z = 0
    return fr.normalized()


# ---------------------------------------------------------------- poses extras (o corpo inteiro em cada chave)
def registrar_poses():
    mc = PP.POSES["maos_na_cintura"]
    PGd.registrar("r_cetico", juntas={**{k: list(v) for k, v in mc["juntas"].items()}, "cabeca": [-4, 0, 6],
                                      "coluna1": [-4, 0, 0]},
                  maos=dict(mc["maos"]), alcance={k: dict(v) for k, v in mc["alcance"].items()})
    PGd.registrar("r_aponta", juntas={"coluna1": [2, 0, 0], "braco.D": [74, -30, 0], "antebraco.D": [14, 0, -20]},
                  maos={"E": {"pega": "relaxada"}, "D": {"pega": "aponta"}})
    PGd.registrar("r_explica", juntas={"coluna1": [3, 0, 0], "braco.D": [30, -20, 10], "antebraco.D": [70, 0, -60],
                                       "braco.E": [24, 18, -8], "antebraco.E": [55, 0, -50]},
                  maos={"E": {"pega": "aberta"}, "D": {"pega": "aberta"}})
    PGd.registrar("r_explica2", juntas={"coluna1": [4, 0, -3], "braco.D": [40, -26, 16], "antebraco.D": [62, 0, -70],
                                        "braco.E": [10, -38, 0], "antebraco.E": [22, 0, -75]},
                  maos={"E": {"pega": "relaxada"}, "D": {"pega": "aberta"}})
    PGd.registrar("r_alarme", juntas={"coluna1": [-1, 0, 0], "coluna2": [-2, 0, 0], "clavicula.E": [0, 8, 0],
                                      "clavicula.D": [0, 8, 0]},
                  maos={"E": {"pega": "aberta"}, "D": {"pega": "aberta"}},
                  alcance={"E": {"local": [0.30, -0.32, 1.06], "normal_local": [0.3, -1, 0.1], "peso_normal": 0.4},
                           "D": {"local": [-0.30, -0.32, 1.06], "normal_local": [-0.3, -1, 0.1], "peso_normal": 0.4}})
    PGd.registrar("r_escuta", juntas={"coluna1": [5, 0, 0], "coluna2": [3, 0, 0], "pescoco": [4, 0, 0]},
                  maos={"E": {"pega": "relaxada"}, "D": {"pega": "relaxada"}})


POSE_ALIAS = {"explica": "r_explica", "explica2": "r_explica2", "aponta": "r_aponta", "cetico": "r_cetico",
              "alarme": "r_alarme", "escuta": "r_escuta", "pensa": "pensar.D", "mostra": "mostrar.D",
              "cintura": "maos_na_cintura", "acena": "acenar_baixo.D", "parado": "parado", "surpreso": "surpreso",
              "triste": "triste"}


def _p(nome):
    return POSE_ALIAS.get(nome, nome)


# ---------------------------------------------------------------- o quadro-negro com o texto em giz
def textura_quadro(txt, nome):
    from PIL import Image, ImageDraw, ImageFont
    W, H = 1500, 950
    im = Image.new("RGB", (W, H), (63, 90, 69))
    d = ImageDraw.Draw(im)
    linhas = [l for l in txt.split("|") if l]
    fonte = "/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"
    tam = 190
    while tam > 60:
        f = ImageFont.truetype(fonte, tam)
        larg = max(d.textlength(l, font=f) for l in linhas)
        alt = tam * 1.15 * len(linhas)
        if larg <= W * 0.70 and alt <= H * 0.80:
            break
        tam -= 8
    f = ImageFont.truetype(fonte, tam)
    y = (H - tam * 1.15 * len(linhas)) / 2
    for i, l in enumerate(linhas):
        w = d.textlength(l, font=f)
        cor = (246, 214, 120) if i == len(linhas) - 1 and len(linhas) > 1 else (238, 238, 226)
        d.text(((W - w) / 2, y + i * tam * 1.15), l, font=f, fill=cor)
    caminho = os.path.join(SAIDA, "quadro", nome + ".png")
    os.makedirs(os.path.dirname(caminho), exist_ok=True)
    im.save(caminho)
    img = bpy.data.images.load(caminho)
    m = bpy.data.materials.new("quadro_" + nome)
    m.use_nodes = True
    nt = m.node_tree
    for nd in list(nt.nodes):
        nt.nodes.remove(nd)
    tx = nt.nodes.new("ShaderNodeTexImage")
    tx.image = img
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs[1].default_value = 0.92
    nt.links.new(tx.outputs[0], em.inputs[0])
    nt.links.new(em.outputs[0], nt.nodes.new("ShaderNodeOutputMaterial").inputs[0])
    return m


def objetos(ctx):
    for o in list(bpy.data.objects):
        if o.name.startswith(("giz_conta", "giz_contb", "giz_balao")):
            o.hide_render = True
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(QX, QY, QZ), rotation=(math.radians(90), 0, 0))
    pl = bpy.context.active_object
    pl.name = "quadro_texto"
    pl.scale = (1.44, 0.89, 1)
    for c in list(pl.users_collection):
        c.objects.unlink(pl)
    ctx["col"].objects.link(pl)
    pl["sem_colisao"] = True
    ctx["placa"] = pl
    ctx["mats_quadro"] = {}
    for k, t in enumerate(R["tomadas"]):
        if t.get("quadro"):
            ctx["mats_quadro"][k] = textura_quadro(t["quadro"], f"t{k:02d}")
    vazio = textura_quadro(R.get("quadro_inicio", " "), "vazio")
    ctx["mat_vazio"] = vazio
    pl.data.materials.append(vazio)


def por_quadro(q, ctx):
    pl = ctx["placa"]
    mat = ctx["mat_vazio"]
    for k, t in enumerate(R["tomadas"]):
        if t["de"] <= q and k in ctx["mats_quadro"]:
            mat = ctx["mats_quadro"][k]
    pl.data.materials[0] = mat


# ---------------------------------------------------------------- encenação
def roteiro(cmv, ctx):
    registrar_poses()
    ed_p, he_p = ctx["p"][ED], ctx["p"][HE]
    ae = cmv.ator(ed_p, ED_M, rumo=RUMO_ED)
    ah = cmv.ator(he_p, HE_M, rumo=RUMO_HE)
    quadro_pt = Vector((QX - 0.3, QY, QZ + 0.1))
    ae.chave(0, _p(R["tomadas"][0].get("ed", "explica")))
    ah.chave(0, _p(R["tomadas"][0].get("he", "escuta")))
    ae.olhar(-10, Vector((0.55, -1.0, 1.55)), cruza=8)
    ah.olhar(-10, ae, cruza=8)
    for k, t in enumerate(R["tomadas"]):
        a, b = t["de"], t["ate"]
        if k:
            ae.chave(a + 2, _p(t.get("ed", "explica")), dur=t.get("dur", 12))
            ah.chave(a + 4, _p(t.get("he", "escuta")), dur=t.get("dur", 12))
        alvo = t.get("ed_olha", "cam" if t["plano"] in ("close_ed", "medio_ed", "geral") else "he")
        if alvo == "he":
            ae.olhar(a, ah, cruza=8)
        elif alvo == "quadro":
            ae.olhar(a, quadro_pt, cruza=10, tronco=True)
        else:
            ae.olhar(a, lambda q, ctx=ctx: Vector(ctx.get("cams_prev", {}).get(q, (0.55, -1.0, 1.55))), cruza=8)
        ah.olhar(a + 3, quadro_pt if t.get("he_olha") == "quadro" else ae, cruza=10)
        expressao(ae, a, ate=b, **t.get("ed_r", {"sobrancelha": "contente", "boca": 0}))
        expressao(ah, a, ate=b, **t.get("he_r", {"sobrancelha": 0, "boca": 0}))
        if R.get("fala_ed") and t.get("fala", True):
            for (fa, fb) in t.get("falas", [(a, b)]):
                if fb - fa > 6:
                    ae.falar(fa, fb - fa)
    ctx["at"] = {ED: ae, HE: ah}
    return ctx["at"]


# ---------------------------------------------------------------- câmera: uma por tomada, sempre andando
def camera(cmv, quadros, at, ctx):
    ctx["cmv"], ctx["quadros"] = cmv, quadros
    cams = [None] * N
    for k, t in enumerate(R["tomadas"]):
        a, b, pl = t["de"], t["ate"], t["plano"]
        qm = (a + b) // 2
        s = 1 if k % 2 else -1
        if pl == "geral":
            pos = [(0.55 + 0.25 * s, -1.05, 1.70), (0.55 - 0.05 * s, -0.75, 1.62)]
            olha = [(0.45, 2.25, 1.25), (0.48, 2.25, 1.25)]
            lente = (22.0, 23.0)
        elif pl == "dois":
            pos = [(0.05 - 0.10 * s, 0.15, 1.52), (0.08 + 0.05 * s, 0.32, 1.50)]
            olha = [(0.08, 2.20, 1.32), (0.08, 2.20, 1.32)]
            lente = (24.0, 25.0)
        elif pl == "quadro":
            pos = [(QX - 0.06 * s, QY - 1.55, QZ - 0.02), (QX + 0.02 * s, QY - 1.40, QZ)]
            olha = [(QX, QY, QZ), (QX, QY, QZ)]
            lente = (26.0, 27.0)
        else:
            nome = ED if pl.endswith("_ed") else HE
            h = _cabeca(ctx, nome, qm)
            f = _frente(ctx, nome, qm)
            lado = Vector((-f.y, f.x, 0)) * (0.14 * s)
            if pl.startswith("close"):
                c = h + f * 0.85 + lado + Vector((0, 0, 0.02))
                pos = [tuple(c + f * 0.08), tuple(c)]
                olha = [tuple(h + Vector((0, 0, -0.06)))] * 2
                lente = (32.0, 35.0)
            else:
                c = h + f * 1.75 + lado * 2 + Vector((0, 0, -0.12))
                pos = [tuple(c + f * 0.12), tuple(c)]
                olha = [tuple(h + Vector((0, 0, -0.34)))] * 2
                lente = (26.0, 28.0)
        CV.trilha(cams, a, min(b, N), [Vector(p) for p in pos], [Vector(o) for o in olha],
                  lente=lente[0], lente_fim=lente[1], nome=f"T{k + 1} {pl}")
    for q in range(N):
        if cams[q] is None:
            cams[q] = dict(cams[q - 1]) if q else cams[next(i for i in range(N) if cams[i])]
    CV.balanco(cams, 0, N, graus=0.3, cm=1.0, semente=13)
    ctx["cams_prev"] = {q: cams[q]["pos"] for q in range(N)}
    return cams


def montar(cena):
    col, pers, cam, info = OC.laboratorio_paris(cena, PCT, hora=R.get("hora", "tarde"))
    ctx = {"cena": cena, "col": col, "pers": pers, "cam": cam, "info": info, "p": {}}
    for nome in (ED, HE):
        ctx["p"][nome] = PG.Personagem(cena, pers, nome)
    for pp in ctx["p"].values():
        for sl in getattr(pp.malha, "material_slots", []):
            if sl.material and sl.material.node_tree:
                for n_ in sl.material.node_tree.nodes:
                    if n_.type == "VALTORGB":
                        n_.color_ramp.elements[0].color = K.lin("#f3f4f9")
    CB.P.PCT = PCT
    CB.P.ESP_CENARIO = 3.0
    CB.P.MIN_COMPRIMENTO = 8.0
    CB.tinta(cena, pers, col)
    objetos(ctx)
    return ctx


def _salvar(nome, obj):
    os.makedirs(SAIDA, exist_ok=True)
    json.dump(obj, open(os.path.join(SAIDA, nome), "w"),
              default=lambda o: list(o) if hasattr(o, "__iter__") else str(o))


def preparar():
    cena = K.limpar()
    ctx = montar(cena)
    cmv = MV.Cena(N)
    at = roteiro(cmv, ctx)
    import time as _t; _t0=_t.time()
    quadros = cmv.preparar(conferir=False)
    print('[reel] preparar', round(_t.time()-_t0), 's', flush=True)
    cams = camera(cmv, quadros, at, ctx)
    quadros = cmv.refinar(quadros, cams)
    _salvar("quadros.json", quadros)
    _salvar("camera.json", cams)
    print(f"[reel] preparado: {N} quadros")


def render():
    cena = K.limpar()
    ctx = montar(cena)
    cmv = MV.Cena(N)
    roteiro(cmv, ctx)
    quadros = json.load(open(os.path.join(SAIDA, "quadros.json")))
    for nome, fr in quadros.items():
        for f in fr:
            f["rosto"] = {k: (tuple(v) if k == "olhar" else v) for k, v in f.get("rosto", {}).items()}
    cams = json.load(open(os.path.join(SAIDA, "camera.json")))
    partes = FAIXA.split(":")
    if "," in FAIXA:
        lista = [int(x) for x in FAIXA.split(",")]
    else:
        a, b = int(partes[0]), int(partes[1])
        passo = int(partes[2]) if len(partes) > 2 else 1
        lista = list(range(a, min(b, N), passo))
    cena.eevee.taa_render_samples = int(os.environ.get("AMOSTRAS", "2"))
    cam = ctx["cam"]
    for q in lista:
        nome_q = os.path.join(SAIDA, f"q{q:04d}.png")
        if os.path.exists(nome_q) and not os.environ.get("REFAZER"):
            continue
        cena.frame_set(q)
        cmv.aplicar(quadros, q)
        bpy.context.view_layer.update()
        por_quadro(q, ctx)
        cc = cams[q]
        CB.por_camera(cam, Vector(cc["pos"]), Vector(cc["olha"]), cc["lente"])
        bpy.context.view_layer.update()
        cena.render.filepath = nome_q
        bpy.ops.render.render(write_still=True)
        print(f"[reel] quadro {q}", flush=True)


if MODO == "preparar":
    preparar()
else:
    render()
