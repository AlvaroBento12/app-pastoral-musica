---
name: Música na Liturgia
description: A área pública da Pastoral da Música veste a cor do tempo litúrgico do dia em toda a página, com uma estola bordada descendo pela margem esquerda.
colors:
  logo-vermelho: "#b3261e"
  roxo-tecido: "#4b2366"
  roxo-escuro: "#3a1a50"
  roxo-fio: "#d8b45c"
  roxo-tinta: "#f7f1e3"
  roxo-tinta-suave: "#e2d3ea"
  marfim-tecido: "#f4eedc"
  marfim-escuro: "#d4b465"
  marfim-fio: "#6e4f12"
  marfim-tinta: "#2a2418"
  marfim-tinta-suave: "#5a4e38"
  vermelho-tecido: "#8e1c1c"
  vermelho-escuro: "#701313"
  vermelho-fio: "#e2bd62"
  vermelho-tinta: "#fbf3e4"
  vermelho-tinta-suave: "#f2d6cc"
  verde-tecido: "#2d5a35"
  verde-escuro: "#224729"
  verde-fio: "#dcb75e"
  verde-tinta: "#f6f1e4"
  verde-tinta-suave: "#d5e2cf"
typography:
  marca:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 92"
  marca-sub:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.4vw, 1.25rem)"
    fontWeight: 500
    lineHeight: 1.2
  headline-destaque:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6.2vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 84"
  headline-leitura:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 84"
  headline-secao:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 92"
  title-parte:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.6vw, 2.375rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 96"
  title-texto:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body-leitura:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
  resumo:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
  botao:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.1
  botao-ler:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1
  nota:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.3
  sumario:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.25
rounded:
  none: "0px"
spacing:
  estola-x: "clamp(24px, 12.5vw, 180px)"
  estola-largura: "200px"
  estola-celular: "14px"
  coluna-x: "calc(clamp(24px, 12.5vw, 180px) + 200px + clamp(40px, 5vw, 88px))"
  coluna-x-celular: "34px"
  coluna-max: "820px"
  margem-direita: "clamp(20px, 4vw, 56px)"
  secao-topo: "clamp(72px, 9vw, 128px)"
  secao-base: "clamp(56px, 7vw, 96px)"
  toque-min: "44px"
components:
  marca:
    backgroundColor: "transparent"
    textColor: "{colors.marfim-tinta}"
    typography: "{typography.marca}"
    rounded: "{rounded.none}"
  button:
    backgroundColor: "transparent"
    textColor: "{colors.marfim-tinta}"
    typography: "{typography.botao}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "48px"
  button-hover:
    backgroundColor: "{colors.marfim-tinta}"
    textColor: "{colors.marfim-tecido}"
  button-cheio:
    backgroundColor: "{colors.marfim-tinta}"
    textColor: "{colors.marfim-tecido}"
    typography: "{typography.botao}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "48px"
  button-cheio-hover:
    backgroundColor: "transparent"
    textColor: "{colors.marfim-tinta}"
  button-ler:
    backgroundColor: "{colors.logo-vermelho}"
    textColor: "#ffffff"
    typography: "{typography.botao-ler}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
    height: "56px"
  select:
    backgroundColor: "{colors.marfim-tecido}"
    textColor: "{colors.marfim-tinta}"
    typography: "{typography.botao}"
    rounded: "{rounded.none}"
    padding: "10px 40px 10px 14px"
    height: "48px"
  marca-texto:
    backgroundColor: "transparent"
    textColor: "{colors.marfim-tinta}"
    typography: "{typography.nota}"
    rounded: "{rounded.none}"
    padding: "3px 10px"
  estola:
    backgroundColor: "{colors.marfim-escuro}"
    textColor: "{colors.marfim-fio}"
    rounded: "{rounded.none}"
    width: "200px"
  sumario-link:
    backgroundColor: "transparent"
    textColor: "{colors.marfim-tinta}"
    typography: "{typography.sumario}"
    rounded: "{rounded.none}"
    padding: "13px 0 12px"
    height: "48px"
  aviso-cookies:
    backgroundColor: "{colors.marfim-tinta}"
    textColor: "{colors.marfim-tecido}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px clamp(20px, 4vw, 56px)"
---

# Design System: Música na Liturgia

## Overview

**Creative North Star: "A Estola do Tempo"**

A página inteira é um pano liso na cor do tempo litúrgico do dia, e por ele desce uma estola: uma faixa vertical no tom escuro do tecido, bordada com galão em fio dourado e terminada em franja no pé da página. Quando o calendário muda de tempo, a página toda troca de veste: tecido, estola, tinta, fios e botão principal mudam juntos. A cor não decora; ela informa o dia, como na igreja. A estola não leva texto. O nome do tempo aparece uma vez, escrito no topo ("Hoje, 25 de dezembro · Natal"), e não acompanha a rolagem.

Fora a estola, tudo é tipografia e régua. No alto, "Pastoral da Música" em Anybody pesada, com a paróquia logo abaixo; depois, o título do Artigo em destaque, o botão "Ler o texto" e, ao lado, o menu "Nesta página". Não há fotos, cartões em grade, cantos arredondados nem sombras. As seções são separadas por filetes de 3 px na cor da tinta, que seguram a divisão mesmo nas cores fortes; listas são linhas, não caixas. O texto fica numa coluna à direita da estola, com medida curta, para ser lido no celular simples que chega pelo link do WhatsApp. A página recusa o blog de paróquia com foto da igreja e três cartões.

O sistema vem da página inicial e do Artigo (protótipos em `prototipos/pagina-inicial/`). Em produção, o template do Django escreve `data-tempo` no `<html>` e o CSS faz o resto. Histórico do North Star: começou como "A Estola do Tempo"; na revisão quieter de 25/12/2026 o usuário pediu para tirar a estola, o gráfico do ano litúrgico, a página da história e o marcador de quatro quadrados, e o sistema passou a se chamar "O Tecido do Tempo"; no mesmo dia, nos ajustes seguintes, o usuário trouxe a estola de volta com galão e franja, mas sem o nome do tempo, e o North Star voltou a ser "A Estola do Tempo".

**Key Characteristics:**
- Fundo inteiro na cor litúrgica do dia; quatro vestes (roxa, branca, vermelha, verde) trocadas por `data-tempo`.
- Uma estola vertical de 200 px, do alto ao pé da página, com galão bordado e franja dourada; no celular, uma tira de 14 px com borda dourada.
- O tempo do dia escrito uma vez, no topo, em texto; a estola não leva palavra nenhuma.
- Anybody variável (largura 84% a 96%) para a marca e os títulos; Familjen Grotesk para todo o texto corrido e os controles.
- Cantos retos, filetes de 3 px entre seções, bordas de 2 px nos controles, nenhuma sombra projetada.
- Uma única ação de destaque por tela: o botão "Ler o texto".

## Colors

Quatro vestes litúrgicas, cada uma um conjunto fechado de cinco cores (tecido, tom da estola, fio, tinta e tinta suave), mais o vermelho do logo da paróquia.

### Primary
- **Vermelho do logo** (#b3261e): fundo do botão "Ler o texto" na veste branca, onde a tinta escura não daria destaque.
- **Laranja e verde do logo** (`--orange` #e8781e, `--green` #2e7d3a): continuam declarados no `:root`, mas nenhum elemento os usa. Ficam reservados para a identidade quando o arquivo do logo chegar (RF39).

### Vestes do tempo (Neutral de cada tempo)
Cada `data-tempo` define as variáveis `--cloth`, `--stole`, `--gold`, `--ink`, `--ink-soft`, `--line`, `--act-bg` e `--act-ink`. Os componentes só usam essas variáveis, nunca o hex direto.
- **Roxo** (`advento`, `quaresma`): tecido #4b2366, estola #3a1a50, fio #d8b45c, tinta marfim #f7f1e3, tinta suave #e2d3ea. Botão principal em marfim com texto no tom da estola.
- **Branco-marfim** (`natal`, `pascoa`, `triduo` para a Quinta-feira Santa e a Vigília Pascal): tecido #f4eedc, estola dourada #d4b465, fio bronze #6e4f12, tinta #2a2418, tinta suave #5a4e38. Única veste clara; o botão principal usa o vermelho do logo.
- **Vermelho** (`triduo-paixao`, Sexta-feira da Paixão): tecido #8e1c1c, estola #701313, fio #e2bd62, tinta #fbf3e4, tinta suave #f2d6cc.
- **Verde** (`comum`): tecido #2d5a35, estola #224729, fio #dcb75e, tinta #f6f1e4, tinta suave #d5e2cf.
- **Tom da estola** (`--stole`): o fundo da estola; também pinta o quadrado da imagem na imitação da prévia do WhatsApp e o texto selecionado (`::selection`). Nas vestes escuras, o texto do botão principal (`--act-ink`) repete o mesmo hex.
- **Fio de linha** (`--line`): a tinta da veste com 20% a 30% de opacidade, para fios de 1 px entre itens e bordas de marcas.

### Named Rules
**The Veste do Dia Rule.** A cor do fundo é a cor litúrgica do dia e nada mais. Nenhuma seção, cartão ou faixa troca o tecido por outra cor, e as outras vestes não aparecem na página.

**The Tríduo por Dia Rule.** O Tríduo Pascal usa a cor de cada dia: branco na Quinta-feira Santa e na Vigília Pascal (`triduo`), vermelho na Sexta-feira da Paixão (`triduo-paixao`). Decisão do usuário em 25/12/2026.

**The Fio Dourado Rule.** O fio (`--gold`) só borda e marca: o galão e a franja da estola, a borda de 3 px da tira da estola no celular, o contorno dos losangos de lista e de citação, o ícone da imitação do WhatsApp e o fundo da seleção de texto. Nunca é cor de texto corrido nem de fundo de bloco.

## Typography

**Display Font:** Anybody (variável, peso 100 a 900, largura 50% a 150%), com fallback `system-ui, sans-serif`. Estreita (84%) nas manchetes longas, um pouco mais larga (92% a 96%) na marca, nos títulos de seção e nas partes da missa.
**Body Font:** Familjen Grotesk (peso 400 a 700), com fallback `system-ui, sans-serif`. Grotesca de leitura calma, usada em todo texto corrido, nos controles, nos títulos de lista, no menu da página e nas notas.

As duas fontes são servidas pelo próprio site, embutidas em `font.css` (licença OFL em `OFL.txt` ao lado).

### Hierarchy
- **Marca** (Anybody 800, clamp(1.75rem, 3vw, 2.5rem), 1, -0.01em, largura 92%): "Pastoral da Música" no topo de toda página. Embaixo, **Submarca** (Familjen 500, clamp(1.0625rem, 1.4vw, 1.25rem), 1.2, tinta suave): "Paróquia São Sebastião · Gama-DF".
- **Manchete do destaque** (800, clamp(2.75rem, 6.2vw, 6rem), 0.98, largura 84%, até 14ch): o título do Artigo do tempo na abertura. No celular, clamp(2.25rem, 11vw, 3rem).
- **Manchete de leitura** (800, clamp(2.5rem, 5vw, 4.25rem), 1.02, largura 84%, até 18ch): o título na página do Artigo.
- **Título de seção** (800, clamp(2.25rem, 4.2vw, 3.5rem), 1.02, largura 92%).
- **Parte da missa** (800, clamp(1.75rem, 2.6vw, 2.375rem), 1.05, largura 96%): os nomes dos cantos na lista dos ritos. Os passos de revisão usam a mesma família em 1.625rem; os subtítulos do Artigo, em 1.875rem.
- **Título de texto** (Familjen 700, 1.375rem, 1.2): título de cada Artigo na lista.
- **Corpo** (400, 1.125rem, 1.55): texto padrão. Abertura de seção em 1.1875rem, até 60ch; resumo do destaque em 1.25rem, até 54ch.
- **Corpo de leitura** (400, 1.1875rem, 1.65, até 68ch): o texto do Artigo.
- **Menu da página** (Familjen 600, 1.0625rem, 1.25): os links de "Nesta página".
- **Rótulo** (600, 1rem): rótulos de filtro, cabeçalhos dos grupos de ritos, o título "Nesta página" (na tinta suave), citação da fonte. O tempo do dia no topo e o texto do aviso de cookies usam 1rem; no topo, o nome do tempo vai em 700 na tinta.
- **Nota** (600, 0.9375rem): marcas de Parte e Tempo. A licença e as notas de rodapé de seção usam o mesmo tamanho em 400. Nenhum texto fica abaixo de 0.9375rem, exceto a imitação da prévia do WhatsApp e a faixa "Protótipo" no celular.

### Named Rules
**The Duas Vozes Rule.** Anybody fala só na marca, em títulos e em nomes; Familjen Grotesk faz todo o resto. Botões, rótulos de filtro, o tempo do dia, os links do menu e o texto corrido nunca usam Anybody.

**The Títulos em Itálico Rule.** (Decisão do usuário, 25/12/2026, para o protótipo e para o site.) Todo título e subtítulo é Anybody em itálico: os `h1`, `h2` e `h3` de todas as páginas, o título "Outros conteúdos", os grupos de ritos e os nomes das partes da missa, os títulos de cada Artigo na lista, os passos de revisão, os nomes dos documentos, os subtítulos e as "Referências" do Artigo. O texto corrido fica em Familjen Grotesk reta, para o título nunca se confundir com o texto. A marca "Pastoral da Música" continua reta. Nomes em latim dentro de um título em itálico ficam retos (`.docs b em`). Este item vale por cima da hierarquia acima, onde ela ainda diz Familjen nos títulos de lista, nos grupos de ritos e no título do menu. O itálico é sintetizado pelo navegador (`font-synthesis: style`), porque `font.css` não tem a face itálica da Anybody; no site, vale embutir a Anybody Italic.

**The Palavra Inteira Rule.** (Decisão do usuário, 25/12/2026, para o protótipo e para o site.) Título e subtítulo nunca quebram palavra nem levam hífen: `hyphens: manual; overflow-wrap: normal`. A palavra que não cabe passa inteira para a linha seguinte, e `text-wrap: balance` equilibra as linhas, para não sobrar uma linha curta embaixo de uma longa. Para a palavra mais longa sempre caber, o título da página encolhe com a coluna (`9.5cqi`, a coluna `.conteudo` é um container), e as grades da coluna (ritos, passos de revisão, documentos) viram uma coluna só quando ela tem menos de 640 px (`@container`). O texto corrido pode continuar com `hyphens: auto`.

## Layout

A página é uma coluna de leitura à direita da estola, sobre o tecido inteiro.

- **Estola:** faixa de 200 px a `clamp(24px, 12.5vw, 180px)` da borda esquerda, do alto ao pé da página, atrás do conteúdo. A franja de 44 px fica abaixo dela; o `body` reserva 44 px no pé para isso.
- **Coluna:** recuo esquerdo igual à posição da estola mais a sua largura mais `clamp(40px, 5vw, 88px)`. O mesmo recuo vale para a faixa do protótipo, o topo, as seções, o texto do aviso de cookies e o rodapé. Conteúdo até 820 px (lista dos ritos até 900 px, bloco do WhatsApp até 980 px); margem direita `clamp(20px, 4vw, 56px)`.
- **Topo:** marca à esquerda; à direita, o tempo do dia e o botão "Área dos membros". Padding de 28 px no alto e embaixo, filete de 3 px na tinta por baixo. Não é fixo. No Artigo, o topo leva só a marca e o botão.
- **Abertura:** grade de duas colunas, o destaque à esquerda e o menu "Nesta página" à direita (entre 220 px e 280 px), as duas centradas na vertical. Ocupa a altura da tela menos 220 px; abaixo de 900 px, vira uma coluna, o menu desce para baixo do destaque e a altura passa a ser a do conteúdo.
- **Ritmo das seções:** `clamp(72px, 9vw, 128px)` no alto e `clamp(56px, 7vw, 96px)` embaixo; entre seções, filete de 3 px na tinta. O rodapé abre com o mesmo filete de 3 px.
- **Grades internas:** duas colunas nos ritos; três passos lado a lado; duas colunas nos documentos. Todas viram uma coluna abaixo de 900 px.
- **Pontos de quebra:** 900 px (a estola vira uma tira de 14 px colada à borda esquerda, sem galão nem franja, com borda dourada de 3 px; a coluna passa a começar a 34 px; grades em uma coluna; seletores em largura total) e 600 px (topo compacto com 18 px de padding, o tempo do dia e o botão dividem a linha, manchete menor, troca de tempo do protótipo sai do canto e entra no fluxo).
- **Aviso de cookies:** barra presa ao pé da tela enquanto não houver escolha; o `body` ganha 120 px no pé (200 px abaixo de 600 px) para o conteúdo não ficar escondido.
- **Toque:** todo controle tem pelo menos 44 px de altura; botões e links do menu têm 48 px e o botão "Ler o texto" 56 px.

## Elevation & Depth

Plano. Não há sombra projetada em nenhum elemento do sistema. A ordem das camadas é só empilhamento: a estola fica atrás (z-index 0), o conteúdo por cima (2 e 3), a troca de tempo do protótipo em 30 e o aviso de cookies em 40. Destaque vem de borda, de preenchimento da tinta e de peso de letra.

**Shadow Vocabulary:** nenhuma sombra.

### Named Rules
**The Pano Liso Rule.** Profundidade não existe: o tecido e a estola são planos. Se um elemento precisa se destacar, ele ganha borda na cor da tinta ou o preenchimento da tinta, nunca sombra.

## Shapes

Cantos retos em tudo (raio 0). Filetes de 3 px na tinta separam topo, seções e rodapé, e sublinham o título "Nesta página"; bordas de 2 px na tinta para botões, seletores e os filetes que abrem listas, passos e o corpo do Artigo; fios de 1 px na cor da linha para separar itens; bordas de 1.5 px para as marcas. O galão da estola repete um módulo de 200 por 168 px: duas barras cheias de 7 px nas bordas, duas linhas tracejadas (6 e 4) por dentro, um losango hachurado a 45° com um círculo tracejado e um ponto no centro, e uma cruz curta no alto e no pé de cada módulo; tudo no fio. A franja é uma sequência de fios de 3 px a cada 9 px. Fora da estola, o único ornamento é o losango em fio dourado (12 px nas listas e 10 px nas citações, contorno de 2 px, girado 45°). Os ícones são SVG de traço quadrado, em `currentColor`.

## Components

### Estola (assinatura)
Faixa vertical de 200 px no tom `--stole`, sem texto e oculta para leitores de tela (`aria-hidden`). Na página inicial, o galão é um SVG embutido com `pattern` em `currentColor` (o fio); nas páginas internas (`body.interna`), o mesmo desenho vem de `galao.svg` como máscara sobre um fundo do fio, repetido na vertical. No pé, a franja dourada de 44 px. Abaixo de 900 px, a estola perde galão e franja e fica uma tira de 14 px com borda direita de 3 px no fio.

### Marca no topo
Só tipografia. "Pastoral da Música" em Anybody 800 e "Paróquia São Sebastião · Gama-DF" em Familjen 500 na tinta suave, com 6 px entre as duas linhas. É um link para a página inicial. Enquanto o arquivo do logo não chega (RF39), não há símbolo ao lado.

### Tempo do dia
Uma linha de texto no topo da página inicial: "Hoje, 25 de dezembro · Natal", em 1rem na tinta suave, com o nome do tempo em 700 na tinta. Não acompanha a rolagem e não aparece nas páginas internas.

### Botões
Retos, de contorno, firmes como etiqueta de tecido.
- **Botão** (`.btn`): fundo transparente, borda de 2 px e texto na cor da tinta, 600 1.0625rem, altura mínima 48 px, padding 12px 22px. No hover, fundo da tinta e texto da cor do tecido (0.25 s).
- **Botão cheio** (`.btn.cheio`): o inverso; usado para a ação mais importante de um grupo ("Área dos membros", "Filtrar", "Mandar no WhatsApp"). No hover volta ao contorno.
- **Foco:** contorno de 3 px na cor da tinta com 3 px de afastamento, em todo link, botão, seletor e `summary`.

### Botão "Ler o texto" (assinatura)
O único botão preenchido com a cor de ação da veste (`--act-bg` e `--act-ink`): vermelho do logo na veste branca, marfim com texto no tom da estola nas vestes escuras. 700 1.1875rem, altura mínima 56 px, padding 16px 28px, seta SVG de 22 px. No hover desliza 4 px para a direita.

### Menu "Nesta página"
Navegação da própria página, na abertura. Título "Nesta página" em Rótulo na tinta suave, sobre um filete de 3 px na tinta; embaixo, uma lista de links com os títulos das seções, cada um em linha de 48 px com fio de 1 px por baixo, Familjen 600 1.0625rem. O primeiro link acompanha o tempo ("O que muda na música no Natal"). No hover, sublinhado de 2 px.

### Aviso de cookies
Barra presa ao pé da tela (`position: fixed`), visível até a pessoa escolher. Fundo na tinta e texto na cor do tecido, invertendo a veste; texto em 1rem, até 62ch, alinhado à coluna. "Aceitar" e "Recusar" são dois `.btn` de mesma largura e mesmo estilo, com borda e texto na cor do tecido; no hover, fundo do tecido e texto da tinta (RF26.1). O foco usa contorno na cor do tecido. O rodapé tem o botão "Privacidade e cookies" para abrir o aviso de novo.

### Seletor de filtro
`select` nativo, reto, borda de 2 px na tinta, fundo do tecido, altura 48 px, largura mínima 220 px (100% abaixo de 900 px), seta desenhada com dois gradientes. Sem JavaScript, o formulário recarrega a página com os filtros.

### Listas
- **Lista de textos:** abre com filete de 2 px na tinta; cada item é uma linha com fio de 1 px embaixo, título em Familjen 700, resumo na tinta suave, data à direita e marcas embaixo. No hover, o título ganha sublinhado de 2 px.
- **Partes da missa:** nome em Anybody, contagem de textos à direita, fio de 1 px; no hover o nome desliza 8 px.
- **Itens de "Neste tempo":** linhas com o losango dourado à esquerda, até 52ch.
- **Marca** (`.marcas span`, `.meta span`): borda de 1.5 px na cor da linha, padding 3px 10px, Nota 600. Não é botão.
- **Documentos e passos:** linhas e colunas separadas por fios, sem caixas.

### Artigo
Link "Todos os textos" com seta, manchete de leitura, marcas, resumo em 1.3125rem, corpo aberto por filete de 2 px na tinta, citações com o losango dourado, referências numeradas abaixo de um fio de 1 px, dois botões de compartilhar e a licença em Nota.

### Só no protótipo (não são componentes do sistema)
- **Faixa "Protótipo"** (`.prototipo`): avisa que os textos são exemplos. Sai na produção.
- **Troca de tempo** (`details.demo` e `demo.js`): botões para ver cada veste, e `?ver=` na URL (guardado em `sessionStorage` para o Artigo). Em produção, o tempo vem do servidor. A transição de 0.9 s do fundo e da tinta só se vê nessa demonstração; com movimento reduzido, a troca é direta.
- **Imitação da prévia do WhatsApp** (`.zap`): cores e tamanhos copiam o app para ilustrar o link; não fazem parte da paleta. O quadrado da imagem usa o tom da estola (`--stole`) com o losango no fio.

## Do's and Don'ts

### Do:
- **Do** trocar a veste só pelo atributo `data-tempo` no `<html>` e usar as variáveis `--cloth`, `--stole`, `--gold`, `--ink`, `--ink-soft`, `--line`, `--act-bg` e `--act-ink` nos componentes.
- **Do** pôr a estola em toda página pública, com 200 px de largura a `clamp(24px, 12.5vw, 180px)` da esquerda, e começar a coluna de texto depois dela.
- **Do** escrever o tempo do dia uma vez, no topo, em texto ("Hoje, 25 de dezembro · Natal").
- **Do** usar Anybody só na marca, em títulos e em nomes, e Familjen Grotesk em texto, controles, menu e listas de Artigos.
- **Do** separar seções, topo e rodapé com filete de 3 px na tinta, itens com fio de 1 px na cor da linha, e abrir listas com filete de 2 px na tinta.
- **Do** manter corpo em 1.125rem ou mais, controles com 44 px ou mais de altura e contraste AA em todas as quatro vestes.
- **Do** dar a "Aceitar" e "Recusar" o mesmo tamanho e o mesmo estilo.
- **Do** citar a fonte junto do destaque ("Apoiado em IGMR 53") e em cada Artigo.

### Don't:
- **Don't** usar foto da igreja como fundo nem grade de três cartões; a página não é blog de paróquia.
- **Don't** arredondar cantos nem pôr sombra projetada.
- **Don't** escrever na estola nem pôr nela o nome do tempo; ela é só bordado.
- **Don't** voltar a pôr faixa fixa com o nome do tempo ou marcador de quadrados; o usuário pediu para tirá-los em 25/12/2026.
- **Don't** pintar seções com outra cor litúrgica além da do dia.
- **Don't** usar o fio dourado em texto corrido ou como fundo de bloco.
- **Don't** pôr mais de um botão preenchido com a cor de ação na mesma tela.
- **Don't** levar para a produção a faixa "Protótipo", a troca de tempo nem as cores da imitação do WhatsApp.
- **Don't** usar tema escuro; o sistema só tem tema claro, e as vestes escuras são o tecido do tempo, não um modo noturno.
