---
version: 1
slug: "prototipos-pagina-inicial-index-html"
primary_target: "prototipos/pagina-inicial/index.html"
related_targets: ["prototipos/pagina-inicial/artigo.html"]
---

# Página inicial pública — Música na Liturgia (protótipo)

- **Escopo:** `prototipos/pagina-inicial/index.html` (página inicial) e `artigo.html` (Artigo de exemplo). Só frontend, HTML/CSS estático com o mínimo de JS, para virar template do Django depois.
- **Modo:** Persuade com leitura (o visitante chega pelo WhatsApp e deve começar a ler um Artigo).
- **Público:** comunidade paroquial, celular simples, todas as idades.
- **Restrições:** RF24, RF26.1, RNF03, RNF04, RNF06; só tema claro; cores do logo vermelho, laranja e verde (logo ainda ausente: marcador provisório); conteúdo de exemplo rotulado.

## Direction contract

- **THESIS:** A página veste a cor do tempo litúrgico do dia, como a estola do padre. Recusa o blog de paróquia com foto da igreja e três cartões.
- **OWN-WORLD:** Tecido liso na cor do tempo como fundo inteiro (roxo, branco-marfim, vermelho, verde), uma estola vertical com galão bordado em fio dourado desenhado em traço de ponto, texto em tinta escura ou marfim conforme o tecido. Botões retos, bordas de 2 px, sem sombras. Anybody larga para o nome do tempo, Familjen Grotesk no texto.
- **STORY:** O visitante vê que hoje é Natal, lê o título do Artigo do tempo e toca em "Ler o texto". Depois entende a ordem dos cantos da missa, filtra os textos, vê o ano litúrgico e confia porque cada texto cita a fonte e passa por revisão.
- **FIRST VIEWPORT:** (revisado com quieter, a pedido do usuário: sem estola lateral nem quadrados) No alto, "Pastoral da Música" em Anybody até 40 px com "Paróquia São Sebastião · Gama-DF" abaixo, o Tempo do dia ("Hoje, 25 de dezembro · Natal") e o botão "Área dos membros"; abaixo, título do Artigo em destaque a até 96 px (o sketch tinha 72 px; aumentado pelo pedido "bolder" do usuário), resumo e botão vermelho "Ler o texto".
- **FORM:** Pick card (IMPECCABLE’S PICK), fora da lista sorteada; seed:b04cbe70c822b475.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Interação assinatura: trocar o tempo (só no protótipo, demonstração) retinge o tecido com uma passada vertical ao longo da estola; com movimento reduzido, troca direta.


## Revisão quieter (25/12/2026)

Pedido do usuário: tirar a estola lateral, o bloco do ano litúrgico em cores, a página e o botão da história da paróquia e os quatro quadrados; manter o tecido na cor do tempo; mostrar o Tempo atual só no topo, sem acompanhar a rolagem; aumentar o nome da pastoral no topo.

## Ajustes do usuário (25/12/2026, depois do quieter)

- A estola lateral volta, com o galão e a franja, mas sem o nome do tempo; o Tempo do dia fica só no topo.
- Aviso de cookies em barra presa ao pé da tela (position: fixed), visível durante a navegação até a escolha.
- Sai o aviso do próximo tempo ("Depois da Quaresma, a partir de...").
- Divisórias entre seções com 3 px na cor da tinta, para separar melhor nas cores fortes.
- Menu "Nesta página" na abertura, ao lado do destaque, com os títulos das seções como links; o primeiro acompanha o tempo ("O que muda na música na Páscoa").

## Páginas separadas (25/12/2026)

- A página inicial mostra o texto mais recente inteiro (no protótipo, o do Glória), sem trocar de texto com o tempo.
- O menu passa a se chamar "Outros conteúdos" e leva a páginas próprias: musica-no-tempo.html, cantos.html, textos.html, fontes.html ("Fontes e regras de publicação dos textos", que junta documentos e revisão) e compartilhamento.html ("Compartilhamento dos textos").
- artigo.html saiu: o texto agora está na página inicial.
