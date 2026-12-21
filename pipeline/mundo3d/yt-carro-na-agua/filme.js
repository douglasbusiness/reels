// Canal Emily Castro (YouTube Shorts) — "O que fazer se o carro cair na água". Estilo "Curioso" (ver GUIA-YOUTUBE.md).
// Fontes: Universidade de Manitoba (Giesbrecht), NPR, AAA (teste de quebra-vidros, 2019), Portal do Trânsito, Nova Pimentel.
import { curioso } from "/curioso.js";
export const cenario = "ruanoite"; export const marca = "Emily Castro"; export const suave = true;
export function montar(M) {
  const { L, P, U, THREE, add, caixa, cil, bola, grupo, mat, passo } = M, { seg, eo, io, back, lerp, rnd, clamp } = U, H = 1920, W = 1080; const C = curioso(M);
  const AG = -.35, LX = 0, LZ = 8;                                              // nível da água e lugar do carro no lago
  // ===== cenário: rua, barranco e lago =====
  M.scene.children.filter(o => o.position.z > .4 && o.position.y < .5 && !o.isLight).forEach(o => o.visible = false);
  const chao = M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 120); chao.scale.y = .5; chao.position.z = -27;
  C.rua({ postes: [-7, -1.5, 4.5, 10] });
  for (let i = 0; i < 14; i++) { const f = add(new THREE.PlaneGeometry(1.1, .12), "#e9e9ee", -16 + i * 2.5, .015, 1.3); f.rotation.x = -Math.PI / 2; f.castShadow = false; }
  add(new THREE.BoxGeometry(80, 1.6, .3), "#7b7f8c", 0, -.76, 3.05);
  const mAg = new THREE.MeshPhongMaterial({ color: "#1b5c9e", specular: "#6fa8d8", shininess: 60, flatShading: true });
  const lago = new THREE.Mesh(new THREE.PlaneGeometry(70, 30, 90, 40), mAg); lago.rotation.x = -Math.PI / 2; lago.position.set(0, AG, 18); lago.receiveShadow = true; M.scene.add(lago);
  passo(t => { const p = lago.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sin(x * .9 + t * 1.7) * .035 + Math.sin(y * 1.3 - t * 1.4 + x * .4) * .035); } p.needsUpdate = true; });
  const poca = new THREE.Mesh(new THREE.PlaneGeometry(9, 5.4), new THREE.MeshPhongMaterial({ color: "#6b5a43", specular: "#c9b48a", shininess: 50 })); poca.rotation.x = -Math.PI / 2; poca.position.set(-6.5, .3, .4); M.scene.add(poca);

  // ===== carro (de frente para -x; motorista do lado +z, virado para a câmera) =====
  const fazCarro = (cor) => {
    const g = grupo(0, 0, 0), mc = mat(cor), esc = mat("#20242e"), vid = new THREE.MeshPhongMaterial({ color: "#a9d4f2", transparent: true, opacity: .13, shininess: 90, side: THREE.DoubleSide, depthWrite: false });
    add(caixa(3.7, .5, 1.72, .16), mc, 0, .55, 0, g); add(caixa(1.05, .16, 1.6, .07), mc, -1.3, .8, 0, g); add(caixa(3.76, .14, 1.76, .05), esc, 0, .36, 0, g);
    add(caixa(1.75, .1, 1.5, .05), mc, .15, 1.66, 0, g);
    [[-.92, -.3], [1.15, .25]].forEach(([x, inc]) => [-1, 1].forEach(s => { const p = add(caixa(.09, .98, .08, .03), mc, x, 1.22, s * .76, g); p.rotation.z = inc; }));
    [-1, 1].forEach(s => add(caixa(.09, .9, .07, .03), mc, .22, 1.22, s * .77, g));
    const pb = add(new THREE.PlaneGeometry(1.42, .92), vid, -.94, 1.23, 0, g); pb.rotation.order = "YXZ"; pb.rotation.y = -Math.PI / 2; pb.rotation.x = -.3; pb.castShadow = false;
    const vF = add(new THREE.BoxGeometry(1.0, .84, .03), vid, -.35, 1.2, .78, g), vT = add(new THREE.BoxGeometry(.85, .84, .03), vid, .7, 1.2, .78, g); vF.castShadow = vT.castShadow = false;
    [-1.15, 1.15].forEach(x => [-1, 1].forEach(s => { const r = add(cil(.34, .34, .22, 20), "#14161c", x, .34, s * .8, g); r.rotation.x = Math.PI / 2; const q = add(cil(.17, .17, .24, 12), "#aeb6c2", x, .34, s * .8, g); q.rotation.x = Math.PI / 2; }));
    const luz = (c, x) => [-1, 1].forEach(s => { const m = add(caixa(.06, .16, .34, .03), new THREE.MeshBasicMaterial({ color: c }), x, .62, s * .55, g); m.castShadow = false; }); luz("#fff3c0", -1.86); luz("#ff3b3b", 1.86);
    [-.35, .72].forEach(x => { add(caixa(.22, .05, .05, .02), "#e6e9ee", x + .22, .68, .88, g); });                    // maçanetas
    [[.02, .36], [.02, -.36], [1.0, 0]].forEach(([x, z]) => add(caixa(.14, .62, x === 1 ? 1.3 : .5, .06), "#39415a", x, 1.02, z, g));
    const vol = add(new THREE.TorusGeometry(.17, .025, 8, 20), esc, -.78, .98, .36, g); vol.rotation.y = Math.PI / 2; vol.rotation.x = .2;
    const mala = grupo(1.2, .82, 0, g); add(caixa(.68, .1, 1.5, .04), mc, .3, 0, 0, mala);
    const L1 = new THREE.PointLight("#ffe6bd", 1.6, 3, 1.4); L1.position.set(-.75, 1.45, .55); g.add(L1);
    return { g, vF, vT, mala, vid };
  };
  const carro = fazCarro("#e0413a");
  // elenco de dentro do carro
  const ROUPA = { pele: "#e9b48a", cabelo: "#2b1710", roupa: "#ffc62e", calca: "#2a3350", penteado: "coque" }, F1 = { pele: "#e9b48a", cabelo: "#3a2012", roupa: "#36b7c9", penteado: "longo", altura: .8 }, F2 = { pele: "#e9b48a", cabelo: "#3a2012", roupa: "#ff7fa8", penteado: "cachos", altura: .66 };
  const senta = (o, x, y, z, gira) => { const s = grupo(x, y, z, carro.g), b = M.boneco({ ...o, gira }); s.add(b.g); s.base = [x, y, z]; return [s, b]; };
  const [aEu, eu] = senta(ROUPA, -.33, -.52, .34, -.75), [aK1, k1] = senta(F1, .62, -.2, .42, -.5), [aK2, k2] = senta(F2, .74, .0, -.2, -.4);
  const cinto = add(new THREE.BoxGeometry(.95, .065, .025), "#12151d", -.1, 1.02, .64, carro.g); cinto.rotation.z = .8; M.some(cinto, P(13, "cinto.")); M.pop(cinto, L(23), { som: null }); M.some(cinto, L(24));
  const quepe = grupo(0, .5, 0, eu.cab); add(cil(.34, .27, .17, 20), "#ffffff", 0, .08, 0, quepe); add(cil(.28, .28, .09, 20), "#16264f", 0, -.02, 0, quepe); add(bola(.05, 1), "#ffd21f", 0, .04, .29, quepe); const aba = add(cil(.2, .2, .025, 16), "#16264f", 0, -.06, .22, quepe); aba.rotation.x = .2; M.pop(quepe, P(8, "capitão") - .3, { som: "brilho" }); M.some(quepe, L(9));
  // elenco de fora
  const euF = M.boneco({ ...ROUPA, x: -.1, z: 2.2 }), k1F = M.boneco({ ...F1, x: -.72, z: 2.3 }), k2F = M.boneco({ ...F2, x: .5, z: 2.35 }), amigo = M.boneco({ x: 3.55, z: 2.0, gira: .1, pele: "#8a5534", cabelo: "#1c120d", roupa: "#7a5cd6", calca: "#22345f", penteado: "topete" });

  // ===== pose do carro por trecho =====
  const boia = t => ({ x: LX, y: -.98 + Math.sin(t * 2.1) * .05, z: LZ, rz: .06 + Math.sin(t * 1.6) * .03, rx: Math.sin(t * 1.9) * .025, ry: 0 });
  const afunda = (t0, t1, a, b) => t => { const k = seg(t, t0, t1), p = boia(t); p.y = lerp(a, b, k); p.rz += .16 * k; return p; };
  const rua = (x, z = 1.3, ry = 0) => () => ({ x, y: 0, z, rx: 0, ry, rz: 0 });
  const cena = [
    [0, t => { const k = seg(t, 0, .75), p = boia(t); if (t < .75) return { x: LX + 1.2 * (1 - k), y: lerp(1.2, -1.1, k * k), z: lerp(4.6, LZ, k), rz: .3 * (1 - k) + .1, rx: .15 * (1 - k), ry: -.35 * (1 - k) }; p.y -= .22 * Math.exp(-(t - .75) * 3) * Math.cos((t - .75) * 9); return p; }],
    [L(3), t => { const k = .3 + .7 * seg(t, L(3), P(3, "repente")), w = seg(t, P(3, "pista"), P(3, "repente")); return { x: lerp(8, -2.5, k), y: 0, z: 1.2 + w * 1.1, rx: 0, rz: 0, ry: Math.sin(w * 9) * .28 * w }; }],
    [P(3, "repente"), boia],
    [P(7, "vez"), afunda(P(7, "vez"), L(8), -.98, -2.7)],
    [L(8), t => ({ x: 0, y: .25 + Math.sin(t * 1.5) * .06, z: 1.2, rx: Math.sin(t) * .03, ry: 0, rz: .12 })],
    [L(9), boia],
    [L(15), afunda(L(15), L(16), -1.12, -1.3)],
    [L(16), boia],
    [L(18), t => { const p = boia(t); p.y = lerp(-1.3, -2.4, seg(t, L(18), L(19))); return p; }],
    [L(19), boia],
    [L(20), rua(1.2, 1.1)],
    [L(23), t => { const k = eo(seg(t, L(23) - .2, P(23, "entra"))), v = io(seg(t, P(23, "Dá"), P(23, "Dá") + .75)); return { x: lerp(4.5, .6, k) + v * .9, y: 0, z: 1.1, rx: 0, rz: 0, ry: v * Math.PI }; }],
    [L(24), boia],
    [L(25), t => { const p = boia(t); p.y = -1.9; p.x = 1.6; p.z = 9; return p; }],
  ];
  passo(t => { let f = cena[0][1]; for (const [a, b] of cena) if (t >= a) f = b; const p = f(t); carro.g.position.set(p.x, p.y, p.z); carro.g.rotation.set(p.rx, p.ry, p.rz); lago.visible = !(t >= L(8) && t < L(9)); poca.visible = t >= L(23) && t < L(24);
    carro.mala.rotation.z = t >= P(20, "porta-malas") - .75 && t < L(22) ? 1.15 : 0;
    // vidro do motorista: desce no "abre", fechado de novo a partir da linha 15, quebrado na 19
    const desce = t >= L(14) && t < L(15) ? io(seg(t, P(14, "abre"), P(14, "abre") + .7)) : (t >= L(16) && t < L(19)) || t >= L(24) ? 1 : 0; carro.vF.position.y = 1.2 - desce * .8; carro.vT.position.y = t >= L(16) && t < L(19) ? .4 : 1.2;
    carro.vF.visible = !(t >= tQ && t < L(20)); });
  // quem está dentro ou fora
  const dentro = (s, b, t0, t1) => passo(t => {                                 // sai pela janela entre t0 e t1 (deitado, passa pelo vão, cai na água)
    s.visible = !(t >= t1 + .5 && t < L(19)) && !(t >= L(20) && t < L(23)) && t < L(25); b.g.children[1].visible = b.g.children[2].visible = b.mao[0].visible = b.mao[1].visible = t > t0 + .25 && t < L(19); const [x, y, z] = s.base; if (t < t0 || t > L(19)) { s.position.set(x, y, z); s.rotation.set(0, 0, 0); return; }
    const a = io(seg(t, t0, t0 + .3)), d = io(seg(t, t0 + .3, t1)); s.position.set(x, lerp(y, 1.02, a) - d * 1.45, lerp(z, -.75, a) + d * 2.35); s.rotation.x = 1.42 * a * (1 - d * .92); });
  dentro(aK1, k1, P(16, "saem"), P(16, "velha")); dentro(aK2, k2, P(16, "velha") + .1, L(17) - .1); dentro(aEu, eu, L(17) + .15, P(17, "janela") + .3);
  [euF, k1F, k2F].forEach(b => { M.some(b.g, 0); M.pop(b.g, L(18), { som: null }); M.some(b.g, L(19)); M.pop(b.g, L(25), { som: null }); }); M.some(amigo.g, 0); M.pop(amigo.g, L(21)); M.some(amigo.g, L(22));

  // ===== quebra-vidro (martelinho laranja) =====
  const martelo = pai => { const g = grupo(0, 0, 0, pai); add(cil(.035, .04, .34, 10), "#ff7a1a", 0, 0, 0, g); const c = add(cil(.05, .05, .2, 10), "#d9dee6", 0, .18, 0, g); c.rotation.x = Math.PI / 2; const p = add(M.cone(.05, .08, 10), "#8d96a5", 0, .18, .14, g); p.rotation.x = Math.PI / 2; return g; };
  const tQ = P(19, "lado"), m1 = martelo(carro.g); passo(t => { m1.visible = t >= P(19, "quebra-vidro") - .2 && t < L(20) || t >= L(20) && t < P(20, "porta-malas") - .75; if (t < L(20)) { const g = Math.max(0, Math.sin(seg(t, tQ - .9, tQ) * Math.PI * 3)); m1.position.set(-.62, 1.12, lerp(.45, .6, 1 - g)); m1.rotation.set(.1 - g * .7, 0, 0); m1.scale.setScalar(1.25); } else { m1.position.set(-.3, 1.2, .55); m1.rotation.set(0, t * 2, .3); m1.scale.setScalar(1.5); } });
  M.som(tQ, "estoura", 1); M.som(tQ, "brilho", .6); M.confete(tQ, LX - .35, 0, LZ + 1, 60, ["#d8f0ff", "#a9d4f2", "#ffffff"], 1.6);
  const malas = grupo(1.5, .8, 0, carro.g); add(caixa(.5, .32, .5, .04), "#c9853e", -.05, .18, .42, malas); add(bola(.2, 2), "#ffffff", .02, .24, -.05, malas); add(caixa(.45, .22, .4, .06), "#3f7fe0", 0, .14, -.48, malas); add(caixa(.3, .2, .3, .04), "#2bb3a3", -.05, .44, .42, malas); const gc = add(cil(.03, .03, .8, 8), "#ff5a7a", .1, .5, -.3, malas); gc.rotation.z = .3; const m2 = martelo(malas); m2.position.set(.28, .42, .12); m2.scale.setScalar(1.3); passo(t => { malas.visible = t >= P(20, "porta-malas") - .75 && t < L(22); });

  // ===== chuva, respingos e luz do lago =====
  const luzL = new THREE.PointLight("#ffd9a0", 14, 12, 1.3); luzL.position.set(-1.6, 2.4, LZ + 3.6); M.scene.add(luzL); const luzR = new THREE.PointLight("#ffd9a0", 9, 10, 1.4); luzR.position.set(0, 3, 4.5); M.scene.add(luzR);
  passo(t => { luzL.position.z = LZ + 3.6; });
  M.camada((c, t) => { c.strokeStyle = "rgba(190,215,255,.30)"; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 80; i++) { const v = 1500 + rnd(i) * 900, y = (rnd(i + 200) * 2300 + t * v) % 2300 - 200, x = rnd(i + 90) * 1300 - 60 - y * .06; c.moveTo(x, y); c.lineTo(x - 5, y + 60 + rnd(i) * 40); } c.stroke(); });
  const gotas = (t0, x, y, z, n = 130) => { const ps = [], cs = ["#bfe3ff", "#6fb4ea", "#ffffff", "#3f8fd6"]; for (let i = 0; i < n; i++) { const m = add(bola(.02 + rnd(i) * .045, 1), cs[i % 4], x, y, z), a = rnd(i + 5) * 6.28, v = .5 + rnd(i + 60) * 1.7; m.castShadow = false; ps.push([m, Math.cos(a) * v * 1.5, 2.4 + rnd(i + 9) * 3.4, Math.sin(a) * v * .8, rnd(i + 77) * 1.6 - .8]); } passo(t => { const u = t - t0, on = u > 0 && u < 1.4; for (const [m, vx, vy, vz, dx] of ps) { m.visible = on && y + vy * u - 4.5 * u * u > y - .1; if (on) { m.position.set(x + dx + vx * u, y + vy * u - 4.5 * u * u, z + vz * u); m.scale.set(1, 1.35, 1); } } }); };
  const splash = (t, x = LX, z = LZ) => { gotas(t, x, AG, z + .5); M.som(t, "trovao", .7); M.som(t, "estoura", .7); };
  splash(.72); splash(P(3, "repente") + .05); splash(P(7, "vez")); splash(P(16, "velha") - .1, LX + .6, LZ + 1.4); splash(L(17) - .2, LX + .7, LZ + 1.4); splash(P(17, "janela") + .2, LX - .3, LZ + 1.4);

  // atalhos de câmera em relação ao carro no lago
  const rosto = (t, o) => C.plano(t, [-.95, .5, LZ + 4.1], [-.36, -.02, LZ + .4], o), frente = t => C.plano(t, [-4.3, .75, LZ + 1.5], [-.3, -.05, LZ + .3]), aberto = (t, x = -5.5) => C.plano(t, [x, 2.9, LZ + 9.5], [0, .1, LZ - .5]), lado = t => C.plano(t, [.6, 1.3, LZ + 8.2], [-.1, -.35, LZ]);

  // 0 — gancho
  eu.faz(0, "segura", "susto"); k1.faz(0, "parado", "susto"); k2.faz(0, "parado", "susto");
  C.plano(0, [-3.4, 1.9, LZ + 9], [.2, .3, LZ - 1.2]); rosto(P(0, "não")); C.tag(P(0, "não"), L(1), "Não abre a porta", "erro"); C.destaca(0, "porta");
  // 1 — celular 193
  const tela193 = (ok, tm) => (c, w, h, t) => { c.textBaseline = "alphabetic"; c.fillStyle = ok ? "#0f3d24" : "#0e1a33"; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.fillStyle = ok ? "#22b35e" : "#ee3148"; c.beginPath(); c.arc(w / 2, h * .3, 88 + Math.sin(t * 8) * 5, 0, 7); c.fill(); c.font = '84px "Noto Color Emoji"'; c.fillText("🚒", w / 2, h * .3 + 30); c.fillStyle = "#fff"; c.font = "900 96px Montserrat"; c.fillText("193", w / 2, h * .54); c.font = "800 32px Montserrat"; c.fillText("BOMBEIROS", w / 2, h * .6); c.font = "700 28px Montserrat"; c.fillStyle = "rgba(255,255,255,.8)"; c.fillText(tm ? tm(t) : "chamando...", w / 2, h * .66); };
  frente(L(1)); C.celular(L(1), L(2), tela193(false), { toque: P(1, "bombeiros") }); C.tag(L(1) + .1, L(2), "Não liga ainda", "erro");
  // 2 — parece loucura
  aberto(L(2)); rosto(P(2, "duas")); C.tag(P(2, "podem"), L(3), "Os 2 erros mais perigosos", "erro");
  // 3 — agora é você: rua, chuva, derrapa, água
  eu.faz(L(3), "segura", "feliz"); k1.faz(L(3), "parado", "feliz"); k2.faz(L(3), "parado", "feliz");
  C.plano(L(3), [-3.5, 2.2, 13.5], [1.5, .7, 0]); C.tag(L(3), P(3, "pista"), "Agora é você", "info");
  C.plano(P(3, "pista"), [-6.5, 1.3, 5.2], [.6, .7, 1.3]); eu.faz(P(3, "escorrega,"), "segura", "susto"); M.som(P(3, "escorrega,"), "erro", .5);
  k1.faz(P(3, "repente"), "parado", "susto"); k2.faz(P(3, "repente"), "parado", "susto"); lado(P(3, "repente")); rosto(P(3, "batendo"));
  // 4 — boia
  aberto(L(4), 4.5); C.tag(P(4, "não"), P(4, "Ele"), "Não afunda na hora", "certo"); lado(P(4, "Ele")); C.tag(P(4, "Ele"), L(5), "Ele boia", "certo");
  // 5 — um minuto
  rosto(L(5)); eu.faz(L(5), "segura", "triste");
  C.vazio(P(5, "mais"), L(6), (c, t, k) => { const f = seg(t, P(5, "mais"), L(6) - .1); C.dial(540, 620, 280 * (.7 + .3 * k), f); c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = "#ffd21f"; c.font = "900 210px Montserrat"; c.fillText(String(Math.round(f * 60)), 540, 680); c.fillStyle = "#fff"; c.font = "800 50px Montserrat"; c.fillText("segundos", 540, 755); for (let i = 0; i < 3; i++) { c.save(); c.translate([170, 540, 910][i], 1330 + Math.sin(t * 2 + i) * 20); c.rotate(Math.sin(t * 2 + i * 2) * .25); c.font = '130px "Noto Color Emoji"'; c.fillText(["⏱️", "🚗", "🌊"][i], 0, 0); c.restore(); } });
  // 6 — a pressão na porta (setas azuis)
  const setas = grupo(0, 0, 0); for (let i = 0; i < 6; i++) { const s = grupo(-.95 + (i % 3) * .75, -.02 - (i > 2 ? .26 : 0), 0, setas); const mm = new THREE.MeshBasicMaterial({ color: "#59d0ff" }); s.scale.setScalar(.6); const a = add(cil(.045, .045, .5, 8), mm, 0, 0, .35, s), b = add(M.cone(.12, .24, 10), mm, 0, 0, 0, s); a.rotation.x = Math.PI / 2; b.rotation.x = -Math.PI / 2; a.castShadow = b.castShadow = false; }
  passo(t => { setas.visible = t >= P(6, "água") && t < P(6, "força"); setas.position.set(LX, .12, LZ + 1.2 + (1 - ((t * 1.6) % 1)) * .8); });
  rosto(L(6)); eu.faz(L(6), "segura", "neutro"); C.plano(P(6, "água"), [-3.6, 1.6, LZ + 6.4], [-.35, -.3, LZ + .8]); C.tag(P(6, "empurra"), L(7), "A água segura a porta", "erro"); eu.faz(P(6, "força"), "segura", "bravo"); rosto(P(6, "força"));  setas.traverse(o => o.renderOrder = 2);
  // 7 — se abrir, afunda
  lado(L(7)); C.tag(P(7, "pior."), P(7, "vez"), "Se abrir, é pior", "erro"); eu.faz(P(7, "água"), "segura", "susto"); aberto(P(7, "vez")); C.tag(P(7, "direto"), L(8), "Afunda de uma vez", "erro");
  // 8 — capitão de submarino
  C.plano(L(8), [-1.05, 1.7, 5.5], [-.4, 1.33, 1.6]); eu.faz(L(8), "segura", "neutro");
  M.camada((c, t) => { if (t < L(8) || t > L(9)) return; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(30,130,190,.38)"); g.addColorStop(1, "rgba(4,30,80,.72)"); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { const y = H - ((t * (160 + rnd(i) * 200) + rnd(i + 9) * H) % H), x = rnd(i + 40) * W + Math.sin(t * 3 + i) * 14; c.strokeStyle = "rgba(220,245,255,.7)"; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 8 + rnd(i + 3) * 20, 0, 7); c.stroke(); } c.font = '120px "Noto Color Emoji"'; c.textAlign = "center"; c.fillText("🐟", W + 100 - (t - L(8)) * 420, 1480); c.fillText("🐠", W + 420 - (t - L(8)) * 480, 1660); });
  C.tag(P(8, "capitão"), L(9), "Capitão de submarino", "fato");
  // 9 — ligação gasta o minuto
  rosto(L(9)); eu.faz(L(9), "pensa", "triste"); C.celular(P(9, "emergência"), P(9, "minuto"), tela193(false, t => "0:" + String(Math.round(lerp(8, 47, seg(t, P(9, "emergência"), P(9, "minuto"))))).padStart(2, "0"))); C.tag(P(9, "gasta"), L(10), "Gasta o seu minuto", "erro"); aberto(P(9, "minuto"));
  // 10–11 — reconstituição
  const carrinho = (c, x, y, e, r, cor) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(e, e); c.fillStyle = cor; M.rr(c, -230, -60, 460, 110, 34); c.fill(); c.strokeStyle = cor; c.lineWidth = 20; c.beginPath(); c.moveTo(-150, -55); c.lineTo(-90, -170); c.lineTo(100, -170); c.lineTo(170, -55); c.moveTo(10, -170); c.lineTo(10, -55); c.stroke(); c.beginPath(); c.arc(-60, -108, 27, 0, 7); c.arc(70, -108, 27, 0, 7); c.fill(); c.fillStyle = "#1f4a40"; c.beginPath(); c.arc(-130, 50, 44, 0, 7); c.arc(130, 50, 44, 0, 7); c.fill(); c.fillStyle = cor; c.beginPath(); c.arc(-130, 50, 32, 0, 7); c.arc(130, 50, 32, 0, 7); c.fill(); c.restore(); };
  const onda = (c, y, t) => { c.fillStyle = "rgba(120,215,200,.5)"; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y); for (let x = 0; x <= W; x += 30) c.lineTo(x, y + Math.sin(x * .015 + t * 3) * 16); c.lineTo(W, H); c.fill(); };
  C.tv(L(10), L(12), (c, t) => { c.textAlign = "center"; c.textBaseline = "alphabetic";
    if (t < L(11)) { const k = seg(t, P(10, "afundando") - .3, L(11)); c.fillStyle = "#e9ecef"; c.fillRect(0, 1300, 330, 26); C.palito(210, 1130, .62, t * 3); carrinho(c, 650, 1270 + k * 210 + Math.sin(t * 3) * 10, 1.1, -.08 - k * .18, "#e9ecef"); onda(c, 1330, t); if (t > P(10, "Gordon") - .1) { c.fillStyle = "#ffd21f"; c.font = "900 64px Montserrat"; c.fillText("GORDON", 540, 500); c.fillText("GIESBRECHT", 540, 575); c.fillStyle = "#e9ecef"; c.font = "800 42px Montserrat"; c.fillText("Universidade de Manitoba", 540, 660); } }
    else { const k = eo(seg(t, L(11), P(11, "testes.") - .1)); for (let i = 0; i < 12; i++) if (k * 12 > i) carrinho(c, 260 + (i % 4) * 187, 1190 + Math.floor(i / 4) * 150, .34, Math.sin(t * 3 + i) * .1, "#e9ecef"); onda(c, 1120, t); c.fillStyle = "#ffd21f"; c.font = "900 260px Montserrat"; c.fillText("+" + Math.round(k * 80), 540, 690); c.fillStyle = "#e9ecef"; c.font = "800 54px Montserrat"; c.fillText("testes com gente dentro", 540, 790, 760); } });
  // 12 — as quatro palavras
  C.vazio(L(12), L(13), (c, t, k) => { const it = [["CINTO", "cinto,"], ["JANELA", "janela,"], ["CRIANÇAS", "crianças,"], ["FORA", "fora."]]; c.textBaseline = "middle"; if (t < P(12, "cinto,") - .05) { c.textAlign = "center"; c.font = `900 ${330 * k}px Montserrat`; c.fillStyle = "#ffd21f"; c.fillText("4", 540, 600); c.font = "800 70px Montserrat"; c.fillStyle = "#fff"; c.fillText("palavras", 540, 800); return; }
    it.forEach(([s, p], i) => { const a = back(seg(t, P(12, p) - .05, P(12, p) + .2)); if (a <= 0) return; c.save(); c.translate(540, 390 + i * 135); c.scale(a, a); c.fillStyle = "rgba(20,70,40,.9)"; M.rr(c, -330, -56, 660, 112, 24); c.fill(); c.lineWidth = 5; c.strokeStyle = "#3ddc6f"; c.stroke(); c.fillStyle = "#ffd21f"; c.beginPath(); c.arc(-268, 0, 36, 0, 7); c.fill(); c.fillStyle = "#111"; c.textAlign = "center"; c.font = "900 46px Montserrat"; c.fillText(i + 1, -268, 3); c.fillStyle = "#fff"; c.font = "900 66px Montserrat"; c.fillText(s, 30, 4); c.restore(); }); });
  ["cinto,", "janela,", "crianças,", "fora."].forEach(p => M.som(P(12, p), "etiqueta", .8));
  // 13 — cinto
  eu.faz(L(13), "segura", "neutro").gira(L(13), -.35); C.plano(L(13), [-1.0, .62, LZ + 3.5], [-.36, -.1, LZ + .4]); C.tag(P(13, "solta"), L(14), "1. Solta o cinto", "certo"); M.som(P(13, "cinto."), "tum", .8); eu.gira(L(14), -.75);
  // 14 — janela
  rosto(L(14)); C.tag(P(14, "abre"), L(15), "2. Abre a janela", "certo"); M.som(P(14, "abre"), "rebobina", .4); eu.faz(P(14, "hora,"), "segura", "feliz"); lado(P(14, "antes"));
  // 15 — depois trava
  eu.faz(L(15), "segura", "susto"); C.plano(L(15), [-2.4, 1.0, LZ + 4.8], [-.35, -.3, LZ + .5]); C.tag(P(15, "pressão"), L(16), "Depois, o vidro trava", "erro"); rosto(P(15, "não"));
  // 16 — crianças
  k1.faz(L(16), "parado", "neutro"); k2.faz(L(16), "parado", "neutro"); C.plano(L(16), [1.5, .95, LZ + 5.0], [.5, -.1, LZ + .4]); C.tag(P(16, "crianças"), L(17), "3. Crianças primeiro", "certo"); C.plano(P(16, "frente,"), [-1.8, 1.5, LZ + 6.6], [.4, .0, LZ + 1]); C.tag(P(16, "velha"), L(17), "Da mais velha pra mais nova", "info", { y: H * .2 + 84, sub: true });
  // 17 — você sai
  eu.faz(L(17), "parado", "neutro"); C.plano(L(17), [-2.6, 1.2, LZ + 5.8], [-.3, -.25, LZ + .9]); C.tag(P(17, "você,"), L(18), "4. Sai você", "certo");
  // 18 — só lá fora: 193
  euF.faz(0, "parado", "feliz").faz(L(18), "comemora", "feliz").faz(P(18, "segurança,"), "pensa", "feliz"); k1F.faz(0, "comemora", "feliz"); k2F.faz(0, "comemora", "rindo");
  C.plano(L(18), [-.6, 1.5, 8.6], [-.1, 1.0, 2.2]); C.celular(P(18, "você"), L(19), tela193(true), { toque: P(18, "nove") }); C.tag(P(18, "você"), L(19), "Agora sim: 193", "certo");
  // 19 — quebra-vidro
  eu.faz(L(19), "segura", "bravo"); k1.faz(L(19), "parado", "susto"); rosto(L(19)); C.tag(P(19, "vidro"), P(19, "quebra-vidro"), "O vidro não desce", "erro"); C.plano(P(19, "quebra-vidro") - .2, [-1.35, .6, LZ + 3.6], [-.48, -.02, LZ + .6]); C.tag(P(19, "janela"), P(19, "nunca"), "Janela do lado", "certo"); frente(P(19, "nunca")); C.tag(P(19, "nunca"), L(20), "Nunca o para-brisa", "erro"); eu.faz(P(19, "nunca"), "segura", "neutro");
  // 20 — perto do banco, não no porta-malas (carro na rua)
  C.plano(L(20), [.15, 1.55, 5.0], [.85, 1.2, 1.4]); C.tag(P(20, "perto"), P(20, "porta-malas") - .75, "Perto do banco", "certo"); C.plano(P(20, "porta-malas") - .75, [6.6, 2.7, 4.6], [2.5, 1.0, 1.1]); C.tag(P(20, "porta-malas") - .75, L(21), "No porta-malas", "erro");
  // 21 — o amigo
  amigo.faz(0, "ombros", "rindo").gira(L(21), .25); C.plano(L(21), [4.6, 1.75, 7.2], [3.3, 1.0, 1.6]); C.anel(P(21, "amigo"), P(21, "tudo"), amigo, 190); C.plano(P(21, "tudo"), [6.8, 2.2, 5.4], [2.9, .8, 1.4]); C.tag(P(21, "menos"), L(22), "Menos o juízo", "erro"); C.plano(P(21, "menos"), [3.9, 1.75, 5.4], [3.5, 1.32, 2.0]); amigo.faz(P(21, "menos"), "ombros", "neutro");
  // 22 — manual
  C.plano(L(22), [-3.2, 1.9, 8.6], [1.1, .8, 1.1]);
  C.celular(P(22, "manual"), P(22, "porque") + 1.5, (c, w, h, t) => { c.textBaseline = "alphabetic"; c.fillStyle = "#f4f1e8"; c.fillRect(0, 0, w, h); c.fillStyle = "#14213d"; c.fillRect(0, 0, w, 170); c.textAlign = "center"; c.fillStyle = "#fff"; c.font = "900 38px Montserrat"; c.fillText("MANUAL DO CARRO", w / 2, 125, w - 40); c.fillStyle = "#14213d"; c.font = "800 34px Montserrat"; c.fillText("Tipo de vidro", w / 2, 235); [["TEMPERADO", "quebra ✓", "#1f9d55", P(22, "temperado,")], ["LAMINADO", "quase não quebra ✗", "#d62839", P(22, "laminado")]].forEach(([a, b, cor, tt], i) => { const y = 280 + i * 190, on = t > tt; c.fillStyle = on ? cor : "#dcd7c8"; M.rr(c, 28, y, w - 56, 160, 24); c.fill(); c.fillStyle = on ? "#fff" : "#6b6757"; c.font = "900 42px Montserrat"; c.fillText(a, w / 2, y + 68); c.font = "800 30px Montserrat"; c.fillText(on ? b : "?", w / 2, y + 118); }); });
  C.tag(P(22, "manual"), P(22, "porque"), "Confere o manual", "certo"); C.tag(P(22, "laminado"), L(23), "Laminado quase não quebra", "erro"); C.plano(P(22, "porque") + 1.5, [-3.4, 1.35, 5.6], [.5, 1.2, 1.2]);
  // 23 — rua alagada
  eu.faz(L(23), "segura", "neutro"); k1.faz(L(23), "parado", "feliz"); k2.faz(L(23), "parado", "feliz"); C.plano(L(23), [-8.6, 2.5, 8.2], [-1.2, .5, .8]); C.tag(P(23, "Nem"), P(23, "Dá"), "Rua alagada: nem entra", "erro"); C.plano(P(23, "Dá"), [-3.5, 2.6, 10], [1.2, .6, 1]); C.tag(P(23, "Dá"), L(24), "Dá meia-volta", "certo");
  // 24 — resumo
  eu.faz(L(24), "segura", "neutro"); lado(L(24)); C.tag(P(24, "não"), P(24, "é", 1), "A porta", "erro"); rosto(P(24, "é", 1)); eu.faz(P(24, "é", 1), "segura", "feliz"); C.tag(P(24, "é", 1), L(25), "A janela", "certo"); C.destaca(24, "janela.");
  // 25 — laço
  euF.faz(L(25), "acena", "feliz"); C.plano(L(25), [-.7, 1.6, 8.8], [-.1, 1.12, 2.2]); C.tag(L(25) + .1, M.dur, "Manda pra quem anda com você", "certo"); C.plano(P(25, "porque"), [-.3, 1.7, 7.0], [-.1, 1.4, 2.2]);
}
