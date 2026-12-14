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
`python3 -I pipeline/narrar.py fala.txt narracao.mp3 homem` (voz 1; `mulher` = voz 6). Gera também `narracao.mp3.tempos.json`. Rode uma narração por vez (o script usa um arquivo temporário fixo).

## 3. Bonecos 2D (Fábrica)
- Pasta `/root/fabrica-studio/videos/<slug>/` com `narracao.mp3` e `roteiro.txt` (formato no MODELOS.md da skill). Cabeçalho com `formato: 9:16`, `legendas: nao` (a legenda é do Remotion), `estilo:` variando entre emerald/ember/arctic/sakura/retro.
- `cd /root/fabrica-studio && python3 fabrica/fazer_video.py videos/<slug> --sem-whisper` (~4 min por minuto de vídeo).

## 4. Cenas 3D (Studio 3D)
- 1 ou 2 trechos de 8–15 s por vídeo. Copiar o MOTOR da skill studio-3d-rapido, CFG 1080×1920, MUSIC/SFX false, DUR = duração do trecho, e no bloco CENA:
  - `boneco3d.js` (boneco 3D no computador analisando métricas; `titulo:` muda o texto do topo da tela) e/ou cenas como `exemplo-cena3d-barras.js`.
  - Terminar a CENA com `window.renderFrame = x => frame(x, 1); window.DUR3D = <dur>;` e sem legenda própria.
- Para renderizar sem internet: importmap apontando para `/three/...` (link simbólico para `/root/fabrica-studio/node_modules/three`), servir a pasta com `python3 -m http.server 8765` e rodar
  `node pipeline/render3d.mjs http://localhost:8765/local.html frames 30` → `ffmpeg -framerate 30 -i frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p cena3d.mp4`.
- Tempos dos trechos: use `narracao.mp3.tempos.json` (início/fim de cada linha).

## 5. Montagem (Remotion) + legendas CapCut
- `public/base.mp4` (Fábrica), `public/cenaN.mp4` (3D), `python3 pipeline/gera_legendas.py fala.txt narracao.mp3.tempos.json pipeline/remotion/public/legendas.json`.
- Props: `{"dur": <duração do base.mp4>, "cenas3d": [{"src":"cena1.mp4","from":<s>,"dur":<s>}], "estilo": "verde|amarelo|caixa|neon|rosa|fogo", "fimLegenda": <início da última linha>, "gancho": {"l1":"<LINHA 1>","l2":"<LINHA 2>","cor":"#hex","ate":<fim da 1ª fala>}}`. Variar o `estilo` de legenda em cada vídeo. Opcional: `"topoFaixas": [{"de":<s>,"ate":<s>,"topo":"46%"}]` sobe a legenda só nas cenas `erro` da Fábrica (o texto delas fica embaixo, perto de 72%). Opcional: `"topoLegenda": "71%"` desce a legenda para não bater nos textos das cenas da Fábrica (que ficam por volta de 63% da altura). O `gancho` escreve a promessa grande na tela desde o 1º quadro (a cena `titulo` da Fábrica começa escura).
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

## 8. Capa e retenção (com base nos dados do perfil)
- Dados de 29/11: pulo nos primeiros 3 s de 38–62% e tempo médio assistido de só 6–8 s. Por isso:
  - A PRIMEIRA cena (0–3 s) tem que ter a promessa escrita grande na tela desde o 1º quadro (modelo `frase` ou `titulo`, ou cena 3D com o texto do gancho) — nunca tela escura ou rosto sem texto.
  - Gancho falado em até 8 palavras; nada de introdução.
- Capa: `python3 pipeline/capa.py <cena3d.mp4> <segundo (0 = sem os textos da cena)> "<LINHA 1>" "<LINHA 2>" prontos/<mesmo nome>.jpg "<cor>"` (texto curto, cor do estilo do vídeo). Salvar a .jpg ao lado do .mp4 em prontos/.
- Na publicação: mover também a .jpg para videos/ e passar `cover_url` = `https://douglasbusiness.github.io/reels/videos/<nome>.jpg` no create_video_post.

## 9. Carrosséis (2–3 por semana)
- Tema: checklist, passo a passo ou resumo de um tema da Seleta/funil/escala (salvável). 6 a 8 slides: 1º = capa (destaque curto + promessa), meio = 1 ideia por slide (destaque + título + texto curto), último = "Segue o perfil e salva esse post" + "Acesse o link da bio para aprender a escalar sem ficar no prejuízo."
- `python3 pipeline/carrossel.py slides.json carrosseis/AAAA-MM-DD-<slug> <verde|azul|amarelo|roxo>` (varie o tema de cor). Conferir as imagens.
- Commit + push, esperar o Pages e publicar com Windsor `create_carousel_post` usando `image_urls` = links `https://douglasbusiness.github.io/reels/carrosseis/.../01.jpg` etc. e a descrição. Registrar em publicados.md.

## 10. Aprendizados (relatório semanal)
- `aprendizados.md` guarda o que funcionou (temas, ganchos, horários). A produção LÊ esse arquivo antes de escolher os temas.
- Reel de teste: o turno da tarde publica como Trial Reel (`trial_params: {"graduation_strategy": "SS_PERFORMANCE"}`), mostrado primeiro só para não seguidores.

## 11. Estilo Zelva (animação cel 3D) — pedido do Douglas em 14/12/2026
O Douglas pediu que os Reels passem a ser ANIMADOS no estilo da skill **animacao-cel-3d** ("estilo Zelva", repositório 99phx/estilo-zelva):
personagens 3D com cara de desenho (pele chapada, rosto 2D), laboratório azul com luz pêssego da janela, câmera sempre andando,
legenda amarela no terço de baixo. A skill NÃO pode ser copiada para este repositório (é público e a licença não permite redistribuir):
ela precisa estar instalada como skill da conta (ou enviada de novo pelo Douglas). Aqui ficam só os nossos scripts (`pipeline/zelva/`).

Preparar (uma vez por sessão):
```bash
pip install --break-system-packages -q bpy numpy pillow opencv-python-headless scipy kokoro-onnx soundfile   # bpy = Blender 5.3 como módulo
cp pipeline/zelva/blender_wrapper.py /usr/local/bin/blender && chmod +x /usr/local/bin/blender
python3 -I <pasta da skill animacao-cel-3d>/scripts/novo_projeto.py /root/zproj --exemplo vidro      # traz os 2 personagens prontos
cp pipeline/zelva/reel_filme.py /root/zproj/blender/
```
Fazer um Reel (narração como nas seções 1–2; 1 tomada por linha da fala):
1. `spec.json`: uma entrada por linha da fala com `plano` (quadro | geral | dois | medio_ed | close_ed | close_he), `quadro` (texto em giz,
   linhas separadas por `|`, curto), poses `ed`/`he` (explica, explica2, aponta, mostra, pensa, cetico, alarme, escuta, surpreso, cintura,
   acena) e rostos `ed_r`/`he_r` (sobrancelha contente|contente_alta|brava|triste|surpresa; boca 0|sorriso|riso|a|o|triste; palpebra aberta|feliz).
   Exemplos: `pipeline/zelva/*_spec.json`. Alterne planos; o 1º plano é `quadro` com a promessa (gancho escrito desde o 1º quadro).
2. `python3 pipeline/zelva/gerar.py narracao.mp3.tempos.json spec.json reel.json <1 se voz de homem (boca do Édouard fala), 0 se mulher>`
3. `cd /root/zproj/blender && blender --factory-startup -b -P reel_filme.py -- reel.json preparar 40` (~50 min para 80 s; rode em segundo plano e acompanhe; NÃO termine a vez enquanto roda, senão o processo morre)
4. Render a 12 q/s (só quadros pares), UM processo só (2 estouram a memória): `... reel_filme.py -- reel.json render 0:<n>:2 40` (~11 s por quadro → ~3 h para 80 s).
   Antes, teste 5–6 quadros de planos diferentes (`render 40,300,650 40`) e olhe.
5. Montagem: `python3 -I pipeline/zelva/reel_montar.py reel.json <pasta dos quadros> legendas.json narracao.mp3 final.mp4 "<GANCHO 1>" "<GANCHO 2>" <fim da 1ª fala em s>`
   (`legendas.json` sai do `pipeline/gera_legendas.py`). Capa com `pipeline/capa.py` usando um quadro do render.
Agenda (pedido de 14/12): 1 Reel por dia, publicado às 8h07, alternando notícia, estratégia da Seleta e explicação didática.
