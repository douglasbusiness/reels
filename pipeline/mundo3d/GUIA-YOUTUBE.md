# Estilo "Curioso" — Shorts do canal Emily Castro (YouTube)

Pedido do Douglas (20/12/2026): replicar a edição e as animações do vídeo de referência
"O que fazer se alguém te seguir à noite" (canal O cria curioso, 2min03s, 720×1280, 30 fps), analisado quadro a quadro.
Copiamos a TÉCNICA. Nunca o personagem, a marca, o roteiro nem as cenas dele.
Ferramentas: `motor.js` (Mundo 3D) + `curioso.js` (camadas deste estilo). Modelo pronto: `yt-modelo-curioso/filme.js`.
NÃO usar o estilo dos Reels (selo amarelo, etiqueta branca, legenda de 1 palavra, estouro de quadrinho, assinatura) nos Shorts.

## O que a referência faz (medido)
| Item | Medida na referência | Como fazemos |
|---|---|---|
| Duração | 123 s (~380 palavras) | 75 a 120 s (240 a 370 palavras). Shorts aceitam até 3 min |
| Ritmo da fala | ~185 palavras/min, sem pausas, voz grave de conversa | `voz.py ... mulher` (canal Emily); velocidade padrão |
| Cortes | 52 cortes, **um a cada 2,3 s**, quase todos SECOS (sem viagem de câmera) | `C.plano(t, pos, alvo)` = corte seco + empurrão lento (zoom 6%) até o próximo corte |
| Cenário | rua de bairro à noite: céu azul-escuro, postes com luz quente, muros e portões, janelas acesas, calçada, faixa de pedestre | `cenario = "ruanoite"`, `suave = true`, `C.rua({ faixa })` |
| Personagens | 3D liso (sem facetas), olhos grandes, mochila; protagonista é "você"; figurantes (o perseguidor de capuz, o amigo do fone) | `M.boneco(...)` com `suave = true`; protagonista de roupa marcante fixa no vídeo inteiro |
| Planos | atrás das costas andando, close no rosto/olhos, pé e passos, mão na fechadura, plano aberto da rua de cima, por cima do ombro | variar sempre: costas → rosto → detalhe → aberto. Nunca 2 planos iguais seguidos |
| Profundidade | fundo ou frente desfocados (foco seletivo) em quase todo plano de rosto e de detalhe | `C.foco(t0, t1, px)` nos closes; `C.celular` já desfoca sozinho |
| Legenda | blocos de 2–4 palavras, no MEIO da tela (50% da altura), fonte média (~62 px em 1080), palavra falada em branco e as anteriores em cinza-claro, sombra leve, sem caixa | automática ao chamar `curioso(M)`. `C.destaca(linha, "palavra")` deixa uma palavra amarela (usar pouco) |
| Tag de topo | pílula escura com borda e texto da mesma cor, CAIXA ALTA, a 20% da altura. Vermelha com ✗ = o erro ("NÃO CORRE PRA CASA ✗"); verde com ✓ = o certo ("LIGA 190 ✓"); amarela = dado/número ("1 CELULAR A CADA 38 s"); branca = rótulo ("RECONSTITUIÇÃO"). Entra crescendo com mola, fica por 2–3 cortes, às vezes com uma 2ª tag menor embaixo | `C.tag(t0, t1, "texto", "erro"/"certo"/"fato"/"info")` e `{ y: H*.2 + 80, sub: true }` para a 2ª linha |
| Quebra para o preto | número chocante em fundo preto com objetos 3D girando e um anel de traços que vai enchendo (contador) | `C.vazio(t0, t1, desenha)` + `C.dial(x, y, r, fração)` |
| Reconstituição | fato histórico contado numa TV antiga e numa tela verde com linhas de varredura, boneco palito andando, aro vermelho na borda e o rótulo "RECONSTITUIÇÃO" | `C.tv(t0, t1, desenha)` + `C.palito(x, y, escala, fase)` |
| Celular em primeiro plano | mão segurando o celular com app falso (música, ligação 190, mapa, anotações), dedo tocando | `C.celular(t0, t1, tela, { toque })` |
| Destaques no personagem | anel dourado em volta da cabeça; notas musicais voando | `C.anel(t0, t1, boneco)`, `C.voam(t0, t1, boneco, "🎵")` |
| Lugares com placa | fachadas com letreiro (PADARIA, MERCADINHO, DELEGACIA) | `M.placa` / `O.livre` com texto grande na fachada |
| Som | voz na frente, ambiente noturno baixo, "pop" em cada tag, whoosh nas quebras | `sons.py` (já coloca efeitos nas tags e quebras) |

## Roteiro (o que prende na referência)
1. **Gancho contra a intuição em 1 frase** ("Se alguém começar a te seguir à noite, não corre pra casa.") e em seguida o porquê.
2. **Segunda pessoa e cena vivida**: "Agora é você. Rua vazia, e os passos lá atrás não mudam de ritmo."
3. **Uma piada seca no meio** ("Parabéns, agora ele sabe até a cor do seu portão.") e **um gancho de compartilhar** ("isso vai pra aquele amigo que volta da festa com o fone no último volume").
4. **Um número real** num corte para o preto, e **um fato histórico** na "reconstituição", sempre com fonte (2 fontes conferidas).
5. Passos curtos, cada um com tag ✗ (o erro comum) ou ✓ (o certo).
6. **Final em laço**, voltando ao gancho ("o que te protege não é a sua porta, é a luz e as testemunhas"), e **pedido de compartilhar** em vez de "se inscreve": "Manda isso pro amigo que…". Pode fechar com "Segue a Emily pra mais." só se couber natural.
7. Temas que combinam: "o que fazer se…", "por que…", "você sabia que…", histórias reais e do passado, a história por trás de um meme (sem usar a imagem original do meme).

## Como montar
1. `mkdir pipeline/mundo3d/yt-<slug>`, escreva `fala.txt` (uma frase por linha) e rode `python3 -I voz.py yt-<slug> mulher`.
2. Copie `yt-modelo-curioso/filme.js` e troque as cenas. Regras: `export const cenario = "ruanoite"` (ou outro cenário que combine com a história, sempre com `suave = true`), `export const marca = "Emily Castro"`, `const C = curioso(M)` na 1ª linha de `montar`.
   A rua fica no eixo x em z ≈ −1,6 (muros atrás, em z < −2,4): ponha os bonecos na calçada (z entre −1,2 e 0,5) e a câmera em z > 0. O grupo 3D de um boneco é `boneco.g`.
   Um `C.plano` a cada 1,8–3 s, presos nas palavras (`P(linha, "palavra")`). Uma tag a cada 1 ou 2 frases. Pelo menos 1 `C.vazio`, 1 `C.celular` e, se houver fato histórico, 1 `C.tv` por vídeo.
3. Confira com `node render.mjs yt-<slug> folha /tmp/f.jpg <um tempo a cada ~2 s>`. OLHE: rosto visível, câmera fora das paredes, tag sem tapar o rosto, legenda legível no meio, nada em inglês.
4. Renderize (`nohup node render.mjs yt-<slug> /tmp/mudo.mp4 30 &`, ~8 min por minuto) e mixe (`python3 -I sons.py yt-<slug> /tmp/mudo.mp4 youtube/AAAA-MM-DD-<slug>.mp4`).
