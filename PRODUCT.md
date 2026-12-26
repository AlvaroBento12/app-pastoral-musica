# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Visitante (comunidade paroquial):** fiéis da Paróquia São Sebastião (Gama, Brasília-DF), de todas as idades e com pouca familiaridade com tecnologia. Abrem a Música na Liturgia quase sempre por um link do WhatsApp, no celular, muitas vezes simples e com conexão fraca. O trabalho deles: entender, numa leitura curta, para que serve cada canto da missa.
- **Membro, Coordenador e Admin:** músicos da pastoral com conta aprovada. Na área pública só precisam de um caminho claro para a área restrita (PWA em `/app/`).

## Product Purpose

App da Pastoral da Música (nome provisório): PWA com a Escala mensal, a Música na Liturgia (área pública) e a Biblioteca de músicas. A página inicial do site é a Música na Liturgia: Artigos públicos sobre a função de cada canto, o seu uso na missa e os tempos litúrgicos, apoiados em documentos da Igreja e revisados antes da publicação. Sucesso: o visitante abre o link e entende o texto sem cadastro.

## Positioning

O app conhece o calendário litúrgico: toda página pública mostra o Tempo litúrgico do dia e veste a cor dele (RN14), e a página "O que muda na música" acompanha o tempo. A página inicial mostra, inteiro, o Artigo Publicado mais recente. Cada Artigo cita o trecho numerado do Documento (ex.: IGMR 47–48) com link para a fonte oficial.

## Operating Context

- Links compartilhados no grupo de WhatsApp da pastoral (59 participantes, dez/2026); prévia com título, resumo e imagem (Open Graph).
- Área pública renderizada no servidor com templates do Django, com o mínimo de JavaScript; funciona sem JavaScript, exceto o banner de cookies (ADR 0003, RNF06).
- Área restrita é a PWA em Vue 3, em `/app/`; a tela de entrar é `/app/entrar`.

## Capabilities and Constraints

- Página inicial: o Artigo Publicado mais recente, inteiro, para ler sem outro clique. Decisão do usuário em 25/12/2026: o texto da página inicial não troca com o tempo litúrgico; só a cor e o tempo do dia no topo mudam. A RF24.1 do Documento de Requisitos ainda diz "o Artigo Publicado mais recente desse tempo em destaque" e precisa ser atualizada.
- Menu "Outros conteúdos" (à direita no computador; no celular, atrás de um ícone de três linhas no canto esquerdo do topo), com uma página para cada conteúdo:
  - "O que muda na música" no tempo do dia (o título acompanha o tempo, ex.: "na Páscoa");
  - "Cada canto tem a sua hora na missa": as partes da missa, na ordem da celebração. Escolher uma parte abre só os textos dela, sem os filtros;
  - "Ler textos anteriores": a lista de Artigos com filtros combináveis por Parte da missa e Tempo litúrgico (RF24.2). Sem busca textual na R2;
  - "Fontes e regras de publicação dos textos": os Documentos (RF23.2) e as etapas Escrito, Revisado e Publicado;
  - "Compartilhamento dos textos": como o link chega no WhatsApp e o botão de copiar o link (RF25).
- Banner de cookies com "Aceitar" e "Recusar" do mesmo tamanho e destaque (RF26.1); link "Privacidade e cookies" no rodapé de toda página pública.
- Partes da missa: entrada, ato penitencial, glória, salmo, aclamação, ofertório, santo, cordeiro, comunhão e final.
- Cores dos Tempos litúrgicos: Advento roxo; Natal branco; Quaresma roxo; Tríduo Pascal branco na Quinta-feira Santa e na Vigília Pascal e vermelho na Sexta-feira da Paixão; Páscoa branco; Tempo Comum verde.
- Decisão do usuário em 25/12/2026 ("Dividir por dia"): o Tríduo Pascal usa a cor de cada dia. A RN14 e o Anexo A do Documento de Requisitos ainda dizem "Tríduo Pascal — vermelho" e precisam ser atualizados.
- No topo: o nome "Pastoral da Música – Paróquia São Sebastião" em destaque, o Tempo litúrgico do dia (sem acompanhar a rolagem) e o botão "Área dos membros" (leva a `/app/entrar`; o cadastro só é divulgado aos Membros na R3). No celular, o botão vira um ícone de cadeado com violão no canto direito do topo.
- Uso de IA nos Artigos, como a página de fontes explica (decisão do usuário em 25/12/2026): o músico escreve com apoio de IA, e a IA é usada para pesquisar as informações citadas e os Documentos litúrgicos de onde elas são tiradas; o músico confere, edita e liga cada afirmação a um Documento, e o texto só é publicado depois da revisão humana (ADR 0001).
- Sem página de história da paróquia: o usuário retirou a ideia em 25/12/2026.
- Só tema claro. Nome do produto e ícone em aberto (definidos antes da R3).
- Termos: "Música na Liturgia" (evite "formação"), "Artigo", "Documento", "Citação", "Membro".

## Brand Commitments

- Identidade visual com cores tiradas do logo da paróquia: vermelho, laranja e verde (RF39). O arquivo do logo ainda não está no repositório.
- Mesma identidade visual na área pública e na PWA (guia de estilo comum, ADR 0003).
- Licença dos Artigos: CC BY-NC-SA 4.0, com a atribuição "Pastoral da Música – Paróquia São Sebastião", mostrada na página de cada Artigo.

## Evidence on Hand

- Nenhum Artigo escrito ainda; o protótipo da área pública (`prototipos/pagina-inicial/`) usa Artigos de exemplo, marcados como tal. Só o texto do Glória está escrito por inteiro nele.
- Documentos de referência reais: Sacrosanctum Concilium (cap. VI), Musicam Sacram (1967), IGMR, Estudos 79 da CNBB, Hinário Litúrgico e Diretório da Liturgia.
- Nenhum dado pessoal (nomes, telefones, escalas reais) entra no repositório público.

## Product Principles

1. Ler sem barreira: o Artigo abre direto do link, sem login e sem passos além do banner de cookies.
2. Fonte à vista: toda afirmação litúrgica aponta para o Documento e o trecho que a sustentam.
3. O calendário litúrgico guia: o tempo do dia dá a cor das páginas e o que muda na música.
4. Leve no celular simples: HTML do servidor, pouco JavaScript, legível com conexão fraca.

## Accessibility & Inclusion

WCAG 2.1 AA de contraste; corpo de texto com no mínimo 16 px; áreas de toque de 44 × 44 px; texto alternativo em todas as imagens; funcional com zoom de 200%; toda ação pelo teclado; telas a partir de 360 px sem rolagem horizontal.
