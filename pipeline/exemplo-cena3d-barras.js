/* ===== CENA (escreva aqui) ===== */
scene.background = new THREE.Color("#0B1F1A"); scene.fog = new THREE.Fog("#0B1F1A", 14, 40);
const sun = new THREE.DirectionalLight("#fff", 2.4); sun.position.set(4, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); scene.add(sun, new THREE.HemisphereLight("#bfffe6", "#06140f", .7));
add(new THREE.PlaneGeometry(80, 80), mat("#0f2a23", { roughness: .9 })).rotation.x = -Math.PI / 2;
const GREEN = mat("#2BD98A", { metalness: .2, roughness: .35 }), GOLD = mat("#F5C451", { metalness: .7, roughness: .25 }), BASE = mat("#123a30");
const ped = add(rbox(5.2, .3, 2.4, .1), BASE, 0, .15, 0);
const unit = rbox(1.1, 1, 1.1, .12), K = .042; // altura por real
const verba = add(unit, GREEN, -1.6, 0, 0), fat = add(unit, GOLD, 1.6, 0, 0);
const sales = [0, 1, 2].map(i => add(unit, GOLD, 1.6, 0, 0));
const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(128, 128, (c, w, h) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(245,196,81,.9)"); g.addColorStop(1, "rgba(245,196,81,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); }), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); glow.scale.set(5, 5, 1); scene.add(glow);
const D = 14.71, at = s => s; // tempos relativos à fala (s)
const setBar = (o, v, x) => { const h = Math.max(.001, v * K); o.scale.set(1, h, 1); o.position.set(x, .3 + h / 2, 0); };
function renderAt(t) {
  // verba: 35 → 45 (8.9 s) → 60 (11.7 s)
  const v = 35 * eback(seg(t, 1.6, 2.6)) + 10 * eout(seg(t, 8.9, 10)) + 15 * eout(seg(t, 11.7, 12.8));
  setBar(verba, v, -1.6);
  // vendas de 45 caem e empilham (4.7 s e 6 s), 3ª venda em 11.7 s
  const drops = [4.7, 6, 11.7];
  let stack = 0; sales.forEach((s, i) => { const k = eout(seg(t, drops[i], drops[i] + .7)); const h = 45 * K; s.scale.set(1, h, 1); s.position.set(1.6, .3 + stack + h / 2 + (1 - k) * 9, 0); s.visible = t > drops[i]; if (t > drops[i]) stack += h * Math.min(1, k * 1.0001); });
  fat.visible = false;
  glow.position.set(1.6, .3 + stack + .4, .8); glow.material.opacity = .6 * seg(t, 4.7, 5.4) * (1 - seg(t, D - .5, D));
  const cz = V(9, 15.5), cy = V(3.5, 5.2);
  camera.fov = V(35, 42); camera.updateProjectionMatrix();
  const ang = lerp(-.35, .35, eio(seg(t, 0, D)));
  camera.position.set(Math.sin(ang) * cz, cy + lerp(0, 1.5, eio(seg(t, 8, D))), Math.cos(ang) * cz); camera.lookAt(0, 2.6 + lerp(0, 1, eio(seg(t, 8, D))), 0);
}
const brl = n => "R$ " + Math.round(n);
const FALAS = [[0, 1.28, "Vamos a um exemplo."], [1.63, 4.32, "A campanha tem trinta e cinco reais de verba."], [4.67, 8.57, "Ela faz duas vendas de quarenta e cinco reais. Faturou noventa."], [8.92, 11.31, "Você sobe a verba para quarenta e cinco."], [11.66, 14.71, "Se vier a terceira venda, pode subir para sessenta."]];
function overlay(t) {
  const a0 = seg(t, 0, .4) * (1 - seg(t, 1.2, 1.6)); if (a0) txt("EXEMPLO", .5, .3, { a: a0, size: 120, color: "#F5C451" });
  const k = seg(t, 1.6, 2.2); if (k) {
    const v = 35 + 10 * eout(seg(t, 8.9, 10)) + 15 * eout(seg(t, 11.7, 12.8));
    txt("VERBA", .27, .16, { a: k, size: 44, color: "#2BD98A" }); txt(brl(v), .27, .22, { a: k, size: 80 });
  }
  const k2 = seg(t, 4.7, 5.3); if (k2) {
    const f = 45 * Math.round(seg(t, 4.7, 5.4)) + 45 * Math.round(seg(t, 6, 6.7)), n3 = seg(t, 11.7, 12.2);
    txt("FATUROU", .73, .16, { a: k2 * (1 - n3), size: 44, color: "#F5C451" }); txt(brl(f), .73, .22, { a: k2 * (1 - n3), size: 80 });
    if (n3) { txt("3ª VENDA", .73, .16, { a: n3, size: 44, color: "#F5C451" }); txt("+ R$ 45", .73, .22, { a: n3, size: 80 }); }
  }
  // legendas feitas no Remotion (estilo CapCut)
}
window.renderFrame = x => frame(x, 1); window.DUR3D = D;
