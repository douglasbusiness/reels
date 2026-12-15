# Estilo "Mundo 3D" (pedido do Douglas em 15/12/2026) — ESTILO PADRÃO DOS REELS

Referência analisada quadro a quadro: um Reel de 86 s de outro criador. Copiamos a TÉCNICA, nunca a marca, o personagem, a camiseta, o roteiro nem o cenário dele (praia + castelo de areia). O nosso personagem é o Douglas de boné azul e camiseta laranja "DOUGLAS / TRÁFEGO PAGO".

## O que faz esse estilo funcionar
1. **Um mundo só.** Não existem cenas separadas: tudo acontece no mesmo cenário 3D e a câmera viaja entre os pontos. Na referência há só 2 cortes secos em 86 s.
2. **Câmera sempre viva.** Nova tomada a cada 1,5–3 s: viagem rápida (~0,5 s) e depois uma deriva lenta. Alterna rosto de perto → objeto → plano aberto.
3. **Metáfora física para cada ideia.** Verba = máquina com moedas; métrica de vaidade = balão que estoura; tristeza = nuvem com chuva. Nunca só texto.
4. **Algo muda na tela a cada ~1 s**: objeto que cai, pose nova, etiqueta, quadro que muda de estado.
5. **Construção em andares.** O ensino vira um objeto montado peça por peça (torre). Cada conceito é uma peça com ícone e cor próprios, e no final o objeto está completo.
6. **Batida fixa por conceito:** explica → a peça cai → "Esse é o X" → selo amarelo inclinado + a peça pisca em amarelo + a palavra da legenda fica amarela → o boneco comemora.
7. **O quadro conta a história** ao fundo: verde (indo bem) → vinho (deu errado) → branco (montando) → verde (lucro).
8. **Camadas de texto, cada uma com uma função:**
   - legenda: UMA palavra por vez, branca com contorno preto, a 69% da altura, exatamente na hora da fala;
   - etiqueta branca com borda colorida e bolinha (2 a 4 palavras, a 29% da altura): o que está acontecendo;
   - selo amarelo inclinado: só o nome do conceito;
   - balão de fala, emoji na cabeça e estouro de quadrinho: reação e humor;
   - rebobinar (véu lilás, riscos, setas): quando a história volta para explicar o motivo.
9. **Roteiro:** 2ª pessoa, causa e efeito ("Você faz X. Então acontece Y"), frases curtas, tom de conversa, um momento engraçado, "Esse é o ..." fechando cada bloco, "Parabéns! Você montou..." no fim. Estrutura: erro comum → por que acontece → fundo do poço → virada → 4 a 6 passos → objeto completo → chamada.
10. **Som:** voz sem pausas (~180 palavras/min), trilha baixinha, efeito em cada entrada (pop, vento, tum, moeda, brilho, vitória). Volume final −14 LUFS.

## Como produzir
```bash
cd pipeline/mundo3d && npm i --silent
pip install --break-system-packages -q kokoro-onnx soundfile sherpa-onnx; mkdir -p ~/tts && cd ~/tts
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $f ] || curl -sSL -o $f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
[ -d parakeet ] || { curl -sSL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8.tar.bz2 | tar xj && mv sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8 parakeet; }   # tempo exato de cada palavra
```
1. Crie `pipeline/mundo3d/<slug>/fala.txt`: uma frase por linha, 170–210 palavras, a última sempre `Segue o perfil para não perder nenhuma dica e salva esse vídeo.` Só números das aulas ou das fontes.
2. `python3 -I voz.py <slug> homem` (ou `mulher`) → `voz.wav` e `tempos.json`. Se o Douglas mandar a própria narração: salve como `<slug>/voz.wav`, transcreva em `fala.txt` e rode `python3 -I voz.py <slug> gravada` (opção ainda não testada com áudio real: confira a sincronia).
3. Escreva `<slug>/filme.js` usando `exemplo-colunas/filme.js` como modelo. **Outro roteiro = outra metáfora, outro cenário, outro objeto de montar.** Cenários: `parque`, `neve`, `deserto`, `cidade`, `noite`.
4. Confira: `node render.mjs <slug> folha /tmp/f.jpg 0.4,2,4,6,...` (um quadro a cada ~2 s) e OLHE a imagem: nada cortado, rosto visível, etiqueta sem tapar o rosto, peça nova acima da legenda. Corrija antes do render completo.
5. `nohup node render.mjs <slug> /tmp/mudo.mp4 30 > /tmp/r.log 2>&1 &` (~9 min por minuto de vídeo: rode em segundo plano e acompanhe o log).
6. `python3 -I sons.py <slug> /tmp/mudo.mp4 final.mp4`
7. Capa: `node render.mjs <slug> capa <nome>.jpg <segundo> "LINHA 1" "LINHA 2"`.

## Comandos do motor (`motor.js`)
- Tempo: `L(i)` começo da frase i, `F(i)` fim, `P(i,"palavra")` hora exata da palavra. Prenda TUDO nisso, nunca em segundos fixos.
- Gente: `M.protagonista({x,z,gira})`, `M.figurante(0..4,{...})`. `.faz(t, pose, cara)`, `.gira(t, ângulo)`, `.vai(t, x, z)`, `.bolsoVazio(t0,t1)`.
  - poses: parado, comemora, triste, cruza, aponta, apontaE, mostra, mostraD, pensa, susto, segura, acena, ombros. Caras: feliz, rindo, neutro, triste, susto, bravo.
- Objetos: `O.quadro`, `O.caixote`, `O.balao`, `O.porquinho`, `O.moeda`, `O.carteira`, `O.nuvem`, `O.cofreMaquina`, `O.cursor`, e `O.livre(g => {...})` para inventar com `M.caixa/bola/cil/cone/capsula/placa`.
- Entradas: `M.pop(obj, t)` ou `{de:"cai"}`, `M.some(obj, t)`, `M.brilha(obj, t)`, `M.move`, `M.poeira`, `M.confete`.
- Câmera: `M.camera(t, [posição], [alvo], {d, corta, zoom, tremor})`.
- Texto: `M.etiqueta`, `M.selo`, `M.estouro`, `M.fala`, `M.emote`, `M.rebobina`, `M.clarao`, `M.destaca(linha, palavras)`, `M.assinatura`.
