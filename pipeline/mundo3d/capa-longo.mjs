// CAPA de vídeo longo (1280×720): node capa-longo.mjs <pasta> <segundo> "LINHA 1" "LINHA 2" <saida.jpg> [alvoX,alvoY em fração da tela para o círculo vermelho]
import { createRequire } from "module"; import http from "http"; import fs from "fs"; import path from "path"; import { spawn } from "child_process"; import { fileURLToPath } from "url";
const { chromium } = createRequire(import.meta.url)("playwright"); const aqui = path.dirname(fileURLToPath(import.meta.url)), [pasta, saida, a3, a4] = process.argv.slice(2);
const T = { ".js": "text/javascript", ".html": "text/html", ".json": "application/json", ".woff2": "font/woff2" };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); const f = u.startsWith("/nm/") ? path.join(aqui, "node_modules", u.slice(4)) : u.startsWith("/v/") ? path.join(pasta, u.slice(3)) : path.join(aqui, u === "/" ? "index.html" : u); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": T[path.extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(0);
const url = `http://localhost:${srv.address().port}/`; const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const abre = async () => { const p = await b.newPage(); p.on("pageerror", e => console.log("ERRO", e.message)); p.on("console", m => m.type() === "error" && console.log("CON", m.text())); await p.goto(url); await p.waitForFunction(() => window.pronto, null, { timeout: 90000 }); return p; };
const [, , , , l1, l2, arq, circ] = process.argv; const tt = +saida;
const p = await abre();
const jpg = await p.evaluate(([t, l1, l2, circ]) => { M.render(t, true); const c = document.getElementById("out").getContext("2d"), W = c.canvas.width, H = c.canvas.height;
  const g = c.createLinearGradient(0, 0, W * .7, 0); g.addColorStop(0, "rgba(0,0,0,.55)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const linha = (s, y, cor, max) => { let f = max; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W * .6 && f > 60) { f -= 4; c.font = `900 ${f}px Montserrat`; } c.save(); c.translate(70, y); c.rotate(-.03); c.lineJoin = "round"; c.textBaseline = "middle"; c.lineWidth = f * .22; c.strokeStyle = "#101018"; c.strokeText(s, 0, 8); c.strokeText(s, 0, 0); c.fillStyle = cor; c.fillText(s, 0, 0); c.restore(); };
  linha(l1, H * .2, "#ffffff", 150); linha(l2, H * .2 + 175, "#ffd21f", 165);
  if (circ) { const [x, y] = circ.split(",").map(Number); c.save(); c.setLineDash([26, 16]); c.lineWidth = 16; c.strokeStyle = "#ff3b3b"; c.shadowColor = "rgba(0,0,0,.5)"; c.shadowBlur = 16; c.beginPath(); c.arc(x * W, y * H, H * .2, 0, 7); c.stroke(); c.restore(); }
  const o = document.createElement("canvas"); o.width = 1280; o.height = 720; o.getContext("2d").drawImage(c.canvas, 0, 0, 1280, 720); return o.toDataURL("image/jpeg", .9).split(",")[1]; }, [tt, l1, l2, circ || ""]);
fs.writeFileSync(arq, Buffer.from(jpg, "base64")); await b.close(); srv.close();
