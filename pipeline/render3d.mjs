// uso: node render3d.mjs <url> <pastaFrames> <fps>
import { chromium } from "/root/fabrica-studio/node_modules/playwright/index.mjs";
import fs from "fs";
const [url, dir, fps = 30] = process.argv.slice(2); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage(); p.on("pageerror", e => console.log("ERR", e.message)); p.on("console", m => m.type() === "error" && console.log("CON", m.text()));
await p.goto(url); await p.waitForFunction(() => window.renderFrame, null, { timeout: 60000 });
const D = await p.evaluate(() => window.DUR3D), N = Math.round(D * fps);
for (let i = 0; i < N; i++) { const d = await p.evaluate(x => { window.renderFrame(x); return document.getElementById("out").toDataURL("image/jpeg", .92); }, i / fps); fs.writeFileSync(`${dir}/f${String(i).padStart(5, "0")}.jpg`, Buffer.from(d.split(",")[1], "base64")); if (i % 60 == 0) console.log(i, "/", N); }
await b.close();
