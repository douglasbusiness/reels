# Como fazer um Reel (método aprovado pelo Douglas)

Estilo aprovado: Reel "Escala diária" (`videos/2026-11-29-escala-diaria.mp4`). Tudo em português. 9:16, no mínimo 1 minuto.
Sempre: Remotion + skill Studio 3D (`anthropic-skills:studio-3d-rapido`) + skill Fábrica de vídeos (`anthropic-skills:fabrica-de-videos`).

## 0. Preparar (uma vez por sessão)
```bash
bash "<pasta da skill fabrica-de-videos>/setup.sh"          # → ESTUDIO_OK /root/fabrica-studio
mkdir -p ~/tts && cd ~/tts && pip install --break-system-packages -q kokoro-onnx soundfile
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $f ] || curl -sSL -o $f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
cd <repo>/pipeline/remotion && npm i --silent
export CHROME_PATH=$(ls /opt/pw-browsers/chromium-*/chrome-linux*/chrome | head -1)
```

## 1. Roteiro
- Base: aulas da Seleta (skill `anthropic-skills:otimizacao-meta-ads-seleta`), notícias recentes (WebSearch) e referências de vídeos do YouTube só como tema/formato (roteiro sempre original). Nunca inventar números.
- 170 a 200 palavras, uma frase por linha em `fala.txt`, números por extenso. Gancho forte na 1ª linha.
- Última linha SEMPRE: `Segue o perfil para não perder nenhuma dica e salva esse vídeo.`

## 2. Voz (grátis)
`python3 -I pipeline/narrar.py fala.txt narracao.mp3 homem` (voz 1; `mulher` = voz 6). Gera também `narracao.mp3.tempos.json`.

## 3. Bonecos 2D (Fábrica)
- Pasta `/root/fabrica-studio/videos/<slug>/` com `narracao.mp3` e `roteiro.txt` (formato no MODELOS.md da skill). Cabeçalho com `formato: 9:16`, `legendas: nao` (a legenda é do Remotion), `estilo:` variando entre emerald/ember/arctic/sakura/retro.
- `cd /root/fabrica-studio && python3 fabrica/fazer_video.py videos/<slug> --sem-whisper` (~4 min por minuto de vídeo).

## 4. Cenas 3D (Studio 3D)
- 1 ou 2 trechos de 8–15 s por vídeo. Copiar o MOTOR da skill studio-3d-rapido, CFG 1080×1920, MUSIC/SFX false, DUR = duração do trecho, e no bloco CENA:
  - `boneco3d.js` (boneco 3D no computador analisando métricas) e/ou cenas como `exemplo-cena3d-barras.js`.
  - Terminar a CENA com `window.renderFrame = x => frame(x, 1); window.DUR3D = <dur>;` e sem legenda própria.
- Para renderizar sem internet: importmap apontando para `/three/...` (link simbólico para `/root/fabrica-studio/node_modules/three`), servir a pasta com `python3 -m http.server 8765` e rodar
  `node pipeline/render3d.mjs http://localhost:8765/local.html frames 30` → `ffmpeg -framerate 30 -i frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p cena3d.mp4`.
- Tempos dos trechos: use `narracao.mp3.tempos.json` (início/fim de cada linha).

## 5. Montagem (Remotion) + legendas CapCut
- `public/base.mp4` (Fábrica), `public/cenaN.mp4` (3D), `python3 pipeline/gera_legendas.py fala.txt narracao.mp3.tempos.json pipeline/remotion/public/legendas.json`.
- Props: `{"dur": <duração do base.mp4>, "cenas3d": [{"src":"cena1.mp4","from":<s>,"dur":<s>}], "estilo": "verde|amarelo|caixa|neon", "fimLegenda": <início da última linha>}`. Variar o `estilo` de legenda em cada vídeo.
- `npx remotion render src/index.jsx Reel out/reel.mp4 --props=props.json --concurrency=1 --offthreadvideo-cache-size-in-bytes=300000000 --offthreadvideo-threads=1 --browser-executable=$CHROME_PATH`
- Comprimir: `ffmpeg -i out/reel.mp4 -c:v libx264 -crf 23 -preset veryfast -c:a aac -b:a 160k -movflags +faststart final.mp4`. Conferir 3 quadros antes de publicar.

## 6. Publicar
- Copiar para `videos/AAAA-MM-DD-<slug>.mp4` neste repositório, commit e `git -c push.negotiate=true push`. Esperar ~90 s (GitHub Pages).
- Link público: `https://douglasbusiness.github.io/reels/videos/AAAA-MM-DD-<slug>.mp4`.
- Windsor (conector instagram, conta 17841407281031829), ação `create_video_post` com `video_url`, `share_to_feed: true` e a descrição:
  2–4 linhas sobre o tema + `👉 Segue o perfil para não perder nenhuma dica e salva esse vídeo.` + `📚 Acesse o link da bio para aprender a escalar sem ficar no prejuízo.` + 5 hashtags.
- Registrar o tema em `publicados.md` para não repetir.

## 7. Vídeos prontos com antecedência (regra do usuário)
- Toda noite a tarefa de produção faz os 3 Reels do dia seguinte e salva em `prontos/`:
  `prontos/AAAA-MM-DD-manha-<slug>.mp4`, `...-tarde-<slug>.mp4`, `...-noite-<slug>.mp4`, cada um com o `.txt` da descrição ao lado.
- As tarefas de publicação (8h07 manhã, 15h23 tarde, 19h41 noite) só publicam o arquivo do turno: movem o `.mp4` de `prontos/` para `videos/` (git mv), push, esperam o Pages e publicam com a descrição do `.txt`.
