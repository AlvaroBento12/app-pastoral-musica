---
name: Música na Liturgia
description: A área pública da Pastoral da Música veste a cor do tempo litúrgico do dia em toda a página, com uma estola bordada descendo pela margem esquerda.
colors:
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
    fontSize: "clamp(2.125rem, 4.2vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 90"
  marca-sub:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.75vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.2
  headline-artigo:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5.6vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 84"
  headline-pagina:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 9.5cqi, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 88"
  title-secao:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    fontVariation: "'wdth' 92"
  title-canto:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 6.5cqi, 2.375rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 96"
  title-subtitulo:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.1
    fontVariation: "'wdth' 96"
  title-passo:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 800
    lineHeight: 1.1
    fontVariation: "'wdth' 100"
  title-lista:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
    fontVariation: "'wdth' 94"
  title-documento:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.2
    fontVariation: "'wdth' 94"
  title-rotulo:
    fontFamily: "Anybody, system-ui, sans-serif"
    fontSize: "1.0625rem"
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
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.5
  botao:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.1
  menu:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.25
  label:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.55
  nota:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.55
rounded:
  none: "0px"
spacing:
  estola-x: "clamp(24px, 12.5vw, 180px)"
  estola-largura: "200px"
  estola-tablet: "44px"
  estola-celular: "36px"
  franja: "44px"
  coluna-x: "calc(clamp(24px, 12.5vw, 180px) + 200px + clamp(40px, 5vw, 88px))"
  coluna-x-tablet: "62px"
  coluna-x-celular: "50px"
  coluna-max: "820px"
  menu-largura: "minmax(220px, 280px)"
  margem-direita: "clamp(20px, 4vw, 56px)"
  pagina-topo: "clamp(48px, 7vw, 96px)"
  pagina-base: "clamp(64px, 8vw, 112px)"
  parte-margem: "clamp(48px, 6vw, 80px)"
  parte-topo: "clamp(40px, 5vw, 64px)"
  controle: "48px"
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
  button-membros-celular:
    backgroundColor: "{colors.marfim-tinta}"
    textColor: "{colors.marfim-tecido}"
    rounded: "{rounded.none}"
    padding: "0"
    width: "44px"
    height: "44px"
  menu-movel-botao:
    backgroundColor: "transparent"
    textColor: "{colors.marfim-tinta}"
    rounded: "{rounded.none}"
    width: "44px"
    height: "44px"
  menu-movel-botao-aberto:
    backgroundColor: "{colors.marfim-tinta}"
    textColor: "{colors.marfim-tecido}"
  sumario-link:
    backgroundColor: "transparent"
    textColor: "{colors.marfim-tinta}"
    typography: "{typography.menu}"
    rounded: "{rounded.none}"
    padding: "13px 0 12px"
    height: "48px"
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

A página inteira é um pano liso na cor do tempo litúrgico do dia, e por ele desce uma estola: uma faixa vertical no tom escuro do tecido, bordada com galão em fio dourado e, no computador, terminada em franja no pé da página. Quando o calendário muda de tempo, a página toda troca de veste: tecido, estola, tinta e fios mudam juntos. A cor não decora; ela informa o dia, como na igreja. A estola não leva texto. O nome do tempo aparece uma vez, escrito no topo de cada página ("Hoje, 25 de dezembro · Natal"), e não acompanha a rolagem.

Fora a estola, tudo é tipografia e régua. No alto, "Tom Litúrgico" em Anybody pesada, com a paróquia e a pastoral ao lado, o tempo do dia e o botão "Área dos membros". A página inicial mostra inteiro o Artigo publicado mais recente, que não muda com o tempo; ao lado, o menu "Outros conteúdos" leva às páginas próprias (o que muda na música no tempo, os cantos da missa, os textos anteriores, as fontes e o compartilhamento). Não há fotos, cartões em grade, cantos arredondados nem sombras. Seções são separadas por filetes de 3 px na cor da tinta, que seguram a divisão mesmo nas cores fortes; listas são linhas, não caixas. O texto fica numa coluna à direita da estola, com medida curta, para ser lido no celular simples que chega pelo link do WhatsApp. A página recusa o blog de paróquia com foto da igreja e três cartões.

O sistema vem das seis páginas do protótipo em `prototipos/pagina-inicial/` (`index.html`, `musica-no-tempo.html`, `cantos.html`, `textos.html`, `fontes.html` e `compartilhamento.html`), todas com o mesmo `estilo.css`. Em produção, o template do Django escreve `data-tempo` no `<html>` e o CSS faz o resto. Histórico do North Star: começou como "A Estola do Tempo"; na revisão quieter de 25/12/2026 o usuário pediu para tirar a estola e o sistema passou a se chamar "O Tecido do Tempo"; no mesmo dia o usuário trouxe a estola de volta, com galão e franja e sem o nome do tempo, e o North Star voltou a ser "A Estola do Tempo".

**Key Characteristics:**
- Fundo inteiro na cor litúrgica do dia; quatro vestes (roxa, branca, vermelha, verde) trocadas por `data-tempo`.
- Uma estola vertical de 200 px, do alto ao pé da página, com galão bordado e franja dourada; no tablet, 44 px, e no celular, 36 px, com o mesmo galão e sem franja.
- O tempo do dia escrito uma vez, no topo, em texto; a estola não leva palavra nenhuma.
- Títulos e subtítulos em Anybody itálica; texto corrido e controles em Familjen Grotesk reta; a marca reta.
- Cantos retos, filetes de 3 px na tinta entre seções, bordas de 2 px nos controles, nenhuma sombra.
- Menu "Outros conteúdos" à direita no computador; no celular, atrás de um botão de três linhas no canto esquerdo do topo.

## Colors

Quatro vestes litúrgicas, cada uma um conjunto fechado de cinco cores: tecido, tom da estola, fio, tinta e tinta suave.

### Vestes do tempo
Cada `data-tempo` define as variáveis `--cloth`, `--stole`, `--gold`, `--ink`, `--ink-soft` e `--line`. Os componentes só usam essas variáveis, nunca o hex direto.
- **Roxo** (`advento`, `quaresma`): tecido #4b2366, estola #3a1a50, fio #d8b45c, tinta marfim #f7f1e3, tinta suave #e2d3ea.
- **Branco-marfim** (`natal`, `pascoa`, `triduo` para a Quinta-feira Santa e a Vigília Pascal): tecido #f4eedc, estola dourada #d4b465, fio bronze #6e4f12, tinta #2a2418, tinta suave #5a4e38. É a única veste clara e a veste padrão das páginas (`data-tempo="natal"`).
- **Vermelho** (`triduo-paixao`, Sexta-feira da Paixão): tecido #8e1c1c, estola #701313, fio #e2bd62, tinta #fbf3e4, tinta suave #f2d6cc.
- **Verde** (`comum`): tecido #2d5a35, estola #224729, fio #dcb75e, tinta #f6f1e4, tinta suave #d5e2cf.
- **Tinta** (`--ink`): texto, filetes de 3 px e 2 px, bordas dos controles, contorno de foco e o fundo do botão cheio e do aviso de cookies.
- **Tinta suave** (`--ink-soft`): textos de apoio (abertura da página, resumo nas listas, datas, contagens, referências, licença, o tempo do dia antes do nome, títulos de grupo).
- **Tom da estola** (`--stole`): o fundo da estola, a faixa que continua a estola no fundo do `html` no celular, o quadrado da imagem na imitação do WhatsApp e o texto selecionado.
- **Fio de linha** (`--line`): a tinta da veste com 20% a 30% de opacidade (`rgb(... / .2)` a `.3`), para fios de 1 px entre itens e bordas de marcas.

As cores do logo da paróquia (`--red` #b3261e, `--orange` #e8781e, `--green` #2e7d3a) continuam declaradas no `:root`, mas nenhum elemento as mostra. Ficam reservadas para a identidade quando o arquivo do logo chegar (RF39).

### Named Rules
**The Veste do Dia Rule.** A cor do fundo é a cor litúrgica do dia e nada mais. Nenhuma seção, cartão ou faixa troca o tecido por outra cor, e as outras vestes não aparecem na página.

**The Tríduo por Dia Rule.** O Tríduo Pascal usa a cor de cada dia: branco na Quinta-feira Santa e na Vigília Pascal (`triduo`), vermelho na Sexta-feira da Paixão (`triduo-paixao`). Decisão do usuário em 25/12/2026.

**The Fio Dourado Rule.** O fio (`--gold`) só borda e marca: o galão e a franja da estola, o contorno dos losangos de lista e de citação, o ícone da imitação do WhatsApp e o fundo da seleção de texto. Nunca é cor de texto corrido nem de fundo de bloco.

## Typography

**Display Font:** Anybody (variável, peso 100 a 900, largura 50% a 150%), com fallback `system-ui, sans-serif`. Estreita (84% a 90%) na marca e nas manchetes, mais larga (92% a 100%) nos títulos menores.
**Body Font:** Familjen Grotesk (peso 400 a 700), com fallback `system-ui, sans-serif`. Grotesca de leitura calma, usada em todo texto corrido, nos controles, nos links do menu e nas notas.

As duas fontes são servidas pelo próprio site, embutidas em `font.css` (licença OFL em `OFL.txt` ao lado). `font.css` só tem as faces retas.

### Hierarchy
- **Marca** (Anybody 800 reta, clamp(2.125rem, 4.2vw, 3.5rem), 0.95, -0.015em, largura 90%): "Tom Litúrgico", o nome do projeto, no topo de toda página. No celular, clamp(1.125rem, 5.6vw, 1.3125rem) com entrelinha 1.05. Ao lado, a **Submarca** (Familjen 600, clamp(1.1875rem, 1.75vw, 1.5rem), 1.2, na tinta), em duas linhas: "Paróquia São Sebastião (Gama-DF)" e, embaixo, "Pastoral da Música". Um fio vertical de 2 px na tinta, com 18 px de cada lado, separa a submarca da marca. No celular, a submarca desce para baixo da marca, sem o fio, em clamp(.875rem, 4vw, .9375rem) e 4 px abaixo; "(Gama-DF)" nunca quebra no hífen. (Decisão do usuário, 01/01/2027.)
- **Manchete do Artigo** (Anybody itálica 800, clamp(2.75rem, 5.6vw, 5.5rem), 0.98, -0.02em, largura 84%, até 14ch): o título do Artigo na página inicial. No celular, clamp(2.25rem, 11vw, 3rem).
- **Título da página** (Anybody itálica 800, clamp(1.625rem, 9.5cqi, 4.25rem), 1.02, -0.02em, largura 88%, até 16ch): o `h1` das páginas internas. Encolhe com a largura da coluna.
- **Título de seção** (itálica 800, clamp(1.875rem, 3vw, 2.5rem), 1.05, largura 92%): os `h2` das `.parte` em "Fontes e regras de publicação dos textos".
- **Parte da missa** (itálica 800, clamp(1.5rem, 6.5cqi, 2.375rem), 1.05, -0.01em, largura 96%): os nomes dos cantos na lista dos ritos.
- **Subtítulo do Artigo** (itálica 800, 1.875rem, 1.1, largura 96%) e **Passo de revisão** (itálica 800, 1.625rem, 1.1, largura 100%).
- **Título na lista** (itálica 700, 1.5rem, 1.15, largura 94%): o título de cada Artigo em "Ler textos anteriores". **Documento** (itálica 700, 1.3125rem, 1.2, largura 94%) e **Referências** (itálica 700, 1.375rem, 1.2).
- **Título de grupo** (itálica 700, 1.0625rem, 1.2, na tinta suave): "Outros conteúdos" e os grupos de ritos.
- **Corpo** (Familjen 400, 1.125rem, 1.55): texto padrão. Abertura da página (`h1 + p`, `.lead`) em 1.1875rem na tinta suave, até 60ch.
- **Corpo de leitura** (400, 1.1875rem, 1.65, até 68ch; no celular 1.125rem): o texto do Artigo. Citação em 1.3125rem.
- **Resumo** (400, 1.3125rem, 1.5; no celular 1.1875rem): o resumo sob a manchete do Artigo.
- **Botão** (600, 1.0625rem, 1.1) e **Menu** (600, 1.0625rem, 1.25; o link da página atual em 800).
- **Rótulo** (600, 1rem): rótulos de filtro e links do rodapé. O tempo do dia, o texto do aviso de cookies, as datas e as contagens usam 1rem em 400; no topo, o nome do tempo vai em 700 na tinta.
- **Nota** (600, 0.9375rem): marcas de Parte, Tempo e data. A licença e as notas usam o mesmo tamanho em 400. Nenhum texto fica abaixo de 0.9375rem, exceto a imitação do WhatsApp e a faixa "Protótipo" no celular.

### Named Rules
**The Duas Vozes Rule.** Anybody fala só na marca e nos títulos; Familjen Grotesk faz todo o resto. Botões, rótulos de filtro, o tempo do dia, os links do menu, as datas, as marcas e o texto corrido nunca usam Anybody.

**The Títulos em Itálico Rule.** (Decisão do usuário, 25/12/2026, para o protótipo e para o site.) Todo título e subtítulo é Anybody em itálico: os `h1`, `h2` e `h3` de todas as páginas, o título "Outros conteúdos", os grupos de ritos e os nomes das partes da missa, os títulos de cada Artigo na lista, os passos de revisão, os nomes dos documentos, os subtítulos e as "Referências" do Artigo. O texto corrido fica em Familjen Grotesk reta, para o título nunca se confundir com o texto. A marca "Tom Litúrgico" continua reta. Nomes em latim dentro de um título em itálico ficam retos (`.docs b em`). O itálico é sintetizado pelo navegador (`font-synthesis: style`), porque `font.css` não tem a face itálica da Anybody; no site, vale embutir a Anybody Italic.

**The Palavra Inteira Rule.** (Decisão do usuário, 25/12/2026, para o protótipo e para o site.) Título e subtítulo nunca quebram palavra nem levam hífen: `hyphens: manual; overflow-wrap: normal; word-break: normal`, também na marca e na submarca. A palavra que não cabe passa inteira para a linha seguinte, e `text-wrap: balance` equilibra as linhas, para não sobrar uma linha curta embaixo de uma longa. Para a palavra mais longa sempre caber, o título da página encolhe com a coluna (`9.5cqi`, a coluna `.conteudo` é um container), e as grades da coluna (ritos, passos de revisão, documentos) viram uma coluna só quando ela tem até 640 px (`@container`). O texto corrido continua com `hyphens: auto`.

## Layout

A página é uma coluna de leitura à direita da estola, sobre o tecido inteiro.

- **Estola:** faixa de 200 px a `clamp(24px, 12.5vw, 180px)` da borda esquerda, do alto ao pé da página, atrás do conteúdo. A franja de 44 px fica abaixo dela; o `body` reserva 44 px no pé para isso.
- **Coluna:** recuo esquerdo igual à posição da estola mais a sua largura mais `clamp(40px, 5vw, 88px)`. O mesmo recuo vale para a faixa do protótipo, o topo, a página, o texto do aviso de cookies e o rodapé. Margem direita `clamp(20px, 4vw, 56px)`.
- **Topo:** marca e submarca à esquerda, numa linha só, sem quebrar (`white-space: nowrap`); à direita, o tempo do dia e o botão "Área dos membros", que quebram de linha quando falta espaço. Padding de 28 px no alto e embaixo, filete de 3 px na tinta por baixo. Não é fixo.
- **Página** (`.pagina`): grade de duas colunas, o conteúdo à esquerda (até 820 px) e o menu "Outros conteúdos" à direita (`minmax(220px, 280px)`), as duas alinhadas no alto; espaço de 48 px por `clamp(32px, 4vw, 64px)`. Padding `clamp(48px, 7vw, 96px)` no alto e `clamp(64px, 8vw, 112px)` embaixo. Abaixo de 900 px, uma coluna só, com o menu depois do conteúdo.
- **Seções dentro da página** (`.parte`): margem `clamp(48px, 6vw, 80px)` e padding `clamp(40px, 5vw, 64px)` acima, separadas por filete de 3 px na tinta. O rodapé abre com o mesmo filete.
- **Grades internas:** duas colunas nos ritos (48 px entre elas), três passos lado a lado, duas colunas nos documentos (1.2fr e 1fr). Todas viram uma coluna quando a coluna de texto tem até 640 px (`@container`) e abaixo de 900 px.
- **900 px (tablet):** a estola cola na borda esquerda com 44 px, mantém o galão e perde a franja; a coluna começa a 62 px. O fundo do `html` é um gradiente com a faixa da estola, para ela continuar no arrasto além do topo ou do fim. O aviso de cookies começa depois da estola. Seletores em largura total; a data da lista desce para baixo do título.
- **600 px (celular):** a estola tem 36 px e a coluna começa a 50 px. O topo vira uma grade `44px | 1fr | 44px`: botão do menu, marca (com a submarca embaixo) e botão de membros só com o ícone; o tempo do dia desce para uma segunda linha. Padding do topo 14px 12px 16px 0. O menu lateral some e entra o menu do celular. A troca de tempo do protótipo sai do canto e entra no fluxo.
- **Aviso de cookies:** barra presa ao pé da tela enquanto não houver escolha; o `body` ganha 120 px no pé (200 px abaixo de 600 px) para o conteúdo não ficar escondido.
- **Toque:** todo controle tem pelo menos 44 px; botões, seletores e links do menu têm 48 px.

## Elevation & Depth

Plano. Não há sombra em nenhum elemento do sistema. A ordem das camadas é só empilhamento: a estola fica atrás (z-index 0), o conteúdo por cima (2), o topo em 5 para o menu do celular abrir por cima da página, a troca de tempo do protótipo em 30, o aviso de cookies em 40 e o painel do menu do celular em 50. Destaque vem de borda, de preenchimento da tinta e de peso de letra.

**Shadow Vocabulary:** nenhuma sombra.

### Named Rules
**The Pano Liso Rule.** Profundidade não existe: o tecido e a estola são planos. Se um elemento precisa se destacar, ele ganha borda na cor da tinta ou o preenchimento da tinta, nunca sombra.

## Shapes

Cantos retos em tudo (raio 0). Filetes de 3 px na tinta separam topo, seções e rodapé, sublinham o título "Outros conteúdos" e contornam o painel do menu do celular. Bordas de 2 px na tinta nos botões, seletores, no botão do menu do celular e nos filetes que abrem a lista de textos e o corpo do Artigo. Fios de 1 px na cor da linha separam itens, abrem a lista de passos e as referências, e dividem os passos entre si. Bordas de 1.5 px na cor da linha nas marcas.

O galão da estola é um módulo de 200 por 168 px (`galao.svg`): duas barras cheias de 7 px nas bordas, duas linhas tracejadas (6 e 4) por dentro, um losango hachurado a 45° com um círculo tracejado e um ponto no centro, e uma cruz curta no alto e no pé de cada módulo. Ele entra como máscara (`mask: url("galao.svg") 0 0 / 100% auto; mask-repeat: no-repeat round`) sobre um fundo do fio, então escala com a largura da estola e cabe num número inteiro de módulos, sem motivo cortado no alto nem no pé. A franja é uma sequência de fios de 3 px a cada 9 px. Fora da estola, o único ornamento é o losango em fio dourado (12 px nas listas e 10 px nas citações, contorno de 2 px, girado 45°). Os ícones são SVG de traço em `currentColor`.

## Components

### Estola (assinatura)
Faixa vertical no tom `--stole`, sem texto e oculta para leitores de tela (`aria-hidden`), em toda página. O galão vem de `galao.svg` como máscara sobre o fio. No computador, 200 px com franja dourada de 44 px no pé; abaixo de 900 px, 44 px colada à borda e sem franja; abaixo de 600 px, 36 px.

### Topo
- **Marca:** só tipografia. "Tom Litúrgico" em Anybody 800 reta e, ao lado, "Paróquia São Sebastião (Gama-DF)" e "Pastoral da Música" em Familjen 600 na tinta. É um link para a página inicial, com o nome acessível "Tom Litúrgico, página inicial". Enquanto o arquivo do logo não chega (RF39), não há símbolo ao lado.
- **Tempo do dia:** uma linha de texto em toda página: "Hoje, 25 de dezembro · Natal", em 1rem na tinta suave, com o nome do tempo em 700 na tinta. Não acompanha a rolagem.
- **Área dos membros:** botão cheio com o ícone de cadeado e violão (`.icone-membros`, 24 px; 26 px no celular) e o texto "Área dos membros". Leva a `/app/entrar`. No celular, o botão tem 44 por 44 px, só com o ícone, e o texto fica para leitores de tela.

### Botões
Retos, de contorno, firmes como etiqueta de tecido.
- **Botão** (`.btn`): fundo transparente, borda de 2 px e texto na cor da tinta, 600 1.0625rem, altura mínima 48 px, padding 12px 22px, ícone de 20 px a 10 px do texto. No hover, fundo da tinta e texto da cor do tecido (0.25 s).
- **Botão cheio** (`.btn.cheio`): o inverso; usado para "Área dos membros", "Filtrar" e "Mandar no WhatsApp". No hover volta ao contorno.
- **Foco:** contorno de 3 px na cor da tinta com 3 px de afastamento, em todo link, botão, seletor e `summary`.

### Menu "Outros conteúdos"
Navegação entre as páginas públicas. Título "Outros conteúdos" em Anybody itálica 700 na tinta suave, sobre um filete de 3 px na tinta; embaixo, uma lista de links, cada um em linha de 48 px com fio de 1 px por baixo, Familjen 600 1.0625rem. Os itens são "O que muda na música no Natal" (o tempo acompanha o dia), "Cada canto tem a sua hora na missa", "Ler textos anteriores", "Fontes e regras de publicação dos textos" e "Compartilhamento dos textos"; nas páginas internas, "Texto mais recente" vem primeiro. O link da página atual leva `aria-current="page"`, peso 800 e sublinhado de 2 px; no hover, sublinhado de 2 px.
- **No computador e no tablet:** a coluna `.sumario` à direita da página (embaixo do conteúdo abaixo de 900 px).
- **No celular** (`details.menu-movel`, até 600 px): botão de 44 por 44 px no canto esquerdo do topo, com borda de 2 px na tinta e o ícone de três linhas; aberto, ele inverte para o fundo da tinta. O painel desce do topo com fundo do tecido e borda de 3 px na tinta, com os mesmos links (o último sem fio). Funciona sem JavaScript; com JavaScript, fecha com Esc ou ao tocar fora.

### Artigo (página inicial)
O Artigo publicado mais recente, inteiro, até 68ch: manchete do Artigo, marcas de Parte, Tempo e data, resumo, corpo aberto por filete de 2 px na tinta, subtítulos, citações com o losango dourado, notas numeradas em sobrescrito (700, sem sublinhado), "Referências" abaixo de um fio de 1 px, os botões "Mandar no WhatsApp" (cheio) e "Ler sobre outro canto", e a licença em Nota. O texto não muda com o tempo do dia.

### Páginas internas
Cada uma abre com o título da página e uma abertura na tinta suave.
- **O que muda na música no tempo** (`musica-no-tempo.html`): três itens com o losango dourado à esquerda, até 52ch, trocados com o tempo do dia.
- **Cada canto tem a sua hora na missa** (`cantos.html`): quatro grupos de ritos; cada parte da missa é um link com o nome em Anybody, a contagem de textos à direita e um fio de 1 px; no hover o nome desliza 8 px (0.35 s).
- **Ler textos anteriores** (`textos.html`): filtros por Parte da missa e Tempo litúrgico e a lista de textos. Com `?canto=`, a página mostra só uma parte da missa, sem filtros: o `h1` passa a ser o nome da parte, uma nota (`.lead`) leva a "Escolher outra parte" ou a todos os textos, e o menu marca "Cada canto tem a sua hora na missa" como atual.
- **Fontes e regras de publicação dos textos** (`fontes.html`): duas `.parte`, os documentos (`.docs`, nome em itálico e descrição na tinta suave, com fio de 1 px) e os três passos de revisão (`.passos`, colunas divididas por fios de 1 px).
- **Compartilhamento dos textos** (`compartilhamento.html`): abertura, botão de contorno "Copiar o link do texto de hoje" com ícone e a imitação da prévia do WhatsApp.

### Seletor de filtro
`select` nativo, reto, borda de 2 px na tinta, fundo do tecido, altura 48 px, largura mínima 220 px (100% abaixo de 900 px), seta desenhada com dois gradientes. Sem JavaScript, o formulário recarrega a página com os filtros; com JavaScript, a lista filtra sem recarregar e uma contagem é anunciada para leitores de tela.

### Listas
- **Lista de textos:** abre com filete de 2 px na tinta; cada item é uma linha com fio de 1 px embaixo, título em Anybody itálica, resumo na tinta suave, data à direita e marcas embaixo. No hover, o título ganha sublinhado de 2 px.
- **Marca** (`.marcas span`, `.meta span`): borda de 1.5 px na cor da linha, padding 3px 10px, Nota 600. Não é botão.

### Aviso de cookies
Barra presa ao pé da tela (`position: fixed`), visível até a pessoa escolher. Fundo na tinta e texto na cor do tecido, invertendo a veste; texto em 1rem, até 62ch, alinhado à coluna. "Aceitar" e "Recusar" são dois `.btn` de mesma largura e mesmo estilo, com borda e texto na cor do tecido; no hover, fundo do tecido e texto da tinta (RF26.1). O foco usa contorno na cor do tecido. Abaixo de 900 px, a barra começa depois da estola. O rodapé tem o botão "Privacidade e cookies" para abrir o aviso de novo.

### Rodapé
Filete de 3 px na tinta acima; links "Ler textos anteriores", "Fontes", "Área dos membros" e o botão "Privacidade e cookies" (sublinhado, como link) em Rótulo 600, com 44 px de altura; embaixo, o texto da licença na tinta suave, até 70ch.

### Só no protótipo (não são componentes do sistema)
- **Faixa "Protótipo"** (`.prototipo`): avisa que os textos são exemplos, com uma versão curta no celular. Sai na produção.
- **Troca de tempo** (`details.demo` e `demo.js`): sete botões (Advento, Natal, Tempo Comum, Quaresma, Quinta Santa, Sexta Santa, Páscoa), `?ver=` na URL e `sessionStorage` entre as páginas; fora do tempo de hoje, o topo diz "Exemplo:" em vez de "Hoje,". Em produção, o tempo vem do servidor. A transição de 0.9 s do fundo e da tinta só se vê nessa demonstração; com movimento reduzido, a troca é direta.
- **Cores da imitação do WhatsApp** (`.zap`): copiam o app para ilustrar o link e não fazem parte da paleta. O quadrado da imagem usa o tom da estola com o losango no fio.
- **Notas de exemplo** (`.zap-nota`): "No protótipo, só o texto do Glória está escrito" em `textos.html` e "O domínio do site ainda não foi definido" em `compartilhamento.html`.

## Do's and Don'ts

### Do:
- **Do** trocar a veste só pelo atributo `data-tempo` no `<html>` e usar as variáveis `--cloth`, `--stole`, `--gold`, `--ink`, `--ink-soft` e `--line` nos componentes.
- **Do** usar a cor de cada dia no Tríduo Pascal: `triduo` (branco) na Quinta-feira Santa e na Vigília Pascal, `triduo-paixao` (vermelho) na Sexta-feira da Paixão.
- **Do** pôr a estola em toda página pública, com 200 px a `clamp(24px, 12.5vw, 180px)` da esquerda (44 px abaixo de 900 px e 36 px abaixo de 600 px, colada à borda), e começar a coluna de texto depois dela.
- **Do** escrever o tempo do dia uma vez, no topo, em texto ("Hoje, 25 de dezembro · Natal").
- **Do** pôr todo título e subtítulo em Anybody itálica, o texto corrido em Familjen Grotesk reta, a marca reta e os nomes em latim retos dentro de um título.
- **Do** deixar a palavra inteira nos títulos (`hyphens: manual; overflow-wrap: normal`, `text-wrap: balance`) e encolher o título da página com a coluna (`9.5cqi`).
- **Do** separar topo, seções e rodapé com filete de 3 px na tinta, itens com fio de 1 px na cor da linha, e abrir a lista de textos e o corpo do Artigo com filete de 2 px na tinta.
- **Do** marcar a página atual no menu "Outros conteúdos" com `aria-current="page"`.
- **Do** manter corpo em 1.125rem ou mais, controles com 44 px ou mais e contraste AA em todas as quatro vestes.
- **Do** manter o aviso de cookies preso ao pé da tela e dar a "Aceitar" e "Recusar" o mesmo tamanho e o mesmo estilo.

### Don't:
- **Don't** usar foto da igreja como fundo nem grade de três cartões; a página não é blog de paróquia.
- **Don't** arredondar cantos nem pôr sombra.
- **Don't** escrever na estola nem pôr nela o nome do tempo; ela é só bordado.
- **Don't** voltar a pôr faixa fixa com o nome do tempo ou marcador de quadrados; o usuário pediu para tirá-los em 25/12/2026.
- **Don't** pintar seções com outra cor litúrgica além da do dia.
- **Don't** usar o fio dourado em texto corrido ou como fundo de bloco.
- **Don't** quebrar palavra nem hifenizar em título ou subtítulo.
- **Don't** pôr franja na estola abaixo de 900 px.
- **Don't** levar para a produção a faixa "Protótipo", a troca de tempo, as notas de exemplo nem as cores da imitação do WhatsApp.
- **Don't** usar tema escuro; o sistema só tem tema claro, e as vestes escuras são o tecido do tempo, não um modo noturno.
