# Arquitetura C4 — Nível 4 (Biblioteca) — App da Pastoral da Música

> Detalha, em diagrama de classes, o app **Biblioteca**, desenhado no
> [Nível 3 do backend](c4-nivel-3-backend.md): o componente **Biblioteca** e
> o módulo **Importador de Cifras**. Cobre o Épico 4 (Biblioteca de músicas,
> R3) — cadastro de Música (RF27), cadastro de Cifra (RF28), busca e filtros
> (RF30), edição e moderação (RF31), Histórico de publicações (RF32), link
> para o Artigo (RF33), Favoritas (RF34) e leitura offline (RF35) — e, na R4,
> as Sugestões para a missa (RF36), do Épico 5.
>
> **A leitura da Cifra não está aqui.** A transposição (RF29.1, RN17), a
> simplificação (RF29.2, RN16) e o tamanho da letra (RF29.3) são feitos na
> PWA, com o ChordSheetJS, sobre o ChordPro que o backend entrega; as
> escolhas ficam só no aparelho (Nível 2). O backend guarda uma Cifra só, no
> tom em que foi salva.
>
> Este app chama dois outros (ver as notas do Nível 3):
>
> - **Música na Liturgia:** `ArtigosPublicadosQuery.daParte`, para os links
>   da Música para os Artigos (4d, RF33; ver o
>   [Nível 4 da Música na Liturgia](c4-nivel-4-musica-na-liturgia.md));
> - **Calendário:** `TempoLiturgicoService.tempoDoDia`, nas Sugestões (4d,
>   R4; ver o [Nível 4 do Calendário](c4-nivel-4-calendario.md)).
>
> Ele importa do Calendário os enums `ParteDaMissa` e `TempoLiturgico` e lê a
> `Conta` por chave estrangeira (autor das Músicas, das Cifras e das
> Favoritas). Nenhum outro app chama este.
>
> **Endpoints deste app** (todos para Membros logados, salvo indicação):
>
> | Endpoint | Acesso | View |
> |---|---|---|
> | `GET`, `POST /api/musicas/` | Membro | `MusicasView` (busca e cadastro) |
> | `GET`, `PATCH /api/musicas/{id}/` | Membro; edição por quem incluiu ou Coordenador | `MusicaView` |
> | `GET /api/musicas/titulos-parecidos/?titulo=` | Membro | `TitulosParecidosView` |
> | `POST /api/musicas/{id}/cifras/` | Membro | `CifrasView` |
> | `PATCH /api/cifras/{id}/` | Autor ou Coordenador | `CifraView` |
> | `POST /api/cifras/importacao/` | Membro | `ImportacaoCifraView` |
> | `POST`, `DELETE /api/{musicas\|cifras}/{id}/ocultacao/` | Coordenador | `OcultacaoView` (ocultar, restaurar) |
> | `DELETE /api/{musicas\|cifras}/{id}/` | Admin, só oculta | `ExclusaoView` |
> | `GET /api/itens-ocultos/` | Coordenador | `ItensOcultosView` |
> | `GET /api/historico-publicacoes/?pessoa=&inicio=&fim=` | Coordenador | `HistoricoPublicacoesView` |
> | `GET /api/eventos/`, `POST /api/eventos/` | Membro lê, Coordenador mantém | `EventosView` |
> | `PUT`, `DELETE /api/favoritas/{musicaId}/` | Membro | `FavoritaView` |
> | `GET /api/acervo/` | Membro | `AcervoOfflineView` |
> | `GET /api/sugestoes/?data=` | Membro (R4) | `SugestoesView` |

Há quatro diagramas: **4a** cadastro de Música e de Cifra, **4b** Importador
de Cifras, **4c** busca, moderação e Histórico de publicações e **4d**
Favoritas, acervo offline, links para os Artigos e Sugestões para a missa.
Cada diagrama tem no máximo 20 elementos e um título próprio, seguindo a
skill c4-architecture; classes compartilhadas (como `Musica` e `Cifra`)
aparecem em mais de um diagrama.

## Nível 4a — Cadastro de Música e de Cifra

```mermaid
---
title: "Nível 4a — Biblioteca: cadastro de Música e de Cifra"
---
classDiagram
  class MusicasView {
    +post(request) Response
  }
  class MusicaView {
    +patch(request, id: int) Response
  }
  class TitulosParecidosView {
    +get(request, titulo: str) Response
  }
  class CifrasView {
    +post(request, musicaId: int) Response
  }
  class CifraView {
    +patch(request, id: int) Response
  }
  class MusicaService {
    +cadastrar(autor: Conta, dados: DadosMusica, cifra: DadosCifra) Musica
    +editar(ator: Conta, musica: Musica, dados: DadosMusica) Musica
  }
  class MusicaValidator {
    +validar(dados: DadosMusica, temCifra: bool) void
  }
  class MusicaInvalidaError
  class TitulosParecidosService {
    +parecidos(titulo: str) list~Musica~
  }
  class CifraService {
    +salvar(autor: Conta, musica: Musica, dados: DadosCifra) Cifra
    +editar(ator: Conta, cifra: Cifra, dados: DadosCifra) Cifra
  }
  class PermissaoAcervo {
    +podeEditar(ator: Conta, item: ItemAcervo) bool
  }
  class Musica {
    +id: int
    +titulo: str
    +letra: str
    +autorDaCancao: str
    +partes: list~ParteDaMissa~
    +tempos: list~TempoLiturgico~
    +linkYoutube: str
    +linkSpotify: str
    +incluidaPorId: int
    +incluidaPorNome: str
    +oculta: bool
  }
  class Cifra {
    +id: int
    +musicaId: int
    +chordpro: str
    +tom: str
    +rotuloVersao: str
    +linkOrigem: str
    +autorId: int
    +autorNome: str
    +oculta: bool
  }
  class Evento {
    +id: int
    +nome: str
  }
  class HistoricoPublicacoesService {
    +registrar(ator: Conta, item: ItemAcervo, acao: AcaoHistorico) void
  }
  class Conta {
    <<App Contas>>
    +id: int
    +nome: str
  }
  class ParametrosBibliotecaConfig {
    +dominios_gravacao: list = youtube.com, youtu.be, open.spotify.com
    +semelhanca_minima: float = 0.8
  }

  MusicasView --> MusicaService : cadastrar()
  MusicaView --> MusicaService : editar()
  TitulosParecidosView --> TitulosParecidosService : parecidos()
  CifrasView --> CifraService : salvar()
  CifraView --> CifraService : editar()
  MusicaService --> MusicaValidator : valida
  MusicaValidator ..> MusicaInvalidaError : lança sem Parte, sem letra ou link fora dos domínios
  MusicaService --> PermissaoAcervo : confere quem edita
  CifraService --> PermissaoAcervo : confere quem edita
  MusicaService --> CifraService : salva a Cifra junto, se houver
  MusicaService --> HistoricoPublicacoesService : registra inclusão e alteração
  CifraService --> HistoricoPublicacoesService : registra inclusão e alteração
  Musica "1" *-- "0..many" Cifra
  Musica "many" -- "many" Evento
  Musica --> Conta : incluída por (FK, SET_NULL)
  Cifra --> Conta : autor (FK, SET_NULL)
  TitulosParecidosService ..> ParametrosBibliotecaConfig : lê a semelhança
  MusicaValidator ..> ParametrosBibliotecaConfig : lê os domínios
```

### Notas do diagrama (4a)

- **Música e Cifra seguem a RN22.** Uma Música tem zero ou mais Cifras; sem
  Cifra, a letra é obrigatória (RF27.3); com Cifra, a letra é opcional. O
  `MusicaValidator` também exige ao menos uma Parte da missa e aceita links
  de gravação só dos domínios do Anexo A (RF27.1). Sem Tempo litúrgico, a
  Música vale para qualquer tempo.
- **Cadastrar a Música com a primeira Cifra é uma ação só.** O
  `MusicaService.cadastrar` recebe os dados da Cifra já conferidos na prévia
  (4b) e grava os dois na mesma transação. Uma Cifra nova de uma Música que
  já existe passa só pelo `CifraService` (RF27.2: "adicionar uma Cifra a
  esta Música").
- **O aviso de título parecido não bloqueia** (RF27.2, RN20). A PWA chama
  `TitulosParecidosView` enquanto o título é digitado. O
  `TitulosParecidosService` compara os títulos sem maiúsculas, acentos,
  pontuação e artigos: são parecidos quando um contém o outro ou quando a
  semelhança é de pelo menos 80%. A proposta é usar a extensão `pg_trgm` do
  PostgreSQL com `unaccent`, para que a comparação seja feita no banco, com
  índice, e não em Python sobre o acervo inteiro. *(proposta deste diagrama)*
- **`ItemAcervo` é a Música ou a Cifra.** Os métodos que servem às duas
  recebem qualquer uma; no Python, é uma união de tipos (`Musica | Cifra`).
- **`PermissaoAcervo` concentra quem edita o quê** (RF31.1, RN12): a Música,
  quem a incluiu; a Cifra, o seu autor; e qualquer item, o Coordenador e o
  Admin. A regra é conferida no servidor (RNF05).
- **O nome de quem incluiu é guardado como texto** (RNF08.4). `Musica` e
  `Cifra` têm a chave para a `Conta` (`SET_NULL`) e o nome
  (`incluidaPorNome`, `autorNome`), gravado na inclusão. Quando a conta é
  excluída (RF08), a chave fica nula e o nome continua; a pedido da pessoa,
  o Admin troca o nome por "Membro da pastoral".
- **A Cifra é guardada em ChordPro**, com o tom, o rótulo da versão
  (opcional) e o link de origem (RN15). O tom e o texto podem ser corrigidos
  na prévia antes de salvar (RF28.3).
- **Os Eventos são uma tabela** (Anexo A), mantida pelos Coordenadores e pelo
  Admin, e ligada às Músicas por uma relação muitos-para-muitos.
- **Cadastro e edição só com internet** (RF35): a PWA desabilita essas
  ações offline, e o backend não tem fila de sincronização.

## Nível 4b — Importador de Cifras

```mermaid
---
title: "Nível 4b — Biblioteca: Importador de Cifras"
---
classDiagram
  class ImportacaoCifraView {
    +post(request) Response
  }
  class ImportadorCifras {
    +doLink(link: str) PreviaCifra
    +doTexto(texto: str) PreviaCifra
  }
  class BuscadorPaginaSeguro {
    +buscar(link: str) PaginaBaixada
  }
  class ValidadorEndereco {
    +validar(url: str) EnderecoResolvido
  }
  class EnderecoProibidoError
  class DetectorBloqueio {
    +bloqueada(resposta: PaginaBaixada) bool
  }
  class SiteBloqueouError {
    +motivo: str
  }
  class ExtratorTexto {
    +linhas(html: str) list~str~
  }
  class ExtratorCifra {
    +blocoDaCifra(linhas: list~str~) list~str~
  }
  class ReconhecedorAcorde {
    +ehAcorde(termo: str) bool
    +ehLinhaDeAcordes(linha: str) bool
  }
  class DetectorTom {
    +tom(linhas: list~str~, bloco: list~str~) str
  }
  class ConversorChordPro {
    +converter(bloco: list~str~) str
  }
  class CifraNaoEncontradaError
  class PreviaCifra {
    +chordpro: str
    +tom: str
    +tituloSugerido: str
    +artistaSugerido: str
    +linkOrigem: str
  }
  class ParametrosImportadorConfig {
    +tempo_limite: int = 15 s
    +tamanho_maximo: int = 2 MB
    +max_redirecionamentos: int = 3
    +limiar_linha_de_acordes: float = 0.6
  }

  ImportacaoCifraView --> ImportadorCifras : doLink() / doTexto()
  ImportadorCifras --> BuscadorPaginaSeguro : baixa a página
  BuscadorPaginaSeguro --> ValidadorEndereco : antes de cada pedido e redirecionamento
  ValidadorEndereco ..> EnderecoProibidoError : lança se não for http(s) ou o IP for interno
  BuscadorPaginaSeguro --> DetectorBloqueio : confere a resposta
  DetectorBloqueio ..> SiteBloqueouError : lança em 401, 403, 429, anti-robô ou tempo esgotado
  BuscadorPaginaSeguro ..> ParametrosImportadorConfig : lê os limites
  ImportadorCifras --> ExtratorTexto : HTML para linhas
  ImportadorCifras --> ExtratorCifra : acha o bloco
  ExtratorCifra --> ReconhecedorAcorde : classifica as linhas
  ExtratorCifra ..> CifraNaoEncontradaError : lança sem bloco de cifra
  ImportadorCifras --> DetectorTom : tom da página ou 1º acorde
  ImportadorCifras --> ConversorChordPro : converte
  ConversorChordPro --> ReconhecedorAcorde : separa acordes e letra
  ImportadorCifras --> PreviaCifra : devolve
```

### Notas do diagrama (4b)

- **Um importador para qualquer site** (RN15). Não há código específico por
  site: o `ExtratorCifra` procura, no texto da página, o maior trecho
  contínuo em que linhas de acordes se alternam com linhas de letra. Uma
  linha é de acordes quando pelo menos 60% dos termos são acordes
  reconhecidos pelo `ReconhecedorAcorde` (C, Am7, D/F#, G7(9), Bb°…).
- **O texto colado passa pela mesma extração** (RF28.2): `doTexto` pula a
  busca e começa no `ExtratorTexto`. É o caminho quando o site bloqueia.
- **`BuscadorPaginaSeguro` é a proteção contra SSRF** (RF28.1, RNF05,
  Anexo A). O `ValidadorEndereco` aceita só `http` e `https`, resolve o nome
  e recusa o endereço se qualquer IP resolvido for interno, de loopback, de
  rede privada, *link-local* ou reservado (módulo `ipaddress`). A conexão é
  feita no IP já validado, com o nome original no cabeçalho `Host`, para que
  uma segunda resolução de DNS não leve a outro lugar (*DNS rebinding*). Os
  redirecionamentos são seguidos à mão, no máximo 3, e cada um passa de novo
  pelo validador. O tempo limite total é de 15 s e a leitura para em 2 MB.
- **O importador não contorna bloqueios** (RI13). O `DetectorBloqueio`
  trata como bloqueio as respostas 401, 403 e 429, as páginas de verificação
  anti-robô e o tempo esgotado. `SiteBloqueouError` leva a PWA a explicar o
  motivo e a oferecer o campo de copiar e colar (RF28.2). O pedido se
  identifica com um *user agent* honesto, sem imitar um navegador.
- **O importador não grava nada.** Ele devolve uma `PreviaCifra`; quem salva,
  depois da conferência e da correção na prévia (RF28.3), é o `CifraService`
  do 4a. O título e o artista são só sugestões tiradas do título da página;
  a Cifra sempre fica ligada à Música escolhida (RN15).
- **`DetectorTom`** usa o tom indicado na página ("Tom: G"), se houver, e,
  senão, o primeiro acorde do bloco.
- **`ConversorChordPro`** põe cada acorde na posição da sílaba sobre a qual
  estava e mantém como linhas de acordes as linhas só de acordes
  (introdução, solos).
- **A falha do site não derruba o app** (RNF02), e a importação termina, com
  a prévia ou com a mensagem de bloqueio, em até 15 s (RNF01). O
  `ExtratorTexto` usa um parser de HTML que descarta scripts e estilos; a
  biblioteca fica para a implementação.
- **O Importador de Cifras é um módulo crítico do RNF07.** O
  `ReconhecedorAcorde`, o `ExtratorCifra` e o `ConversorChordPro` são
  funções puras, testadas com páginas salvas dos sites do tutorial (RF28.4),
  sem acessar a internet nos testes.

## Nível 4c — Busca, moderação e Histórico de publicações

```mermaid
---
title: "Nível 4c — Biblioteca: busca, moderação e Histórico de publicações"
---
classDiagram
  class MusicasView {
    +get(request) Response
  }
  class OcultacaoView {
    +post(request, tipo: str, id: int) Response
    +delete(request, tipo: str, id: int) Response
  }
  class ExclusaoView {
    +delete(request, tipo: str, id: int) Response
  }
  class ItensOcultosView {
    +get(request) Response
  }
  class HistoricoPublicacoesView {
    +get(request, pessoa: str, inicio: date, fim: date) Response
  }
  class BuscaMusicasService {
    +buscar(filtros: FiltrosBusca) list~Musica~
  }
  class FiltrosBusca {
    +texto: str
    +parte: ParteDaMissa
    +tempo: TempoLiturgico
    +eventoId: int
  }
  class ModeracaoService {
    +ocultar(ator: Conta, item: ItemAcervo) void
    +restaurar(ator: Conta, item: ItemAcervo) void
    +apagar(ator: Conta, item: ItemAcervo) void
  }
  class ItemNaoOcultoError
  class PermissaoAcervo {
    +podeModerar(ator: Conta) bool
    +podeApagar(ator: Conta) bool
  }
  class Musica {
    +id: int
    +titulo: str
    +oculta: bool
    +busca: SearchVectorField
  }
  class Cifra {
    +id: int
    +musicaId: int
    +oculta: bool
    +ocultaComAMusica: bool
  }
  class HistoricoPublicacoesService {
    +registrar(ator: Conta, item: ItemAcervo, acao: AcaoHistorico) void
    +listar(pessoa: str, inicio: date, fim: date) list~EntradaHistorico~
  }
  class EntradaHistorico {
    +id: int
    +tipoItem: str
    +itemId: int
    +itemDescricao: str
    +acao: AcaoHistorico
    +pessoaId: int
    +pessoaNome: str
    +momento: datetime
  }
  class AcaoHistorico {
    <<enumeration>>
    INCLUIU
    ALTEROU
    OCULTOU
    RESTAUROU
    APAGOU
  }
  class EhCoordenador {
    <<App Contas>>
    +has_permission(request, view) bool
  }

  MusicasView --> BuscaMusicasService : buscar()
  BuscaMusicasService --> FiltrosBusca : recebe
  BuscaMusicasService ..> Musica : full-text search, sem as ocultas
  OcultacaoView --> ModeracaoService : ocultar() / restaurar()
  ExclusaoView --> ModeracaoService : apagar()
  ModeracaoService --> PermissaoAcervo : Coordenador modera, Admin apaga
  ModeracaoService ..> ItemNaoOcultoError : lança ao apagar item não oculto
  ModeracaoService ..> Musica : oculta, restaura ou apaga
  ModeracaoService ..> Cifra : oculta junto com a Música
  ModeracaoService --> HistoricoPublicacoesService : registra a ação
  HistoricoPublicacoesService --> EntradaHistorico : grava
  EntradaHistorico --> AcaoHistorico : tem
  HistoricoPublicacoesView --> HistoricoPublicacoesService : listar()
  HistoricoPublicacoesView --> EhCoordenador : Coordenador ou Admin
  ItensOcultosView --> EhCoordenador : Coordenador ou Admin
  ItensOcultosView ..> Musica : lista as ocultas
```

### Notas do diagrama (4c)

- **A busca usa o full-text search do PostgreSQL em português** (RF30,
  RN20). `Musica.busca` é um `SearchVectorField` com título, letra e autor,
  sob uma configuração de busca `portuguese` com `unaccent`, que ignora
  maiúsculas e acentos e reduz plurais e flexões ao radical ("cristao"
  encontra "Os Cristãos Tinham Tudo em Comum"). O campo tem índice GIN e é
  atualizado a cada gravação da Música. Os filtros de Parte da missa, Tempo
  litúrgico e Evento combinam com a busca; o filtro de tempo inclui as
  Músicas de "qualquer tempo". *(proposta deste diagrama: o campo gravado,
  em vez de calcular o vetor a cada busca)*
- **As ocultas nunca saem do backend para os Membros** (RF31.2). A busca, a
  página da Música, as Favoritas, o acervo offline e as Sugestões filtram
  `oculta = false`; só o `ItensOcultosView` as mostra, ao Coordenador e ao
  Admin.
- **Ocultar a Música oculta as Cifras; restaurar devolve só as que estavam
  visíveis** (RN22). Ao ocultar a Música, o `ModeracaoService` marca
  `ocultaComAMusica` nas Cifras que ainda estavam visíveis; ao restaurá-la,
  desfaz só essas. Uma Cifra ocultada antes continua oculta.
- **Apagar de vez é só do Admin e só de item oculto** (RF31.3). Apagar a
  Música apaga as suas Cifras (`CASCADE`) e as Favoritas dela. O Histórico de
  publicações registra a exclusão e continua com a descrição do item
  (`itemDescricao`), já que o item deixou de existir.
- **O Histórico de publicações registra cada inclusão, alteração,
  ocultação, restauração e exclusão** (RF32), com a pessoa e a data. Como no
  registro de ações (Contas), a pessoa é guardada por chave (`SET_NULL`) e
  por nome, para continuar legível depois da exclusão da conta (RNF08.4). O
  filtro por pessoa e por período é do Coordenador e do Admin; o Membro não
  vê o histórico.

## Nível 4d — Favoritas, acervo offline, links para os Artigos e Sugestões

```mermaid
---
title: "Nível 4d — Biblioteca: Favoritas, acervo offline, links e Sugestões"
---
classDiagram
  class FavoritaView {
    +put(request, musicaId: int) Response
    +delete(request, musicaId: int) Response
  }
  class Favorita {
    +contaId: int
    +musicaId: int
  }
  class MusicaView {
    +get(request, id: int) Response
  }
  class ArtigosDaMusica {
    +links(musica: Musica) list~LinkArtigo~
  }
  class LinkArtigo {
    +parte: ParteDaMissa
    +titulo: str
    +url: str
  }
  class AcervoOfflineView {
    +get(request) Response
  }
  class AcervoOfflineService {
    +pacote(conta: Conta) PacoteAcervo
    +versao() str
  }
  class PacoteAcervo {
    +versao: str
    +geradoEm: datetime
    +musicas: list~Musica~
    +cifras: list~Cifra~
    +favoritas: list~int~
  }
  class SugestoesView {
    +get(request, data: date) Response
  }
  class SugestoesService {
    +sugerir(data: date) SugestoesDaMissa
  }
  class SugestoesDaMissa {
    +data: date
    +tempo: TempoDoDia
    +partes: list~SugestaoDaParte~
  }
  class Musica {
    +id: int
    +titulo: str
    +partes: list~ParteDaMissa~
    +tempos: list~TempoLiturgico~
    +oculta: bool
  }
  class Cifra {
    +id: int
    +chordpro: str
    +oculta: bool
  }
  class ArtigosPublicadosQuery {
    <<App Música na Liturgia>>
    +daParte(partes: list~ParteDaMissa~) list~Artigo~
  }
  class TempoLiturgicoService {
    <<App Calendário>>
    +tempoDoDia(data: date) TempoDoDia
  }
  class Conta {
    <<App Contas>>
    +id: int
  }

  FavoritaView ..> Favorita : marca e desmarca
  Favorita --> Conta : da pessoa (FK, CASCADE)
  Favorita --> Musica : marca a Música (FK, CASCADE)
  MusicaView --> ArtigosDaMusica : links para os Artigos
  ArtigosDaMusica --> ArtigosPublicadosQuery : daParte()
  ArtigosDaMusica --> LinkArtigo : produz
  AcervoOfflineView --> AcervoOfflineService : pacote() / versao()
  AcervoOfflineService --> PacoteAcervo : monta sem as ocultas
  AcervoOfflineService ..> Favorita : só as da própria conta
  SugestoesView --> SugestoesService : sugerir()
  SugestoesService --> TempoLiturgicoService : Tempo litúrgico da data
  SugestoesService ..> Musica : por Parte, do tempo e de qualquer tempo
  SugestoesService --> SugestoesDaMissa : produz
  Musica "1" *-- "0..many" Cifra
```

### Notas do diagrama (4d)

- **A Favorita marca a Música, não uma Cifra** (RF34), e só a própria pessoa
  vê as suas. `UNIQUE (conta, musica)`: `PUT` marca e `DELETE` desmarca, e
  repetir a ação não dá erro. A Favorita de uma Música oculta continua
  gravada, mas não é devolvida; volta a aparecer se a Música for restaurada.
- **O acervo offline é um pacote só** (RF35). O `AcervoOfflineView` devolve,
  em JSON, todas as Músicas e Cifras não ocultas, em texto, e os ids das
  Favoritas da pessoa; os links de gravação vão junto, mas não funcionam
  offline. A PWA guarda o pacote no aparelho e o apaga ao sair da conta
  (RF03.4). Para não baixar o acervo inteiro a cada abertura, a resposta
  leva um `ETag` com a `versao` do acervo (a data da última alteração de
  Música, Cifra ou Favorita da pessoa); se nada mudou, o backend responde
  `304 Not Modified`. O acervo de uma pastoral cabe em poucos megabytes de
  texto, por isso o pacote completo é mais simples que uma sincronização por
  diferenças, que teria de guardar as exclusões. *(proposta deste diagrama)*
- **Links para os Artigos** (RF33). A página da Música (`MusicaView`) traz,
  para cada Parte da missa da Música, os Artigos Publicados da mesma Parte,
  pedidos à Música na Liturgia. A Biblioteca não sabe o que é um Artigo
  Publicado: só recebe a lista (RN13). Sem Artigo da Parte, o link não
  aparece. O link abre na área pública, fora da PWA (ADR 0003).
- **Sugestões para a missa** (RF36, RN18, R4). O `SugestoesService` pede ao
  Calendário o Tempo litúrgico da data (o Tríduo conta como Quaresma) e
  monta, para cada Parte da missa na ordem do Anexo A, as Músicas não ocultas
  daquela Parte e daquele tempo, em ordem alfabética, seguidas das de
  "qualquer tempo". Uma Música com várias Partes aparece em cada uma. A
  resposta leva o `TempoDoDia`, com a cor, que a PWA mostra no topo. É só uma
  consulta: nada é gravado (RI08). A data padrão (o próximo domingo) é
  escolhida pela PWA.

## Parâmetros configuráveis do app Biblioteca

Os valores do Anexo A usados por este app ficam em
`ParametrosBibliotecaConfig` e `ParametrosImportadorConfig`, no módulo
`biblioteca/parametros.py`, lidos das configurações do projeto
(`settings`). Os Eventos não são parâmetros: ficam no banco, mantidos pelos
Coordenadores. *(proposta deste diagrama)*

| Atributo | Valor inicial | Consumidor |
|---|---|---|
| `dominios_gravacao` | `youtube.com`, `youtu.be` e `open.spotify.com` | `MusicaValidator` |
| `semelhanca_minima` | 80% | `TitulosParecidosService` |
| `tempo_limite` | 15 segundos | `BuscadorPaginaSeguro` |
| `tamanho_maximo` | 2 MB | `BuscadorPaginaSeguro` |
| `max_redirecionamentos` | 3 | `BuscadorPaginaSeguro` |
| `limiar_linha_de_acordes` | 60% | `ReconhecedorAcorde` |

Os sites citados no tutorial de Cifra (RF28.4) ficam no texto da PWA: o
importador não depende deles.

## Notas gerais

- Estes diagramas são uma **proposta de decomposição inicial**, não uma
  decisão de arquitetura registrada. Ajuste-os se a implementação, feita
  com TDD (RNF07), mostrar um desenho de classes melhor.
- A importação de Cifra é um módulo crítico do RNF07 no backend; a
  transposição e a simplificação, também críticas, ficam na PWA.
