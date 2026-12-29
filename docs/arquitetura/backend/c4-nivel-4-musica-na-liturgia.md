# Arquitetura C4 — Nível 4 (Música na Liturgia) — App da Pastoral da Música

> Detalha, em diagrama de classes, o app **Música na Liturgia**, desenhado no
> [Nível 3 do backend](c4-nivel-3-backend.md): o componente **Artigos e
> Documentos** e o módulo **Contador de Visitas**. Cobre o Épico 3 inteiro,
> todo da R2 — ciclo de vida do Artigo (RF21, RN13), conteúdo e página do
> Artigo (RF22), Documentos e Citações (RF23), navegação pública (RF24),
> prévia de links no WhatsApp (RF25) e contador de visitas com consentimento
> (RF26, RN21).
>
> É o único app que responde em **HTML**, com templates do Django e o mínimo
> de JavaScript (ADR 0003). A escrita dos Artigos é só pelo Django Admin
> (ADR 0001); a API REST deste app tem um endpoint só, o relatório de
> visitas.
>
> Este app chama o **Calendário** para saber o Tempo litúrgico do dia
> (`TempoLiturgicoService`, 4b; ver o [Nível 4 do Calendário](c4-nivel-4-calendario.md))
> e importa dele os enums `ParteDaMissa` e `TempoLiturgico`. É chamado pela
> **Biblioteca**, que pede os Artigos Publicados de uma Parte da missa
> (`ArtigosPublicadosQuery.daParte`, 4b, RF33; ver o
> [Nível 4 da Biblioteca](c4-nivel-4-biblioteca.md)).
>
> **Páginas e endpoints deste app:**
>
> | Endereço | Acesso | View |
> |---|---|---|
> | `GET /` | Público | `PaginaInicialView` |
> | `GET /artigos/?parte=&tempo=` | Público | `ListaArtigosView` |
> | `GET /artigos/{slug}/` | Público | `ArtigoView` |
> | `GET /previa/{token}/` | Público, com o link | `PreviaArtigoView` |
> | `GET /documentos/` | Público | `DocumentosView` |
> | `GET /privacidade/` | Público | `PrivacidadeView` |
> | `POST /privacidade/cookies/` | Público | `ConsentimentoView` |
> | `GET /api/visitas/?mes=` | Coordenador | `RelatorioVisitasView` |
> | `/admin/` (Artigos, Documentos) | Admin | `ArtigoAdmin`, `DocumentoAdmin` |

Há três diagramas: **4a** ciclo de vida do Artigo, **4b** área pública e
**4c** contador de visitas. Cada diagrama tem no máximo 20 elementos e um
título próprio, seguindo a skill c4-architecture; classes compartilhadas
(como `Artigo` e `VersaoArtigo`) aparecem em mais de um diagrama.

## Nível 4a — Ciclo de vida do Artigo

```mermaid
---
title: "Nível 4a — Música na Liturgia: ciclo de vida do Artigo"
---
classDiagram
  class ArtigoAdmin {
    <<Django Admin>>
    +enviarParaRevisao(request, queryset) void
    +devolverParaRascunho(request, queryset) void
    +publicar(request, queryset) void
    +abrirNovaVersao(request, queryset) void
    +tirarDoAr(request, queryset) void
  }
  class CicloDeVidaArtigoService {
    +enviarParaRevisao(artigo: Artigo) Artigo
    +devolverParaRascunho(artigo: Artigo) Artigo
    +publicar(artigo: Artigo, revisorNome: str, revisadoEm: date) Artigo
    +corrigirPublicado(artigo: Artigo, campos: dict) Artigo
    +abrirNovaVersao(artigo: Artigo) Artigo
    +tirarDoAr(artigo: Artigo) Artigo
  }
  class TransicaoInvalidaError
  class RevisaoNaoRegistradaError
  class TokenPreviaGenerator {
    +gerar() str
  }
  class VersaoArtigoValidator {
    +validar(versao: VersaoArtigo) void
  }
  class ConteudoInvalidoError
  class Artigo {
    +id: int
    +slug: str
    +estado: EstadoArtigo
    +publicada: VersaoArtigo
    +emTrabalho: VersaoArtigo
    +publicadoEm: datetime
    +atualizadoEm: datetime
  }
  class EstadoArtigo {
    <<enumeration>>
    RASCUNHO
    EM_REVISAO
    PUBLICADO
  }
  class VersaoArtigo {
    +id: int
    +titulo: str
    +resumo: str
    +corpoMarkdown: str
    +imagemCapa: ImageField
    +textoAlternativo: str
    +partes: list~ParteDaMissa~
    +tempos: list~TempoLiturgico~
    +tokenPrevia: str
    +revisorNome: str
    +revisadoEm: date
  }
  class Citacao {
    +versaoId: int
    +numero: int
    +documentoId: int
    +trecho: str
    +link: str
  }
  class Documento {
    +id: int
    +nome: str
    +autor: str
    +linkOficial: str
  }
  class DocumentoAdmin {
    <<Django Admin>>
  }
  class ParametrosArtigosConfig {
    +tamanho_maximo_resumo: int = 200
    +tamanho_maximo_capa: int = 2 MB
    +formatos_capa: list = JPEG, PNG, WebP
  }

  ArtigoAdmin --> CicloDeVidaArtigoService : ações do Admin
  CicloDeVidaArtigoService ..> TransicaoInvalidaError : lança fora da RN13
  CicloDeVidaArtigoService ..> RevisaoNaoRegistradaError : lança sem Revisor e data
  CicloDeVidaArtigoService --> TokenPreviaGenerator : gera o Link de prévia
  CicloDeVidaArtigoService --> VersaoArtigoValidator : valida antes da revisão
  VersaoArtigoValidator ..> ConteudoInvalidoError : lança se faltar campo ou a capa for inválida
  VersaoArtigoValidator ..> ParametrosArtigosConfig : lê os limites
  CicloDeVidaArtigoService ..> Artigo : muda o estado
  Artigo --> EstadoArtigo : tem
  Artigo --> VersaoArtigo : publicada (0..1)
  Artigo --> VersaoArtigo : emTrabalho (0..1)
  VersaoArtigo "1" *-- "many" Citacao
  Citacao --> Documento : cita (FK)
  DocumentoAdmin ..> Documento : mantém
```

### Notas do diagrama (4a)

- **O Artigo separa a versão publicada da versão em trabalho.** `Artigo`
  guarda o endereço (`slug`) e o estado; o conteúdo fica em `VersaoArtigo`,
  com duas referências: `publicada`, a que está no ar, e `emTrabalho`, a que
  está em Rascunho ou Em revisão. Isso cobre todos os casos da RN13 sem
  copiar campos: *(proposta deste diagrama)*
  - **Rascunho:** só `emTrabalho`; nada no ar.
  - **Em revisão:** `emTrabalho` com `tokenPrevia`.
  - **Publicado:** só `publicada`.
  - **Publicado com nova versão Em revisão** (RF21.4): `publicada` continua
    no ar e `emTrabalho` tem o seu próprio Link de prévia; ao ser aprovada,
    a nova versão passa a `publicada`.
  - **Tirar do ar** (RF21.5): a `publicada` volta a ser `emTrabalho`, o
    estado volta a Rascunho, e o endereço mostra "Este texto não está
    disponível no momento".
- **`CicloDeVidaArtigoService` é o único que muda o estado** (RN13). As
  ações do `ArtigoAdmin` chamam o serviço, e o formulário do Django Admin não
  deixa editar o campo `estado` direto. Uma transição fora da RN13 lança
  `TransicaoInvalidaError`.
- **Publicar exige o Revisor e a data** (RF21.2, RI05). Sem os dois,
  `RevisaoNaoRegistradaError`. O nome do Revisor fica só no registro interno
  e nunca aparece na área pública (RI11).
- **O Link de prévia é um token aleatório** (`secrets.token_urlsafe(32)`),
  difícil de adivinhar (RF21.1, RNF05). Ele é gerado na passagem para Em
  revisão e apagado quando a versão é publicada ou volta para Rascunho; a
  partir daí, `/previa/{token}/` responde 404 (ADR 0001).
- **A correção pequena não passa por revisão** (RF21.3): o Admin edita a
  `publicada` direto, e `atualizadoEm` mostra "Atualizado em" na página.
- **`VersaoArtigoValidator` aplica o RF22.1 e o RF22.3**: título, endereço,
  resumo de até 200 caracteres e corpo obrigatórios; capa opcional em JPEG,
  PNG ou WebP de até 2 MB, com texto alternativo obrigatório quando há capa.
  O formato da imagem é conferido pelo conteúdo do arquivo (Pillow), não só
  pela extensão. Partes da missa e Tempos litúrgicos aceitam zero ou mais
  valores (`ArrayField` do PostgreSQL).
- **As Citações pertencem à versão**, não ao Artigo: uma nova versão pode
  corrigir uma Citação sem mudar a publicada. Cada uma tem o número da marca
  no texto, o Documento, o trecho e o link — o da página exata ou, na falta
  dele, o do Documento (RF23.1). O Revisor confere cada uma pela prévia
  (ADR 0001).
- **As imagens de capa** ficam no volume de mídia da VM e são servidas pelo
  Caddy. São públicas só as das versões publicadas (ADR 0004). O volume de
  mídia entra no backup diário junto com o banco (ADR 0005).

## Nível 4b — Área pública

```mermaid
---
title: "Nível 4b — Música na Liturgia: área pública"
---
classDiagram
  class PaginaInicialView {
    +get(request) HttpResponse
  }
  class ListaArtigosView {
    +get(request, parte: str, tempo: str) HttpResponse
  }
  class ArtigoView {
    +get(request, slug: str) HttpResponse
  }
  class PreviaArtigoView {
    +get(request, token: str) HttpResponse
  }
  class DocumentosView {
    +get(request) HttpResponse
  }
  class PrivacidadeView {
    +get(request) HttpResponse
  }
  class ArtigosPublicadosQuery {
    +listar(parte: ParteDaMissa, tempo: TempoLiturgico) list~Artigo~
    +porSlug(slug: str) Artigo
    +maisRecenteDoTempo(tempo: TempoLiturgico) Artigo
    +daParte(partes: list~ParteDaMissa~) list~Artigo~
    +queCitam(documento: Documento) list~Artigo~
  }
  class PaginaArtigoBuilder {
    +montar(versao: VersaoArtigo, previa: bool) PaginaArtigo
  }
  class MarkdownRenderer {
    +renderizar(markdown: str, citacoes: list~Citacao~) str
  }
  class OpenGraphBuilder {
    +marcacoes(versao: VersaoArtigo, previa: bool) dict
  }
  class PaginaArtigo {
    +titulo: str
    +html: str
    +referencias: list~Citacao~
    +openGraph: dict
    +atualizadoEm: datetime
  }
  class Artigo {
    +slug: str
    +estado: EstadoArtigo
    +publicada: VersaoArtigo
  }
  class VersaoArtigo {
    +titulo: str
    +resumo: str
    +corpoMarkdown: str
    +imagemCapa: ImageField
  }
  class Documento {
    +nome: str
    +autor: str
    +linkOficial: str
  }
  class TempoLiturgicoService {
    <<App Calendário>>
    +tempoDoDia(data: date) TempoDoDia
  }
  class ContadorVisitasService {
    <<Contador de Visitas>>
    +registrarLeitura(request, artigo: Artigo) void
  }

  PaginaInicialView --> TempoLiturgicoService : Tempo litúrgico de hoje
  PaginaInicialView --> ArtigosPublicadosQuery : mais recente do tempo
  ListaArtigosView --> ArtigosPublicadosQuery : listar() com filtros
  ArtigoView --> ArtigosPublicadosQuery : porSlug()
  ArtigoView --> PaginaArtigoBuilder : monta a página
  ArtigoView --> ContadorVisitasService : conta a leitura
  PreviaArtigoView --> PaginaArtigoBuilder : monta como publicada, sem contar
  PaginaArtigoBuilder --> MarkdownRenderer : converte e sanitiza
  PaginaArtigoBuilder --> OpenGraphBuilder : marcações da prévia de link
  PaginaArtigoBuilder --> PaginaArtigo : produz
  DocumentosView ..> Documento : lista
  DocumentosView --> ArtigosPublicadosQuery : queCitam()
  ArtigosPublicadosQuery ..> Artigo : só PUBLICADO
  Artigo --> VersaoArtigo : publicada
```

### Notas do diagrama (4b)

- **`ArtigosPublicadosQuery` é a única porta de leitura dos Artigos** (RN13).
  Toda consulta pública — lista, filtros, página, Documentos e os links da
  Biblioteca (RF33) — passa por ela, e ela só devolve Artigos `PUBLICADO`,
  lendo a `publicada`. Assim, um texto em Rascunho ou Em revisão não chega à
  área pública por nenhum caminho. A Biblioteca chama `daParte`, que devolve
  os Artigos classificados com alguma das Partes da missa da Música.
- **A Prévia usa o mesmo construtor da página** (RF21.1): o
  `PreviaArtigoView` procura a `VersaoArtigo` pelo `tokenPrevia` e chama o
  `PaginaArtigoBuilder` com `previa = True`, para que o Revisor veja o
  Artigo exatamente como ficará. A Prévia não conta visita (RN21).
- **`MarkdownRenderer` converte e sanitiza** (RF22.2, RNF05). O Markdown vira
  HTML, e depois uma lista branca de tags e atributos remove qualquer HTML
  ou script que não seja permitido. As marcas de Citação no texto viram
  números com link para a seção "Referências", montada a partir das
  `Citacao` da versão (RF23.1). A biblioteca de Markdown e a de sanitização
  ficam para a implementação.
- **`OpenGraphBuilder` monta a prévia do WhatsApp** (RF25, ADR 0003): título,
  resumo e imagem de capa (ou a imagem padrão), no HTML entregue pelo
  servidor, sem JavaScript. No Link de prévia, as marcações levam `noindex`
  e não mostram a capa.
- **As páginas públicas pedem o Tempo litúrgico de hoje ao Calendário**
  (RF24.1): o nome e a cor do dia. A página inicial mostra, inteiro, o Artigo
  Publicado mais recente, qualquer que seja o tempo dele. No Tríduo, o nome é
  "Tríduo Pascal" e a cor é a de cada dia (RN14).
- **Os filtros da lista são combináveis** (RF24.2): `parte` e `tempo` vêm na
  query string, e a lista funciona com o JavaScript desativado (RNF06).
- **Página de Documentos** (RF23.2): cada Documento com nome, autor e link
  oficial, e os Artigos Publicados que o citam.
- **O cache do service worker não chega aqui** (ADR 0003): as páginas desta
  área são servidas fora do escopo da PWA.

## Nível 4c — Contador de visitas

```mermaid
---
title: "Nível 4c — Música na Liturgia: contador de visitas"
---
classDiagram
  class ConsentimentoView {
    +post(request) HttpResponse
  }
  class ConsentimentoCookies {
    +escolha(request) Escolha
    +gravar(response, escolha: Escolha) void
  }
  class Escolha {
    <<enumeration>>
    NAO_RESPONDEU
    ACEITO
    RECUSADO
  }
  class ContadorVisitasService {
    +registrarLeitura(request, artigo: Artigo) void
  }
  class DetectorRobos {
    +ehRobo(userAgent: str) bool
  }
  class OrigemResolver {
    +origem(referer: str) str
  }
  class IdentificadorVisitante {
    +lerOuCriar(request, response) str
  }
  class MarcaVisitaDoDia {
    +hash: str
    +dia: date
  }
  class ContagemVisitas {
    +artigoId: int
    +dia: date
    +origem: str
    +leituras: int
    +visitantesUnicos: int
  }
  class LimparMarcasCommand {
    +handle() void
  }
  class RelatorioVisitasView {
    +get(request, mes: str) Response
  }
  class RelatorioVisitasService {
    +doMes(mes: int, ano: int) RelatorioMes
  }
  class RelatorioMes {
    +artigos: list~LinhaArtigo~
    +origens: list~LinhaOrigem~
  }
  class EhCoordenador {
    <<App Contas>>
    +has_permission(request, view) bool
  }
  class ParametrosArtigosConfig {
    +validade_cookie_visitas: timedelta = 12 meses
    +validade_escolha_banner: timedelta = 12 meses
  }

  ConsentimentoView --> ConsentimentoCookies : grava a escolha
  ConsentimentoCookies --> Escolha : tem
  ContadorVisitasService --> DetectorRobos : ignora robôs
  ContadorVisitasService --> ConsentimentoCookies : confere se aceitou
  ContadorVisitasService --> IdentificadorVisitante : só com ACEITO
  ContadorVisitasService --> OrigemResolver : domínio ou direto
  ContadorVisitasService --> MarcaVisitaDoDia : visitante já contado hoje?
  ContadorVisitasService --> ContagemVisitas : soma a leitura
  LimparMarcasCommand ..> MarcaVisitaDoDia : apaga as de dias anteriores
  RelatorioVisitasView --> EhCoordenador : Coordenador ou Admin
  RelatorioVisitasView --> RelatorioVisitasService : doMes()
  RelatorioVisitasService ..> ContagemVisitas : soma por Artigo e origem
  RelatorioVisitasService --> RelatorioMes : produz
  ConsentimentoCookies ..> ParametrosArtigosConfig : lê as validades
```

### Notas do diagrama (4c)

- **Dois cookies, com regras diferentes** (RF26.1, RNF08.5). O cookie da
  escolha do banner guarda só "aceito" ou "recusado", por 12 meses, para o
  banner não voltar; é o mínimo para cumprir a escolha da pessoa. O cookie de
  visitas, com um identificador aleatório (`uuid4`), só é gravado depois de
  "Aceitar", também por 12 meses. "Recusar" não grava o cookie de visitas e
  apaga um que já exista. O link "Privacidade e cookies" do rodapé leva à
  página em que a escolha pode ser mudada.
- **O banner funciona sem JavaScript.** Os botões "Aceitar" e "Recusar" são
  um formulário que envia `POST /privacidade/cookies/` e volta à página
  (padrão POST/redirect/GET), com o mesmo tamanho e destaque (RF26.1). O
  JavaScript, quando existe, só evita o recarregamento.
- **O que conta como leitura** (RN21): cada carregamento da página de um
  Artigo Publicado, exceto os de robôs conhecidos (`DetectorRobos`, pelo
  *user agent*) e os do Link de prévia, que não chama o contador. A leitura é
  contada mesmo com o cookie recusado.
- **A origem é só o domínio** (`OrigemResolver`): o domínio do *referer*
  (ex.: `google.com`) ou "direto" sem ele. A navegação dentro do próprio site
  conta como o domínio do site. O endereço completo e o IP nunca são
  guardados (RI12).
- **`ContagemVisitas` guarda só contagens** (RNF08.3): uma linha por Artigo,
  dia e origem, com `UNIQUE (artigo, dia, origem)`. Cada leitura faz um
  *upsert* que soma 1 com `F()` no próprio banco, sem ler antes, para que
  leituras simultâneas não se percam.
- **O visitante único usa uma marca temporária** (decidido em 19/12/2026).
  Para contar cada identificador uma vez por Artigo por dia sem guardar o
  identificador nas contagens, o `ContadorVisitasService` grava em
  `MarcaVisitaDoDia` o hash (`SHA-256`) do identificador com o Artigo e o
  dia, com `UNIQUE (hash)`: se a marca já existe, a leitura conta, mas o
  visitante único não. As marcas de dias anteriores são apagadas uma vez por
  dia (`LimparMarcasCommand`, pelo agendador da VM), e as contagens ficam.
  A marca não é ligada a nenhuma conta, não guarda o identificador em claro
  nem o IP, e não sai do servidor. A alternativa descartada era guardar a
  marca no próprio cookie, sem tabela, o que exigiria um cookie que cresce
  com os Artigos lidos no dia.
- **O relatório é da área restrita** (RF26.3): `GET /api/visitas/?mes=`
  devolve à PWA, para o Coordenador e o Admin, as leituras e os visitantes
  únicos por Artigo no mês, em ordem decrescente de leituras, e as origens
  mais frequentes.

## Parâmetros configuráveis do app Música na Liturgia

Os valores do Anexo A usados por este app ficam em `ParametrosArtigosConfig`,
no módulo `musica_na_liturgia/parametros.py`, lidos das configurações do
projeto (`settings`). *(proposta deste diagrama)*

| Atributo | Valor inicial | Consumidor |
|---|---|---|
| `tamanho_maximo_resumo` | 200 caracteres | `VersaoArtigoValidator` |
| `tamanho_maximo_capa` | 2 MB | `VersaoArtigoValidator` |
| `formatos_capa` | JPEG, PNG e WebP | `VersaoArtigoValidator` |
| `licenca_artigos` | CC BY-NC-SA 4.0 | template da página do Artigo |
| `validade_cookie_visitas` | 12 meses | `IdentificadorVisitante` |
| `validade_escolha_banner` | 12 meses | `ConsentimentoCookies` |

## Notas gerais

- Estes diagramas são uma **proposta de decomposição inicial**, não uma
  decisão de arquitetura registrada. Ajuste-os se a implementação, feita
  com TDD (RNF07), mostrar um desenho de classes melhor.
- O ciclo de vida do Artigo é um módulo crítico do RNF07: os testes do
  `CicloDeVidaArtigoService` e da `ArtigosPublicadosQuery` garantem que
  nenhum texto não revisado chega à área pública.
