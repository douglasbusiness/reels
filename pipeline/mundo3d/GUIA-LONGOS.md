# Estilo "Longo" — vídeos horizontais de 10 a 15 min do canal Emily Castro (YouTube)

Pedido do Douglas (22/12/2026): além do Short diário das 8h, **um vídeo longo por dia**, na horizontal (1920×1080),
contando uma história completa: história real, mistério, fato do passado, meme que virou uma grande história.
Storytelling que prende até o fim. Edição parecida com o vídeo de referência que ele mandou:
"O que o Real Madrid esconde embaixo do estádio?" (canal Dino Desmonta, https://youtu.be/JzdLO3QKERQ).
Copiamos a TÉCNICA. Nunca o personagem (o engenheiro de capacete de dinossauro), a marca, o roteiro nem as cenas dele.
Ferramentas: `motor.js` (Mundo 3D, agora com `formato = "horizontal"`) + `longo.js` (camadas deste estilo).
Modelo pronto e completo: `longo-onoda/filme.js` (Hiroo Onoda, 9min30, publicado em 22/12/2026).

## O que a referência faz (capa + quadros de 25/50/75% do vídeo)
| Item | Na referência | Como fazemos |
|---|---|---|
| Formato | 16:9, 3D limpo, colorido, iluminação suave | `export const formato = "horizontal"`, `suave = true` |
| Visual | maquete 3D "desmontada" (corte do estádio, túneis, andares) | cenários montados com as peças do motor; planos de cima e em corte |
| Etiqueta | pílula BRANCA com bolinha colorida e texto preto CAIXA ALTA no topo ("SOL DE MENTIRA", "TODO SANTO DIA") | `E.etq(t0, t1, "texto", "cor")` — uma a cada 1 ou 2 frases |
| Setas/rótulos | nome preso no objeto com linha | `E.rotulo(t0, t1, objeto3D, "nome")` |
| Legenda | não tem legenda queimada | sem legenda (o YouTube gera a automática) |
| Capa | personagem 3D apontando + texto grande branco/amarelo com contorno + círculo vermelho tracejado no detalhe | `node capa-longo.mjs` (ver abaixo) |

## Roteiro (fala.txt) — o que prende num vídeo longo
- **1.600 a 2.400 palavras** (voz `mulher` na velocidade 1.0 ≈ 170 palavras/min → 10 a 14 min). Uma frase por linha. Números por extenso.
- **Abertura (primeiros 40 s):** o fato mais absurdo da história + 2 ou 3 "perguntas abertas" que só se resolvem no fim
  ("e no final dessa história, esse homem veio morar no Brasil"). Ligar ao Brasil sempre que existir ligação real.
- **Capítulos** a cada 1 a 1,5 min (`E.capitulo`), cada um termina com um gancho ("e foi aí que veio a tentativa mais emocionante de todas").
- **Personagens com nome** e um "guarda esse nome" para pagar lá na frente (callback).
- Segunda pessoa em momentos-chave ("imagina abrir um envelope no meio da selva e ver a cara da sua mãe").
- **Uma piada seca** a cada ~3 min, nunca sobre vítimas.
- **O lado difícil** contado com respeito (mortes só em tela de texto, sem cena de violência).
- **Fim:** o que aconteceu depois, as duas leituras da história, a reflexão que volta ao começo, pedido de like/inscrição + pergunta para os comentários.
- Fatos: WebSearch + leitura das páginas (agente web-fetch) em pelo menos 2 fontes. Fato com fonte única: "segundo relatos…". Fontes conflitantes: usar o que concorda ou deixar vago ("em março de 1974"). Nunca inventar.

## Como montar
1. `mkdir pipeline/mundo3d/longo-<slug>`, `fala.txt`, e `python3 -I voz.py longo-<slug> mulher 1.0` (~10 min de processamento; rode com nohup e acompanhe).
2. Copie `longo-onoda/filme.js` e troque o mundo e as cenas. Regras:
   - `export const formato = "horizontal"`, `cenario` que combine (parque, cidade, deserto, neve, noite, ruanoite), `suave = true`, `marca = "Emily Castro"`, `const E = longo(M)`.
   - Monte **um lugar por trecho da história ao longo do eixo x** (a cada ~30 unidades) e corte entre eles; o sol acompanha a câmera (já está no modelo).
   - Elenco com `ator()` e `ap(boneco, de, até, x, z, gira, pose, cara)`: cada boneco só aparece nas janelas dele. Bonecos virados para a câmera (gira entre -0,6 e 0,6) nos planos de rosto.
   - `E.cobre(t0, t1, alvo, ordem)` gera cortes secos a cada ~3 s em volta do alvo, sem repetir o tipo de plano (aberto, médio, close, lado, baixo, alto, costas). Use `E.plano` para planos específicos.
   - Telas e recursos: `E.capitulo`, `E.tela` (número/infográfico no preto), `E.anos(de, até)` (passagem do tempo), `E.mapa` (rota tracejada entre pontos), `E.papel` (bilhete, carta, jornal, foto em primeiro plano com fundo desfocado), `E.anel`, `E.rotulo`, `E.foco`.
   - Nada em inglês na tela.
3. Confira: `node render.mjs longo-<slug> folha /tmp/f.jpg <um tempo a cada ~12 s>` e OLHE: rosto visível, câmera fora das paredes e árvores, etiqueta legível, personagem certo em cada cena. Corrija.
4. Renderize a **24 fps** (`nohup node render.mjs longo-<slug> /tmp/longo-mudo.mp4 24 > /tmp/rl.log 2>&1 &`): ~0,4 s por quadro → ~95 min para 10 min de vídeo.
   Mais rápido (a máquina tem 2 núcleos e o render usa 1): rode em duas metades ao mesmo tempo com `render-parte.mjs` (igual ao render.mjs, com INI/FIM em quadros): `INI=0 FIM=<metade> nohup node render-parte.mjs longo-<slug> /tmp/parte1.mp4 24 &` e `INI=<metade> nohup node render-parte.mjs longo-<slug> /tmp/parte2.mp4 24 &` (metade = duração × 24 / 2); depois junte com `ffmpeg -f concat -safe 0 -i lista.txt -c copy /tmp/longo-mudo.mp4`. Roanoke (14 min): ~2h em vez de ~4h30.
5. Mixe com a trilha de suspense: `python3 -I sons.py longo-<slug> /tmp/longo-mudo.mp4 youtube/longos/AAAA-MM-DD-<slug>.mp4 misterio`. Arquivo < 100 MB (o Windsor só aceita até 100 MB; se passar, reencode com `-crf 26`).
6. Capa 1280×720: `node capa-longo.mjs longo-<slug> <segundo> "LINHA 1" "LINHA 2" youtube/longos/AAAA-MM-DD-<slug>.jpg`.
