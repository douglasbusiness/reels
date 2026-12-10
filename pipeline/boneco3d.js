/* ===== Kit "boneco 3D no computador" (colar no começo do bloco CENA do Studio 3D) =====
   Usa só o KIT do motor (mat, add, rbox, tex, seg, eout, lerp). Cria um boneco estilizado sentado
   numa mesa com monitor; o monitor mostra um gráfico/métricas desenhado em canvas.
   const b = boneco3D({ x: 0, z: 0, cor: "#FF7A1A" });
   no renderAt(t): b.anima(t, { digita: true, olha: 0, grafico: seg(t, 2, 5) });                    */
function boneco3D({ x = 0, z = 0, cor = "#FF7A1A", pele = "#F2D2B6", tela = ["CTR", "CPA", "VENDAS"], titulo = "Gerenciador de Anúncios" } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  const M = { roupa: mat(cor), pele: mat(pele), escuro: mat("#1d2433"), mesa: mat("#5b4636", { roughness: .7 }), cadeira: mat("#2b2f3a") };
  add(rbox(3.2, .12, 1.6, .04), M.mesa, 0, 1.5, 0, g);                                       // tampo
  [[-1.45, -.7], [1.45, -.7], [-1.45, .7], [1.45, .7]].forEach(([a, b]) => add(new THREE.CylinderGeometry(.05, .05, 1.5), M.escuro, a, .75, b, g));
  add(rbox(1.1, .1, 1, .04), M.cadeira, 0, .95, 1.5, g); add(rbox(1.1, 1.2, .1, .04), M.cadeira, 0, 1.6, 2, g); // cadeira
  const mon = add(rbox(2, 1.2, .08, .04), M.escuro, 0, 2.35, -.45, g); add(new THREE.CylinderGeometry(.06, .06, .5), M.escuro, 0, 1.8, -.45, g);
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 300; const cxx = cv.getContext("2d");
  const tt = new THREE.CanvasTexture(cv); tt.colorSpace = THREE.SRGBColorSpace;
  const scr = add(new THREE.PlaneGeometry(1.86, 1.06), new THREE.MeshBasicMaterial({ map: tt }), 0, 2.35, -.4, g);
  add(rbox(1.2, .05, .4, .02), M.escuro, 0, 1.58, .2, g);                                     // teclado
  // corpo
  const tronco = add(rbox(.9, 1.1, .5, .2), M.roupa, 0, 1.75, 1.4, g);
  const cabeca = add(new THREE.SphereGeometry(.36, 32, 24), M.pele, 0, 2.62, 1.35, g);
  const olho = new THREE.SphereGeometry(.05, 12, 8); const o1 = add(olho, M.escuro, -.13, 2.66, 1.02, g), o2 = add(olho, M.escuro, .13, 2.66, 1.02, g);
  const braco = () => { const p = new THREE.Group(); g.add(p); add(new THREE.CapsuleGeometry(.11, .55), M.roupa, 0, -.3, 0, p); add(new THREE.SphereGeometry(.12), M.pele, 0, -.65, 0, p); return p; };
  const bE = braco(), bD = braco(); bE.position.set(-.55, 2.1, 1.35); bD.position.set(.55, 2.1, 1.35);
  [-.25, .25].forEach(a => add(new THREE.CapsuleGeometry(.13, .7), M.escuro, a, 1.05, 1.05, g).rotation.x = Math.PI / 2);
  function desenha(k) {
    cxx.fillStyle = "#0e1726"; cxx.fillRect(0, 0, 512, 300);
    cxx.fillStyle = "#7fe0b0"; cxx.font = "bold 26px Arial"; cxx.fillText(titulo, 20, 38);
    tela.forEach((n, i) => { cxx.fillStyle = "#1e2b42"; cxx.fillRect(20 + i * 162, 60, 150, 60); cxx.fillStyle = "#cfd8ff"; cxx.font = "bold 22px Arial"; cxx.fillText(n, 32 + i * 162, 98); });
    cxx.strokeStyle = "#2BD98A"; cxx.lineWidth = 6; cxx.beginPath();
    for (let i = 0; i <= 20 * k; i++) { const px = 30 + i * 22, py = 270 - (i * 6 + Math.sin(i * .9) * 14); i ? cxx.lineTo(px, py) : cxx.moveTo(px, py); } cxx.stroke();
    tt.needsUpdate = true;
  }
  desenha(0);
  return { grupo: g, cabeca, tela: scr, anima(t, { digita = true, olha = 0, grafico = 1 } = {}) {
    const d = digita ? Math.sin(t * 18) * .12 : 0;
    bE.rotation.x = -1.1 + d; bD.rotation.x = -1.1 - d; bE.position.z = bD.position.z = 1.25;
    cabeca.rotation.y = olha; o1.position.x = -.13 + olha * .3; o2.position.x = .13 + olha * .3;
    tronco.position.y = 1.75 + Math.sin(t * 2) * .015; desenha(grafico);
  } };
}
