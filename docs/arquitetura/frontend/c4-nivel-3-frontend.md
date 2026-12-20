# Arquitetura C4 — Nível 3 (Componentes do frontend) — App da Pastoral da Música

> Este documento traz o Nível 3 do modelo C4 (Componentes) do App da Pastoral
> da Música, a partir do [Documento de Visão](../../requisitos/documento-de-visao-pastoral.md) (versão 1.1)
> e do [Documento de Requisitos](../../requisitos/documento-de-requisitos-pastoral.md)
> (versão 1.0). Ele abre o container **PWA — Área restrita** do Nível 2
> ([c4-nivel-2-containers.md](../c4-nivel-2-containers.md)) e mostra as telas,
> o estado e os serviços que a formam. O Nível 1 (Contexto) está em
> [c4-nivel-1-contexto.md](../c4-nivel-1-contexto.md), e o Nível 3 do backend,
> que a PWA consome, em [c4-nivel-3-backend.md](../backend/c4-nivel-3-backend.md).
> Os fluxos detalhados do Nível 4 (Code) do frontend estão em
> [c4-nivel-4-frontend.md](c4-nivel-4-frontend.md).
>
> A **área pública** (Música na Liturgia) não faz parte da PWA: é
> renderizada pela Aplicação Django em templates e está no
> [Nível 4 da Música na Liturgia](../backend/c4-nivel-4-musica-na-liturgia.md)
> (ADR 0003). Este documento cobre só a área restrita.
>
> Decisões de arquitetura referenciadas aqui:
> [`docs/adr/0003-area-publica-renderizada-no-servidor.md`](../../adr/0003-area-publica-renderizada-no-servidor.md).
>
> **Contrato com o backend.** Os endpoints citados aqui são os das tabelas
> dos Níveis 4 do backend (`../backend/c4-nivel-4-*.md`). Os nomes finais e
> os códigos de resposta ficam no contrato OpenAPI (Visão 9.2).
>
> A organização das telas, do estado e das rotas ainda não está em nenhuma
> ADR: é uma **proposta deste diagrama**, marcada assim nas notas, e pode
> mudar na implementação. A stack é a da Visão e do Documento de Requisitos
> (1.6): Vue 3, Vite, Pinia, vite-plugin-pwa e ChordSheetJS; o Vue Router é a
> biblioteca de rotas oficial do Vue.
>
> O diagrama abrange as quatro releases. Quando um elemento ou uma relação
> só passa a existir numa release posterior à R1, a release aparece entre
> parênteses — por exemplo, *(R3)*.
>
> O diagrama usa `flowchart` em vez do tipo `C4Component` nativo do Mermaid,
> pelo mesmo motivo dos outros níveis: dar uma **forma geométrica diferente
> a cada tipo de elemento**. A leitura continua sendo C4 (Componentes).

### Legenda de formas (Nível 3)

Mesma legenda dos Níveis 1 e 2 e do Nível 3 do backend. Aqui os componentes
também têm cores diferentes conforme a camada, como no frontend do Bandejão.

| Forma | Tipo de elemento | Exemplo |
|---|---|---|
| ⬭ Oval (estádio) | Pessoa | Membro, Coordenador, Admin |
| ▤ Retângulo de barras duplas | Container (fora do foco, mostrado como vizinho) | Aplicação Django |
| ⬡ Hexágono | Sistema externo | WhatsApp |
| ⛁ Cilindro | Armazenamento no aparelho | IndexedDB, localStorage |
| ▭ Retângulo simples | Componente da PWA — a cor indica a camada | Telas (azul), componentes globais (verde), stores Pinia (laranja), serviços (lilás) |

Para manter cada diagrama abaixo de 20 elementos, o Nível 3 do frontend tem
dois diagramas: **(3a)** telas e navegação e **(3b)** estado e comunicação
com a API.

---

## Nível 3a — Telas e navegação

```mermaid
---
title: Nível 3a — Telas e navegação da PWA do App da Pastoral da Música
---
flowchart TB
  membro(["👤 Membro
Pessoa
Usa a Biblioteca e vê a Escala (R3);
vê as suas missas e avisa faltas (R4)."])
  coordenador(["👤 Coordenador
Pessoa
Monta e publica a Escala,
aprova contas e modera."])
  admin(["👤 Admin
Pessoa
Tudo do Coordenador; cria a Escala
de partida e vê o registro de ações."])

  django[["⚙️ Aplicação Django
Container — Python, Django
API REST e área pública."]]
  whatsapp{{"🌐 WhatsApp
Sistema Externo
App do próprio aparelho."}}

  subgraph pwa["📱 PWA — Área restrita — Vue 3, Vite, vite-plugin-pwa"]
    direction TB
    app["🖼️ App (raiz)
Casca da PWA: cabeçalho, menu
conforme o papel e os avisos globais.
Layout a partir de 360 px (RF39)."]
    router["🧭 Router
Vue Router — rotas com lazy-loading
e guarda de papel (ver Estratégia
de roteamento)."]

    avisoConexao["🧩 AvisoConexao
'Sem conexão — acervo atualizado
em dd/mm às hh:mm' (RF35) (R3)."]
    avisoVersao["🧩 AvisoNovaVersao
Avisa que há uma versão nova
da PWA e recarrega (RF39)."]

    contaViews["🖼️ Telas de Conta
Entrar, Cadastro, Recuperar e
Redefinir senha, Minha conta e
exclusão (RF01, RF03–RF05, RF08)."]
    gestaoViews["🖼️ Telas de Gestão de contas
Contas pendentes, Contas
(desativar e reativar) e Registro
de ações, só do Admin (RF02, RF07, RF41)."]
    montagemViews["🖼️ Telas de Montagem da Escala
Escalas (histórico), Nova escala,
Montagem com prévia do PDF, Equipes,
Datas especiais (RF09–RF18, RF13.1);
Responsáveis e pedidos (RF20) (R4)."]
    consultaViews["🖼️ Telas de Consulta da Escala
Escala publicada do mês (RF19) (R3);
Minhas missas e Avisar falta
(RF37, RF38) (R4)."]
    bibliotecaViews["🖼️ Telas da Biblioteca
Acervo com busca e filtros, Música,
Cadastro de Música e de Cifra com
importação, Favoritas, Itens ocultos
e Histórico de publicações
(RF27–RF28, RF30–RF34) (R3)."]
    leitorView["🖼️ Leitor de Cifra
Cifra aberta: transposição,
simplificação e tamanho da letra
(RF29) (R3)."]
    sugestoesView["🖼️ Sugestões para a missa
Músicas por Parte da missa
e Tempo litúrgico (RF36) (R4)."]
    visitasView["🖼️ Relatório de visitas
Leituras, visitantes únicos e
origens por mês (RF26.3) (R2)."]
  end

  membro -->|"Usa no celular ou no
computador [HTTPS]"| app
  coordenador -->|"Usa no celular ou no
computador [HTTPS]"| app
  admin -->|"Usa no celular ou no
computador [HTTPS]"| app
  app -->|"Monta a tela da rota"| router
  app -->|"Mostra quando
está offline"| avisoConexao
  app -->|"Mostra quando o service
worker baixou outra versão"| avisoVersao
  router --> contaViews
  router --> gestaoViews
  router --> montagemViews
  router --> consultaViews
  router --> bibliotecaViews
  router --> leitorView
  router --> sugestoesView
  router --> visitasView
  bibliotecaViews -->|"Abre a Cifra escolhida"| leitorView
  sugestoesView -->|"Abre a Cifra escolhida"| leitorView
  consultaViews -.->|"Abre a conversa com a mensagem
de falta pronta (R4) [link wa.me]"| whatsapp
  bibliotecaViews -.->|"Abre o Artigo da Parte da missa
na área pública (R3) [link HTTPS]"| django

  classDef person fill:#08427b,stroke:#052e56,color:#fff,font-size:12px
  classDef container fill:#438dd5,stroke:#2e6295,color:#fff,font-size:12px
  classDef external fill:#8b8b8b,stroke:#5c5c5c,color:#fff,font-size:12px
  classDef view fill:#85bbf0,stroke:#5d82a8,color:#082542,font-size:12px
  classDef component fill:#c8e6c9,stroke:#6b9b6e,color:#0d2b0e,font-size:12px
  classDef boundary fill:#ffffff,stroke:#1168bd,stroke-width:2px,color:#1168bd

  class membro,coordenador,admin person
  class django container
  class whatsapp external
  class app,router,contaViews,gestaoViews,montagemViews,consultaViews,bibliotecaViews,leitorView,sugestoesView,visitasView view
  class avisoConexao,avisoVersao component
  class pwa boundary
```

### Notas do diagrama (3a)

- **Cada caixa azul é um grupo de telas, não uma tela.** As telas de cada
  grupo ficam numa pasta própria (`src/features/<grupo>/`), com as suas
  Views e os seus componentes, e cada grupo fala com um app do backend só,
  na mesma divisão do RNF07: Conta e Gestão de contas com o app Contas;
  Montagem e Consulta da Escala com o app Escala (e as Datas especiais, com
  o Calendário); Biblioteca, Leitor e Sugestões com o app Biblioteca; e o
  Relatório de visitas com a Música na Liturgia. *(proposta deste diagrama)*
- **Telas por release.** Na R1, a PWA tem as telas de Conta, de Gestão de
  contas e de Montagem da Escala; na R2, o Relatório de visitas; na R3, a
  Biblioteca, o Leitor e a Escala publicada para os Membros; e na R4, os
  Responsáveis, Minhas missas, Avisar falta e as Sugestões. Até a R3, o
  Membro só vê "Minha conta" e uma mensagem de que as funções dele chegam
  com a Biblioteca (Visão 3.3).
- **O menu muda conforme o papel, mas quem decide é o servidor** (RN12,
  RNF05). O `App` mostra no menu só o que o papel da sessão pode usar, e o
  `Router` não abre uma rota acima do papel (ver Estratégia de roteamento).
  Isso é só conforto: toda permissão é conferida de novo na API.
- **A Montagem da Escala é a tela mais pesada da R1.** Ela mostra as
  tabelas de sábados e de domingos, a Escala fixa da semana, as Missas
  especiais e o Rodapé, com as Células vazias e as trocadas em destaque, a
  busca de Equipes ao digitar (RN09) e o aviso de Datas especiais (RF12.4).
  As tabelas rolam dentro do próprio quadro no celular, sem rolagem
  horizontal na página (RF39). A prévia do PDF abre o PDF gerado pelo
  backend, não um layout feito na PWA, para que a prévia e o oficial sejam o
  mesmo desenho (RF17.1).
- **O Leitor de Cifra é uma tela própria**, aberta a partir do acervo, da
  Música, das Favoritas e das Sugestões. É ali que entra o ChordSheetJS
  (3b), carregado só quando a tela abre.
- **Avisar falta não é uma chamada à API** (RF38, RI08). A tela Minhas
  missas já recebe os contatos do Rodapé de cada missa; o botão "Avisar
  falta" monta a mensagem e abre `https://wa.me/55<DDD><número>?text=...` no
  WhatsApp do aparelho. Com dois ou três contatos, a pessoa escolhe o
  contato antes. Nada volta para o app.
- **O link para o Artigo sai da PWA** (RF33, ADR 0003). Na página da Música,
  "Entenda o canto do ofertório" é um link comum para a área pública, que
  abre fora do escopo da PWA. É navegação do próprio Membro, não uma
  chamada entre containers, por isso a seta é tracejada.
- **Os dois componentes globais ficam na raiz**, porque valem para todas as
  telas: o `AvisoConexao` aparece sempre que o navegador fica offline (R3,
  quando passa a existir o acervo offline), e o `AvisoNovaVersao` aparece
  quando o service worker baixou uma versão nova da PWA (3b).
- **Uma identidade visual para as duas áreas** (RF39, ADR 0003). As cores,
  a tipografia e os espaçamentos vêm do guia de estilo comum, guardados em
  variáveis CSS usadas também pelos templates da área pública. Os
  componentes visuais básicos (botões, campos, tabelas, avisos) ficam numa
  pasta compartilhada (`src/ui/`) e não foram desenhados, porque todas as
  telas os usam.

## Nível 3b — Estado e comunicação com a API

```mermaid
---
title: Nível 3b — Estado e comunicação com a API da PWA do App da Pastoral da Música
---
flowchart TB
  subgraph pwa["📱 PWA — Área restrita"]
    direction TB
    subgraph origem["Telas (Nível 3a)"]
      direction LR
      contaViews["🖼️ Telas de Conta
e de Gestão de contas"]
      escalaViews["🖼️ Telas de Montagem
e de Consulta da Escala"]
      bibliotecaViews["🖼️ Telas da Biblioteca
e Sugestões (R3, R4)"]
      leitorView["🖼️ Leitor de Cifra (R3)"]
      visitasView["🖼️ Relatório de visitas (R2)"]
    end

    subgraph stores["Estado — Pinia"]
      direction LR
      sessaoStore["📦 sessaoStore
Nome, e-mail e papel, lidos de
GET /api/sessao/. Sem token."]
      contasStore["📦 contasStore
Contas pendentes, contas
e registro de ações."]
      escalaStore["📦 escalaStore
Escala aberta com a versão,
Equipes e Datas especiais."]
      bibliotecaStore["📦 bibliotecaStore
Busca, Música aberta,
moderação e Sugestões (R3)."]
      acervoStore["📦 acervoOfflineStore
Pacote do acervo e a sua
versão (ETag) (R3)."]
      preferenciasStore["📦 preferenciasCifraStore
Tom, simplificação e tamanho
por Cifra (R3)."]
      visitasStore["📦 visitasStore
Relatório do mês (R2)."]
    end

    motorCifra["🎼 motorCifra
ChordSheetJS — lê o ChordPro,
transpõe (RN17) e simplifica
(RN16) (R3)."]
    apiClient["🔌 apiClient
fetch com o cookie de sessão e o
cabeçalho CSRF; traduz os erros."]
    sw["⚙️ Service Worker
vite-plugin-pwa (Workbox) — guarda
os arquivos da PWA; escopo só da
área restrita (ADR 0003)."]
  end

  indexeddb[("🗄️ IndexedDB
do navegador")]
  localstorage[("🗄️ localStorage
do navegador")]
  django[["⚙️ Aplicação Django
Container — API REST"]]

  contaViews --> sessaoStore
  contaViews --> contasStore
  escalaViews --> escalaStore
  bibliotecaViews --> bibliotecaStore
  bibliotecaViews --> acervoStore
  leitorView --> acervoStore
  leitorView --> preferenciasStore
  leitorView --> motorCifra
  visitasView --> visitasStore

  sessaoStore -->|"Apaga o acervo
ao sair (RF03.4)"| acervoStore
  acervoStore -.->|"Guarda Músicas, Cifras
e Favoritas em texto"| indexeddb
  preferenciasStore -.->|"Lembra as escolhas
no aparelho (RF29.3)"| localstorage

  sessaoStore --> apiClient
  contasStore --> apiClient
  escalaStore --> apiClient
  bibliotecaStore --> apiClient
  acervoStore --> apiClient
  visitasStore --> apiClient
  apiClient -->|"Chama a API REST e baixa
o PDF [HTTPS/JSON + cookie]"| django

  classDef view fill:#85bbf0,stroke:#5d82a8,color:#082542,font-size:12px
  classDef store fill:#ffe0b2,stroke:#b8781f,color:#3d2400,font-size:12px
  classDef service fill:#d1c4e9,stroke:#6a4ea8,color:#241a3d,font-size:12px
  classDef database fill:#438dd5,stroke:#2e6295,color:#fff,font-size:12px
  classDef container fill:#438dd5,stroke:#2e6295,color:#fff,font-size:12px
  classDef boundary fill:#ffffff,stroke:#1168bd,stroke-width:2px,color:#1168bd
  classDef innerboundary fill:#ffffff,stroke:#438dd5,stroke-width:1.5px,color:#2e6295

  class contaViews,escalaViews,bibliotecaViews,leitorView,visitasView view
  class sessaoStore,contasStore,escalaStore,bibliotecaStore,acervoStore,preferenciasStore,visitasStore store
  class motorCifra,apiClient,sw service
  class indexeddb,localstorage database
  class django container
  class pwa boundary
  class origem,stores innerboundary
```

### Notas do diagrama (3b)

- **Nenhuma tela chama a API diretamente.** Toda chamada passa por uma
  store e, dali, pelo `apiClient`, que é a única peça da PWA que conhece a
  rede. É o reflexo, no frontend, da divisão por app do backend (RNF07):
  cada store fala com um app só, com exceção da `escalaStore`, que também
  mantém as Datas especiais do Calendário (RF13.1).
- **Sessão por cookie, sem token.** A sessão é a do Django, em cookie
  `HttpOnly`, `Secure` e `SameSite` (RNF05, [Nível 4 de Contas](../backend/c4-nivel-4-contas.md));
  a PWA nunca vê nem guarda um token. Ao abrir, a `sessaoStore` chama `GET
  /api/sessao/` para saber quem está logado e com que papel; só isso fica em
  memória.
- **`apiClient` envia o cabeçalho CSRF e traduz os erros.** Toda chamada que
  muda dados leva o cabeçalho `X-CSRFToken`, lido do cookie `csrftoken` do
  Django. As respostas de erro viram mensagens em português (RNF09):
  - **401** (sessão encerrada, por exemplo depois de uma desativação ou de
    uma troca de senha): a `sessaoStore` limpa o estado, apaga o acervo
    offline e leva à tela de entrar;
  - **403**: "Você não tem permissão para esta ação";
  - **409** na Escala: "Esta Escala foi alterada por outra pessoa.
    Recarregue para ver a versão atual." (RF14.2);
  - **400**: os erros de cada campo, mostrados no formulário;
  - **429**: o aviso de muitas tentativas (login, cadastro e redefinição,
    Anexo A).
  Os códigos são uma **proposta deste diagrama** e precisam ser fixados no
  contrato OpenAPI, junto com os erros dos Níveis 4 do backend.
- **A `escalaStore` guarda a versão da Escala aberta** e a devolve a cada
  salvamento, que é o que permite ao backend recusar a edição feita sobre
  uma versão desatualizada (RF14.2, [Nível 4 da Escala](../backend/c4-nivel-4-escala.md), 4c).
  Depois de um 409, a store não tenta de novo sozinha: a pessoa recarrega e
  vê a troca da outra.
- **O PDF chega como arquivo.** A prévia e o PDF oficial são baixados pelo
  `apiClient` como `Blob`; a prévia abre numa aba nova e o oficial é salvo
  no aparelho. Abrir numa aba, e não dentro da página, evita o problema do
  Safari do iOS com PDF embutido. "Publicar e baixar PDF" chama a publicação
  e, em seguida, o download (RF17.2).
- **Acervo offline** (RF35, R3). A `acervoOfflineStore` baixa o pacote de
  `GET /api/acervo/` ao abrir a PWA com internet e guarda no IndexedDB as
  Músicas, as Cifras e as Favoritas, em texto, com a data da atualização.
  Nas aberturas seguintes, envia a versão que já tem (`If-None-Match`); se
  nada mudou, o backend responde 304 e nada é baixado
  ([Nível 4 da Biblioteca](../backend/c4-nivel-4-biblioteca.md), 4d). Sem
  internet, a busca, as Favoritas e o Leitor usam o pacote guardado. A busca
  offline é feita na PWA, sobre o pacote, ignorando acentos e maiúsculas;
  não tem a redução de plurais do full-text search do PostgreSQL, que só
  vale online. *(proposta deste diagrama)*
- **O acervo é apagado ao sair da conta** (RF03.4). A `sessaoStore` pede à
  `acervoOfflineStore` que apague o IndexedDB no "Sair" e em qualquer 401. As
  preferências de cada Cifra (`localStorage`) também são apagadas, porque
  dizem quais Cifras a pessoa abriu.
- **Cadastrar e editar só com internet** (RF35). As telas de cadastro e de
  edição conferem `navigator.onLine` e mostram "Disponível só com internet";
  a PWA não guarda alterações para enviar depois.
- **`motorCifra` concentra a leitura da Cifra** (RF29, R3). É um módulo de
  funções puras sobre o ChordSheetJS: lê o ChordPro, transpõe em semitons
  com a grafia do tom de destino (sustenidos ou bemóis, RN17, baixo das
  inversões junto) e depois simplifica (RN16). A simplificação da tabela da
  RN16 é escrita no próprio projeto, sobre os acordes já lidos pelo
  ChordSheetJS. A transposição e a simplificação são módulos críticos do
  RNF07 no frontend e têm testes próprios. O tom, a simplificação e o
  tamanho escolhidos ficam só no aparelho, na `preferenciasCifraStore`; a
  Cifra guardada no servidor não muda.
- **O Service Worker guarda só a PWA** (ADR 0003). O vite-plugin-pwa gera um
  service worker que guarda em cache os arquivos do build (HTML, JS, CSS,
  ícones), para que a PWA abra sem internet. O escopo fica restrito ao
  caminho da área restrita, e o service worker não guarda as respostas da
  API (o acervo fica no IndexedDB) nem as páginas da área pública. Quando
  há uma versão nova, ele avisa o `AvisoNovaVersao` (3a), e a troca é feita
  quando a pessoa aceita, para não recarregar no meio da montagem de uma
  Escala.
- **A PWA é instalável** (RF39): o vite-plugin-pwa também gera o manifest
  com o nome, o ícone e as cores do produto, que ainda serão definidos antes
  da R3.

## Estratégia de roteamento

A PWA é servida num caminho próprio, separado da área pública, da API e do
Django Admin, para que o escopo do service worker fique só na área restrita
(ADR 0003). A proposta é `/app/`: a área pública fica em `/`, a API em
`/api/` e o Django Admin em `/admin/`. O Caddy serve os arquivos do build em
`/app/` e devolve o `index.html` para as rotas internas. *(proposta deste
diagrama; o caminho final depende da configuração do Caddy)*

- **Rotas nomeadas e com lazy-loading** (`component: () => import(...)`):
  cada grupo de telas é um pedaço separado do build. O ChordSheetJS só é
  baixado com a Biblioteca, e as telas da Escala, que o Membro só vê na R3,
  não pesam para ele.
- **`meta.papel` em cada rota**: o papel mínimo para abrir a rota. A guarda
  do Router (`beforeEach`) espera a `sessaoStore` saber quem está logado e
  então leva à tela de entrar quem não tem sessão, ou à tela inicial do papel
  quem tem um papel abaixo do pedido. É só conforto: a API confere de novo.
- **`meta.title` em cada rota**, para o título da aba ("<título> · Pastoral
  da Música", até o nome do produto ser definido).

| Rota | Telas | Acesso | Release |
|---|---|---|---|
| `/app/` | — (redireciona) | Logado | R1 |
| `/app/entrar`, `/app/cadastro`, `/app/recuperar-senha`, `/app/redefinir-senha` | Telas de Conta | Público | R1 |
| `/app/minha-conta` | Telas de Conta | Logado | R1 |
| `/app/contas/pendentes`, `/app/contas` | Telas de Gestão de contas | Coordenador | R1 |
| `/app/registro-de-acoes` | Telas de Gestão de contas | Admin | R1 |
| `/app/escalas`, `/app/escalas/nova`, `/app/escalas/:id` | Telas de Montagem da Escala | Coordenador | R1 |
| `/app/equipes`, `/app/datas-especiais` | Telas de Montagem da Escala | Coordenador | R1 |
| `/app/equipes/sem-responsavel`, `/app/pedidos-de-desativacao` | Telas de Montagem da Escala | Coordenador | R4 |
| `/app/visitas` | Relatório de visitas | Coordenador | R2 |
| `/app/escala` | Telas de Consulta da Escala | Membro | R3 |
| `/app/biblioteca`, `/app/musicas/:id`, `/app/musicas/nova`, `/app/musicas/:id/cifras/nova`, `/app/favoritas` | Telas da Biblioteca | Membro | R3 |
| `/app/itens-ocultos`, `/app/historico-de-publicacoes` | Telas da Biblioteca | Coordenador | R3 |
| `/app/cifras/:id` | Leitor de Cifra | Membro | R3 |
| `/app/minhas-missas` | Telas de Consulta da Escala | Membro | R4 |
| `/app/sugestoes` | Sugestões para a missa | Membro | R4 |
| `/app/:pathMatch(.*)*` | Página não encontrada | Público | R1 |

- **A tela inicial depende do papel**: `/app/` leva o Coordenador e o
  Admin a `/app/escalas`, e o Membro à Biblioteca (a partir da R3) ou a
  "Minha conta" (antes dela).
- **`/app/redefinir-senha` lê o `uid` e o `token` da query string**, que vêm
  no link do e-mail de redefinição (RF04.2).
- **A Escala de partida usa a rota da Montagem** (`/app/escalas/:id`), aberta
  pelo Admin pela opção "Escala de partida" de `/app/escalas`, que só aparece
  enquanto não há nenhuma Escala (RF10).

## Estratégia de gerenciamento de estado

**Pinia**, com uma store por responsabilidade, na mesma divisão dos apps do
backend. O critério é o do frontend do Bandejão: **só fica no aparelho o que
os requisitos pedem que sobreviva a um recarregamento**; o resto fica em
memória ou no servidor. *(proposta deste diagrama)*

| Store | Responsabilidade | Persistência |
|---|---|---|
| `sessaoStore` | Conta logada (nome, e-mail, papel), entrar, sair, cadastro e redefinição de senha | Em memória; a sessão é o cookie do Django |
| `contasStore` | Contas pendentes, aprovar e recusar, contas, desativar e reativar, registro de ações | Em memória |
| `escalaStore` | Escalas, Escala aberta com a `versao`, Células, Missas especiais, Rodapé, Nomes litúrgicos, avisos de Datas especiais, Equipes, Datas especiais, Responsáveis (R4), Minhas missas (R4) | Em memória |
| `bibliotecaStore` | Busca e filtros, Música aberta, cadastro e importação de Cifra, Favoritas, moderação, Histórico de publicações, Eventos, Sugestões (R4) | Em memória |
| `acervoOfflineStore` | Pacote do acervo para leitura sem internet, com a versão e a data da atualização (R3) | IndexedDB; apagado ao sair |
| `preferenciasCifraStore` | Tom, simplificação e tamanho da letra escolhidos em cada Cifra (R3) | `localStorage`; apagado ao sair |
| `visitasStore` | Relatório de visitas do mês (R2) | Em memória |

Nenhuma store guarda senha, token, telefone do Rodapé ou Nome de pessoa no
aparelho: esses dados só existem em memória, enquanto a tela está aberta
(RNF08.2).

## Rastreabilidade — componentes × requisitos

| Componente | Requisitos atendidos | Nível 4? |
|---|---|---|
| `App` (raiz) | RF39, RN12 | — |
| `Router` | RN12, RNF05, RI04 | — |
| `AvisoConexao` | RF35 | — |
| `AvisoNovaVersao` | RF39 | — |
| Telas de Conta | RF01, RF03, RF04, RF05, RF08, RNF08.1 | — |
| Telas de Gestão de contas | RF02, RF07, RF41 | — |
| Telas de Montagem da Escala | RF09–RF18, RF13.1, RF20, RN01–RN04, RN08, RN09, RN19 | ✅ 4a, 4b |
| Telas de Consulta da Escala | RF19, RF37, RF38, RI08 | ✅ 4f |
| Telas da Biblioteca | RF27, RF28, RF30–RF34, RN20, RN22 | ✅ 4c |
| Leitor de Cifra | RF29 | ✅ 4e |
| Sugestões para a missa | RF36, RN18 | — |
| Relatório de visitas | RF26.3 | — |
| `sessaoStore` | RF03, RF04, RNF05 | ✅ 4d |
| `contasStore` | RF02, RF07, RF41 | — |
| `escalaStore` | RF09–RF20, RF37 | ✅ 4a, 4b, 4f |
| `bibliotecaStore` | RF27, RF28, RF30–RF34, RF36 | ✅ 4c |
| `acervoOfflineStore` | RF35, RF03.4 | ✅ 4d, 4e |
| `preferenciasCifraStore` | RF29.3 | ✅ 4e |
| `visitasStore` | RF26.3 | — |
| `motorCifra` | RF29.1, RF29.2, RN16, RN17 | ✅ 4c, 4e |
| `simplificadorAcorde` | RF29.2, RN16 | ✅ 4e |
| `apiClient` | RNF05, RNF09, RF14.2 | ✅ 4a–4d |
| Service Worker | RF39, RF35, ADR 0003 | — |
| `avisoFalta` | RF38, RI08, RNF08.2 | ✅ 4f |

## Notas gerais

- Estes diagramas são uma **proposta de decomposição inicial**, não uma
  decisão de arquitetura registrada. Ajuste-os se a implementação, feita
  com TDD (RNF07), mostrar um desenho melhor.
- **Nível 4 do frontend** ([c4-nivel-4-frontend.md](c4-nivel-4-frontend.md)):
  montagem da Escala com a edição simultânea (4a), prévia, publicação e PDF
  (4b), cadastro de Cifra com a importação (4c), acervo offline e saída da
  conta (4d), Leitor de Cifra (4e) e Avisar falta (4f).
