# Arquitetura C4 — Nível 4 (Escala) — App da Pastoral da Música

> Detalha, em diagrama de classes, o app **Escala**, desenhado no
> [Nível 3 do backend](c4-nivel-3-backend.md): o componente **Escala** e o
> módulo **Gerador de PDF**. Cobre o Épico 2 (Escala mensal) inteiro —
> Equipes (RF09), Escala de partida (RF10), Nova escala (RF11), aviso de
> Datas especiais (RF12.4), edição do Nome litúrgico (RF12.3), montagem e
> trocas (RF14), Missas especiais (RF15), Rodapé (RF16), publicação e PDF
> (RF17), histórico (RF18) e consulta pelos Membros (RF19, R3) — e, na R4, o
> Responsável da Equipe (RF20) e Minhas missas (RF37), do Épico 5.
>
> Este app chama dois outros (ver as notas do Nível 3):
>
> - **Calendário:** o `NomeLiturgicoService` e o `DatasAvisoService` dão os
>   Nomes litúrgicos e as Datas especiais de aviso do Período da Escala (4b;
>   ver o [Nível 4 do Calendário](c4-nivel-4-calendario.md));
> - **Contas:** o `RegistroAcoesService` registra a publicação, a edição de
>   Escala publicada e a desativação de Equipe pedida pelo Responsável (4c,
>   4d e 4e; ver o [Nível 4 de Contas](c4-nivel-4-contas.md)).
>
> Ele também lê a `Conta` por chave estrangeira, no Responsável da Equipe
> (R4). Nenhum outro app chama este.
>
> **Endpoints deste app:**
>
> | Endpoint | Acesso | View |
> |---|---|---|
> | `GET`, `POST /api/equipes/` | Coordenador | `EquipesView` |
> | `PATCH`, `DELETE /api/equipes/{id}/` | Coordenador | `EquipeView` (renomear, desativar, excluir) |
> | `GET /api/nomes-de-pessoa/?busca=` | Coordenador | `SugestaoNomesView` |
> | `GET`, `POST /api/escalas/` | Coordenador | `EscalasView` (histórico, Nova escala, Escala de partida) |
> | `GET`, `DELETE /api/escalas/{id}/` | Coordenador | `EscalaView` |
> | `PATCH /api/escalas/{id}/celulas/` | Coordenador | `CelulasView` |
> | `PUT /api/escalas/{id}/nomes-liturgicos/{data}/` | Coordenador | `NomesLiturgicosView` |
> | `GET /api/escalas/{id}/avisos/` | Coordenador | `AvisosDatasEspeciaisView` |
> | `POST`, `PUT`, `DELETE /api/escalas/{id}/missas-especiais/` | Coordenador | `MissasEspeciaisView` |
> | `PUT /api/escalas/{id}/rodape/` | Coordenador | `RodapeView` |
> | `POST /api/escalas/{id}/publicacao/` | Coordenador | `PublicacaoView` |
> | `GET /api/escalas/{id}/pdf/` | Coordenador; Membro na publicada (R3) | `PdfEscalaView` |
> | `GET /api/escalas/publicadas/` | Membro (R3) | `EscalasPublicadasView` |
> | `POST`, `DELETE /api/equipes/{id}/responsaveis/` | Coordenador (R4) | `ResponsaveisView` |
> | `GET /api/equipes/sem-responsavel/` | Coordenador (R4) | `EquipesSemResponsavelView` |
> | `GET`, `POST /api/pedidos-de-desativacao/` | Membro pede, Coordenador decide (R4) | `PedidosDesativacaoView` |
> | `GET /api/minhas-missas/` | Membro (R4) | `MinhasMissasView` |
>
> "Coordenador" quer dizer Coordenador ou Admin (`EhCoordenador`). A
> Escala de partida só pode ser criada pelo Admin (RF10, RN12).

Há cinco diagramas: **4a** Equipes e Nomes de pessoa, **4b** Nova escala e
Escala de partida, **4c** montagem, Missas especiais, Nomes litúrgicos e
Rodapé, **4d** publicação, PDF e histórico e **4e** Responsável da Equipe e
Minhas missas (R4). Cada diagrama tem no máximo 20 elementos e um título
próprio, seguindo a skill c4-architecture; classes compartilhadas (como
`Escala`, `Celula` ou `Equipe`) aparecem em mais de um diagrama.

## Nível 4a — Equipes e Nomes de pessoa

```mermaid
---
title: "Nível 4a — Escala: Equipes e Nomes de pessoa"
---
classDiagram
  class EquipesView {
    +get(request) Response
    +post(request) Response
  }
  class EquipeView {
    +patch(request, id: int) Response
    +delete(request, id: int) Response
  }
  class SugestaoNomesView {
    +get(request, busca: str) Response
  }
  class EquipeService {
    +cadastrarMinisterio(nome: str) Equipe
    +cadastrarDuplaOuSolista(nomes: list~str~, confirmados: list~str~) Equipe
    +renomear(equipe: Equipe, nome: str) Equipe
    +desativar(equipe: Equipe) Equipe
    +excluir(equipe: Equipe) void
  }
  class NomeNormalizer {
    +normalizar(nome: str) str
  }
  class NomePessoaResolver {
    +resolver(nome: str, confirmado: bool) NomePessoa
    +sugerir(busca: str) list~NomePessoa~
  }
  class PrimeiroNomeRepetidoError {
    +nomeExistente: str
  }
  class EquipeDuplicadaError
  class EquipeJaEscaladaError
  class Equipe {
    +id: int
    +tipo: TipoEquipe
    +nome: str
    +chave: str
    +ativa: bool
  }
  class TipoEquipe {
    <<enumeration>>
    MINISTERIO
    DUPLA
    SOLISTA
  }
  class NomePessoa {
    +id: int
    +nome: str
    +nomeNormalizado: str
  }
  class IntegranteEquipe {
    +equipeId: int
    +nomePessoaId: int
    +ordem: int
  }
  class Celula {
    +equipeId: int
  }
  class HorarioMissaEspecial {
    +equipeId: int
  }

  EquipesView --> EquipeService : cadastrar
  EquipeView --> EquipeService : renomear() / desativar() / excluir()
  SugestaoNomesView --> NomePessoaResolver : sugerir()
  EquipeService --> NomeNormalizer : monta a chave
  EquipeService --> NomePessoaResolver : reaproveita os nomes
  NomePessoaResolver --> NomeNormalizer : compara
  NomePessoaResolver ..> PrimeiroNomeRepetidoError : lança sem confirmação
  EquipeService ..> EquipeDuplicadaError : lança se a chave já existe
  EquipeService ..> EquipeJaEscaladaError : lança ao excluir Equipe escalada
  EquipeService ..> Celula : confere se já foi escalada
  EquipeService ..> HorarioMissaEspecial : confere se já foi escalada
  Equipe --> TipoEquipe : tem
  Equipe "1" *-- "0..2" IntegranteEquipe
  IntegranteEquipe --> NomePessoa : refere-se a (FK)
```

### Notas do diagrama (4a)

- **Uma classe `Equipe` para os três tipos** (RN09). O Ministério só tem
  nome; a Dupla e o Solista têm um ou dois `IntegranteEquipe`, cada um
  apontando para um `NomePessoa`. O campo `ordem` guarda a ordem do primeiro
  cadastro, usada na exibição ("Lucas e Marina"). O nome exibido da Dupla e
  do Solista (`Equipe.nome`) é montado a partir dos Nomes de pessoa e
  gravado, para que as Células e o PDF não precisem juntar os nomes a cada
  leitura.
- **`NomeNormalizer` aplica a igualdade da RN09**: minúsculas, sem acentos
  e sem espaços extras ("estrela da manha" = "Estrela da Manhã"). A mesma
  regra serve aos Nomes de pessoa e aos nomes de Ministério.
- **A unicidade fica no banco, pela `chave`** (Visão 9.2: as regras do
  domínio viram constraints sempre que possível). Para o Ministério, a chave
  é o nome normalizado; para a Dupla, os dois nomes normalizados em ordem
  alfabética, de modo que "Paulo e Sara" e "Sara e Paulo" dão a mesma chave;
  para o Solista, o nome normalizado. `UNIQUE (tipo, chave)` transforma a
  repetição em `EquipeDuplicadaError`. Renomear um Ministério recalcula a
  chave, e o novo nome vale em todas as Escalas, inclusive as antigas, porque
  as Células apontam para a Equipe, não para o nome (RF09.3).
  *(proposta deste diagrama)*
- **`PrimeiroNomeRepetidoError` pede confirmação, não recusa** (RN09).
  Quando um nome novo tem o mesmo primeiro nome de um existente ("Lucas" e
  "Lucas Prado"), a PWA mostra o nome existente e pede o nome completo; o
  segundo envio traz o nome em `confirmados`, e o `NomePessoaResolver` cria
  o nome novo.
- **Excluir só a Equipe que nunca foi escalada** (RN10). O `EquipeService`
  confere se a Equipe aparece em alguma `Celula` ou `HorarioMissaEspecial`,
  inclusive na Escala de partida. As chaves estrangeiras dessas duas tabelas
  usam `PROTECT`, para que o banco também recuse a exclusão.
- **A desativação não apaga nada** (RF09.4). A Equipe desativada some da
  escolha das Células e da cópia por posição (4b), mas continua nas Escalas
  em que já foi escalada.
- **`SugestaoNomesView` atende a digitação** (RN09): devolve os Nomes de
  pessoa e as Equipes ativas que contêm o texto digitado, comparados pelo
  nome normalizado.

## Nível 4b — Nova escala e Escala de partida

```mermaid
---
title: "Nível 4b — Escala: Nova escala e Escala de partida"
---
classDiagram
  class EscalasView {
    +get(request) Response
    +post(request) Response
  }
  class AvisosDatasEspeciaisView {
    +get(request, id: int) Response
  }
  class NovaEscalaService {
    +criarNova(ator: Conta) Escala
    +criarPartida(ator: Conta, mes: int, ano: int) Escala
  }
  class MesPermitidoValidator {
    +proximoMes() date
    +validar(mes: int, ano: int) void
  }
  class MesNaoPermitidoError
  class PeriodoEscalaCalculator {
    +finsDeSemana(mes: int, ano: int) list~FimDeSemana~
    +periodo(mes: int, ano: int) Periodo
  }
  class FimDeSemana {
    +posicao: int
    +sabado: date
    +domingo: date
  }
  class GradeHorarios {
    +horariosSabado() list~time~
    +horariosDomingo() list~time~
    +horariosSemana() list~time~
  }
  class CopiaPorPosicaoService {
    +copiar(origem: Escala, nova: Escala) void
  }
  class Escala {
    +id: int
    +mes: int
    +ano: int
    +estado: EstadoEscala
    +ehPartida: bool
    +versao: int
    +inicioPeriodo: date
    +fimPeriodo: date
  }
  class EstadoEscala {
    <<enumeration>>
    EM_MONTAGEM
    PUBLICADA
  }
  class Celula {
    +id: int
    +escalaId: int
    +dia: DiaCelula
    +posicao: int
    +horario: time
    +horarioEspecial: time
    +equipeId: int
    +trocada: bool
    +vaziaPor: MotivoVazia
  }
  class NomeLiturgicoDia {
    +escalaId: int
    +data: date
    +nome: str
    +editado: bool
  }
  class ContatoRodape {
    +escalaId: int
    +ordem: int
    +nome: str
    +telefone: str
  }
  class NomeLiturgicoService {
    <<App Calendário>>
    +nomesDoPeriodo(datas: list~date~) dict
  }
  class DatasAvisoService {
    <<App Calendário>>
    +avisosDoPeriodo(inicio: date, fim: date) list~OcorrenciaDataEspecial~
  }
  class ParametrosEscalaConfig {
    +horarios_sabado: list = 07:30, 18:30
    +horarios_domingo: list = 08:00, 10:00, 18:00, 20:00
    +horarios_semana: list = 07:30, 19:00
  }

  EscalasView --> NovaEscalaService : criarNova() / criarPartida()
  NovaEscalaService --> MesPermitidoValidator : confere o mês
  MesPermitidoValidator ..> MesNaoPermitidoError : lança se pular mês ou já houver uma em montagem
  NovaEscalaService --> PeriodoEscalaCalculator : fins de semana e Período
  PeriodoEscalaCalculator --> FimDeSemana : produz
  NovaEscalaService --> GradeHorarios : cria as Células
  GradeHorarios ..> ParametrosEscalaConfig : lê os horários
  NovaEscalaService --> CopiaPorPosicaoService : copia da última publicada
  NovaEscalaService --> NomeLiturgicoService : calcula os nomes
  NovaEscalaService --> Escala : cria EM_MONTAGEM
  Escala --> EstadoEscala : tem
  Escala "1" *-- "many" Celula
  Escala "1" *-- "many" NomeLiturgicoDia
  Escala "1" *-- "1..3" ContatoRodape
  CopiaPorPosicaoService ..> Celula : copia a Equipe pela posição
  CopiaPorPosicaoService ..> ContatoRodape : copia o Rodapé vigente
  AvisosDatasEspeciaisView --> DatasAvisoService : avisos do Período
```

### Notas do diagrama (4b)

- **`MesPermitidoValidator` aplica a RN03.** A Nova escala só pode ser do
  mês seguinte ao da última Escala publicada, e só se não houver outra em
  montagem. Sem nenhuma Escala, só a Escala de partida pode ser criada, uma
  vez, pelo Admin (RF10). O banco também garante as duas regras: `UNIQUE
  (mes, ano)` e um índice único parcial que permite no máximo uma Escala
  `EM_MONTAGEM`. Duas Novas escalas criadas ao mesmo tempo param na
  constraint.
- **`PeriodoEscalaCalculator` aplica a RN01** e fica no app Escala, não no
  Calendário: é regra da pastoral, não do calendário litúrgico. O fim de
  semana pertence ao mês do seu domingo, e o Período vai do sábado do 1º fim
  de semana até a sexta anterior ao 1º fim de semana do mês seguinte. O
  `inicioPeriodo` e o `fimPeriodo` são gravados na `Escala`, porque as
  Missas especiais e os avisos dependem deles (RF15.1, RN07).
- **A `Escala` nasce com todas as `Celula`s**: 2 por sábado e 4 por domingo
  em cada fim de semana, e as 10 da Escala fixa da semana (segunda a sexta,
  Manhã e Noite), com os horários do Anexo A (RF11.2). `dia` diz se a Célula
  é de sábado, de domingo ou de um dia útil, e `posicao` é a posição do fim
  de semana (1 a 5) ou o dia da semana.
- **`CopiaPorPosicaoService` aplica a RN02**: copia a Equipe dos fins de
  semana 1 a 4 e da Escala fixa da semana, pela posição, da última Escala
  publicada (ou da de partida). O 5º fim de semana fica vazio; a Célula cuja
  Equipe copiada está desativada fica vazia, com `vaziaPor =
  EQUIPE_DESATIVADA`; o horário especial não é copiado. O Rodapé vigente é
  copiado; os Nomes litúrgicos, as Missas especiais e as observações, não.
  A Célula guarda a Equipe copiada para marcar `trocada` quando ela mudar
  (4c).
- **A Escala de partida usa o mesmo caminho**, sem cópia: todas as Células
  nascem vazias, e o Admin as preenche na tela de montagem (RF10). Ao ser
  confirmada, ela passa a `PUBLICADA` sem gerar PDF (4d).
- **Os Nomes litúrgicos são calculados uma vez, na criação**, e gravados em
  `NomeLiturgicoDia`, um por sábado e um por domingo. Assim, a edição do
  Coordenador (RF12.3, 4c) vale só para aquela Escala, e uma correção futura
  da regra do calendário não muda Escalas já publicadas.
- **O aviso de Datas especiais é só uma consulta** (RN07). O
  `AvisosDatasEspeciaisView` pede ao Calendário as Datas de aviso do
  Período, em ordem de data, e a PWA pergunta, para cada uma, se o
  Coordenador quer acrescentar Missas especiais. Responder "Não" não grava
  nada, e o aviso pode ser revisto a qualquer momento.
- **A Nova escala é criada numa transação só** (`transaction.atomic()`):
  Escala, Células, Nomes litúrgicos e Rodapé entram juntos ou nada entra.

## Nível 4c — Montagem, Missas especiais, Nomes litúrgicos e Rodapé

```mermaid
---
title: "Nível 4c — Escala: montagem, Missas especiais, Nomes litúrgicos e Rodapé"
---
classDiagram
  class CelulasView {
    +patch(request, id: int) Response
  }
  class MissasEspeciaisView {
    +post(request, id: int) Response
    +put(request, id: int) Response
    +delete(request, id: int) Response
  }
  class NomesLiturgicosView {
    +put(request, id: int, data: date) Response
  }
  class RodapeView {
    +put(request, id: int) Response
  }
  class MontagemService {
    +trocarEquipes(ator: Conta, escala: Escala, versao: int, trocas: list~TrocaCelula~) Escala
    +trocarHorario(ator: Conta, escala: Escala, versao: int, celula: Celula, horario: time) Escala
  }
  class VersaoEscalaGuard {
    +avancar(escala: Escala, versaoLida: int) void
  }
  class EscalaDesatualizadaError {
    +ultimoAutor: str
  }
  class MissaEspecialService {
    +salvar(ator: Conta, escala: Escala, versao: int, missa: MissaEspecial) MissaEspecial
    +excluir(ator: Conta, escala: Escala, versao: int, missa: MissaEspecial) void
  }
  class MissaEspecialInvalidaError
  class RodapeValidator {
    +validar(contatos: list~ContatoRodape~) void
  }
  class RodapeInvalidoError
  class EquipeService {
    +cadastrarDuplaOuSolista(nomes: list~str~, confirmados: list~str~) Equipe
  }
  class Escala {
    +id: int
    +estado: EstadoEscala
    +versao: int
    +alteradaPor: str
  }
  class Celula {
    +id: int
    +horario: time
    +horarioEspecial: time
    +equipeId: int
    +equipeCopiadaId: int
    +trocada: bool
  }
  class MissaEspecial {
    +id: int
    +escalaId: int
    +descricao: str
    +data: date
  }
  class HorarioMissaEspecial {
    +missaId: int
    +horario: time
    +equipeId: int
  }
  class NomeLiturgicoDia {
    +data: date
    +nome: str
    +editado: bool
  }
  class RegistroAcoesService {
    <<App Contas>>
    +registrar(ator: Conta, tipo: TipoAcao, alvo: str, antes: dict, depois: dict) void
  }

  CelulasView --> MontagemService : trocarEquipes() / trocarHorario()
  MontagemService --> VersaoEscalaGuard : confere a versão
  VersaoEscalaGuard ..> EscalaDesatualizadaError : lança se outra pessoa salvou antes
  MontagemService --> EquipeService : cadastra a Dupla ou o Solista na hora
  MontagemService ..> Celula : troca a Equipe e marca trocada
  MontagemService --> RegistroAcoesService : registra a edição de Escala publicada
  MissasEspeciaisView --> MissaEspecialService : salvar() / excluir()
  MissaEspecialService --> VersaoEscalaGuard : confere a versão
  MissaEspecialService ..> MissaEspecialInvalidaError : lança se fora do Período
  MissaEspecial "1" *-- "1..many" HorarioMissaEspecial
  NomesLiturgicosView ..> NomeLiturgicoDia : grava o nome editado
  RodapeView --> RodapeValidator : valida
  RodapeValidator ..> RodapeInvalidoError : lança se mais de 3 ou telefone inválido
  Escala "1" *-- "many" Celula
  Escala "1" *-- "many" MissaEspecial
```

### Notas do diagrama (4c)

- **A edição simultânea é recusada por versão** (RF14.2). Toda Escala tem um
  número `versao`, que a PWA recebe ao abrir a Escala e devolve a cada
  salvamento. O `VersaoEscalaGuard` faz `UPDATE escala SET versao = versao +
  1 WHERE id = ? AND versao = ?`; se nenhuma linha mudar, outra pessoa salvou
  antes, e o salvamento é recusado com `EscalaDesatualizadaError` ("Esta
  Escala foi alterada por outra pessoa. Recarregue para ver a versão
  atual."), com o nome de quem salvou por último (`alteradaPor`). A troca da
  primeira pessoa não se perde. Toda escrita na Escala — Células, Missas
  especiais, Nomes litúrgicos e Rodapé — passa pelo mesmo guarda, na mesma
  transação. *(proposta deste diagrama: travamento otimista)*
- **`trocarEquipes` recebe uma lista de trocas** porque a tela de montagem
  pode salvar várias Células de uma vez. Cada Célula só aceita uma Equipe
  ativa (RF14.1) e fica `trocada` quando a Equipe é diferente da copiada
  (`equipeCopiadaId`, RN02). Remover a Equipe deixa a Célula vazia (RN04).
- **A nova Dupla ou o novo Solista são criados na mesma ação** (RF14.1): o
  `MontagemService` chama o `EquipeService` do 4a e já põe a Equipe na
  Célula, na mesma transação.
- **Editar uma Escala publicada é permitido e registrado** (RF17.3, RF41).
  Quando a Escala está `PUBLICADA`, o `MontagemService` recusa deixar uma
  Célula vazia (RN04) e chama o `RegistroAcoesService` com a Escala, a
  Célula e as Equipes antes e depois. Na Escala em montagem, as trocas não
  são registradas.
- **Missa especial** (RN08). Cada uma tem descrição, data dentro do Período
  da Escala e um ou mais `HorarioMissaEspecial`, cada um com uma Equipe
  ativa; o horário pode faltar quando há um só (Sexta-feira Santa). A
  substituição de horário no fim de semana (RF15.2) não é uma Missa especial:
  é o `horarioEspecial` da própria Célula, gravado por `trocarHorario`. A
  Escala fixa da semana não aceita horário especial.
- **O Nome litúrgico editado vale só para aquela Escala** (RF12.3, RN06). O
  sábado e o domingo são editados separadamente; `editado` marca a mudança,
  e o PDF usa sempre o `nome` gravado.
- **Rodapé** (RF16). O `RodapeValidator` aceita de 1 a 3 contatos, cada um
  com nome e telefone com DDD. Cada Escala tem os seus `ContatoRodape`, e a
  Nova escala copia os da anterior (4b); mudar o Rodapé numa Escala não muda
  as já publicadas.
- **Os telefones do Rodapé e os Nomes de pessoa são dados pessoais**
  (RNF08.2): só saem deste app pela API autenticada e pelo PDF.

## Nível 4d — Publicação, PDF e histórico

```mermaid
---
title: "Nível 4d — Escala: publicação, PDF e histórico"
---
classDiagram
  class EscalasView {
    +get(request) Response
  }
  class EscalaView {
    +get(request, id: int) Response
    +delete(request, id: int) Response
  }
  class PublicacaoView {
    +post(request, id: int) Response
  }
  class PdfEscalaView {
    +get(request, id: int) HttpResponse
  }
  class EscalasPublicadasView {
    +get(request) Response
  }
  class PublicacaoService {
    +publicar(ator: Conta, escala: Escala, versao: int) Escala
    +confirmarPartida(ator: Conta, escala: Escala) Escala
  }
  class CelulasVaziasValidator {
    +vazias(escala: Escala) list~Celula~
    +validar(escala: Escala) void
  }
  class EscalaIncompletaError {
    +vazias: list~int~
  }
  class ExclusaoEscalaService {
    +excluir(escala: Escala) void
  }
  class EscalaPublicadaError
  class GeradorPdfEscala {
    <<Gerador de PDF>>
    +gerar(escala: Escala, previa: bool) bytes
  }
  class LayoutEscalaPdf {
    <<Gerador de PDF>>
    +montar(escala: Escala, previa: bool) ContextoPdf
  }
  class FormatadorMissaEspecial {
    <<Gerador de PDF>>
    +linha(missa: MissaEspecial) str
  }
  class ContextoPdf {
    <<Gerador de PDF>>
    +titulo: str
    +sabados: list~ColunaFimDeSemana~
    +domingos: list~ColunaFimDeSemana~
    +semana: list~LinhaSemana~
    +missasEspeciais: list~str~
    +rodape: str
    +marcaDagua: bool
  }
  class Escala {
    +id: int
    +mes: int
    +ano: int
    +estado: EstadoEscala
    +ehPartida: bool
    +publicadaEm: datetime
  }
  class RegistroAcoesService {
    <<App Contas>>
    +registrar(ator: Conta, tipo: TipoAcao, alvo: str, antes: dict, depois: dict) void
  }

  PublicacaoView --> PublicacaoService : publicar()
  PublicacaoService --> CelulasVaziasValidator : confere as Células e os horários
  CelulasVaziasValidator ..> EscalaIncompletaError : lança com qualquer vazia
  PublicacaoService ..> Escala : torna PUBLICADA
  PublicacaoService --> RegistroAcoesService : registra a publicação
  PdfEscalaView --> GeradorPdfEscala : gerar()
  GeradorPdfEscala --> CelulasVaziasValidator : recusa o PDF oficial com vazia
  GeradorPdfEscala --> LayoutEscalaPdf : monta o conteúdo
  LayoutEscalaPdf --> FormatadorMissaEspecial : formata o bloco
  LayoutEscalaPdf --> ContextoPdf : produz
  EscalaView --> ExclusaoEscalaService : excluir()
  ExclusaoEscalaService ..> EscalaPublicadaError : lança se não está EM_MONTAGEM
  EscalasView ..> Escala : lista, da mais recente para a mais antiga
  EscalasPublicadasView ..> Escala : publicadas do mês atual e do seguinte
```

### Notas do diagrama (4d)

- **"Publicar e baixar PDF" é uma ação só na PWA, mas duas chamadas no
  backend** (RF17.2): `POST /publicacao/` publica, e a PWA então pede `GET
  /pdf/`. Assim, uma falha na geração do PDF não desfaz a publicação, e o PDF
  pode ser baixado de novo a qualquer momento (RF17.3).
- **`CelulasVaziasValidator` aplica a RN04 e o RI06**: com qualquer Célula
  sem Equipe, ou qualquer horário de Missa especial sem Equipe, a Escala não
  é publicada e o PDF oficial não é gerado. A resposta traz a lista das
  Células vazias, que a PWA destaca. Equipes sem Responsável **não** impedem
  a publicação (RN19, 4e).
- **A prévia usa o mesmo gerador** (RF17.1): `GET /pdf/?previa=1` gera o PDF
  da Escala em montagem com "—" nas Células vazias e a marca d'água
  "PRÉVIA". A prévia nunca é gerada para uma Escala publicada, e o PDF
  oficial nunca sai com marca d'água.
- **O Gerador de PDF não guarda nada** (RF17, Nível 3). O
  `LayoutEscalaPdf` monta, a partir dos dados gravados, o contexto do
  template `escala/pdf.html` — tabelas de sábados e de domingos com o Nome
  litúrgico, tabela "Durante a semana", bloco de Missas especiais e Rodapé
  (RN11) —, e o `GeradorPdfEscala` o converte em PDF com o WeasyPrint. O
  layout é o das escalas reais: uma página A4 deitada, com o logo da
  paróquia, horário em negrito e Equipe sem negrito, e fonte menor nos
  cabeçalhos dos meses com 5 fins de semana.
- **`FormatadorMissaEspecial` aplica o formato da RN08**: "dd/mm –
  Descrição: hh:mmh – Equipe · hh:mmh – Equipe", em ordem de data e de
  horário, ou "dd/mm – Descrição: Equipe" sem horário. É uma função pura,
  testada à parte.
- **O PDF deve sair em até 10 segundos** (RNF01), e a geração é síncrona,
  na própria requisição. Uma medição de 19/12/2026, com o WeasyPrint 70 e
  uma página de teste no layout da RN11 (5 fins de semana, Escala fixa da
  semana, Missas especiais e Rodapé), deu cerca de 0,3 s com um núcleo
  inteiro, 1,1 s com 25% de um núcleo e 2,5 s com 12% de um núcleo, com
  cerca de 110 MB de memória no processo. A primeira geração de cada worker
  leva 1 a 4 s a mais, para carregar as fontes. Mesmo na CPU mais fraca, o
  tempo fica abaixo de 10 s, por isso **não há cache de PDF**. A medição foi
  feita num computador comum com a CPU limitada, não na VM: o teste de
  desempenho do RNF01 deve ser repetido na VM depois do primeiro deploy.
  - **Fontes na imagem Docker.** As fontes do PDF são instaladas na imagem e
    o cache do `fontconfig` é gerado no build, para que a primeira geração
    não fique mais lenta.
  - **Memória na VM B2ats_v2.** Na B2ats_v2 do Azure (1 GB, ADR 0009), o WeasyPrint
    é importado só dentro do `GeradorPdfEscala`, e não no início do Django,
    para que só o worker que gera o PDF pague os cerca de 100 MB; o Gunicorn
    fica com 2 workers, e a VM, com swap (Visão 4.4). A CPU da B2ats_v2
    sustenta só uma fração dos 2 vCPU e usa créditos nos picos, por isso a
    medição acima precisa ser repetida na VM.
- **A Escala de partida não gera PDF** (RF10). `confirmarPartida` a torna
  `PUBLICADA` sem passar pelo gerador; o `PdfEscalaView` recusa o PDF de uma
  Escala com `ehPartida`.
- **Só a Escala em montagem pode ser excluída** (RF18). A exclusão apaga a
  Escala com as Células, os Nomes litúrgicos, as Missas especiais e o
  Rodapé (`CASCADE`), e a "Nova escala" volta a ficar disponível.
- **Consulta pelos Membros** (RF19, R3). O `EscalasPublicadasView` aceita
  qualquer Membro, mas devolve só as Escalas `PUBLICADA` do mês atual e do
  seguinte; a Escala em montagem nunca aparece (RI04). O `PdfEscalaView`
  aplica a mesma regra ao Membro.

## Nível 4e — Responsável da Equipe e Minhas missas (R4)

```mermaid
---
title: "Nível 4e — Escala: Responsável da Equipe e Minhas missas (R4)"
---
classDiagram
  class ResponsaveisView {
    +post(request, id: int) Response
    +delete(request, id: int) Response
  }
  class EquipesSemResponsavelView {
    +get(request) Response
  }
  class PedidosDesativacaoView {
    +get(request) Response
    +post(request) Response
  }
  class MinhasMissasView {
    +get(request) Response
  }
  class ResponsavelService {
    +vincular(equipe: Equipe, conta: Conta, nomePessoa: NomePessoa) Responsavel
    +desvincular(responsavel: Responsavel) void
  }
  class Responsavel {
    +id: int
    +equipeId: int
    +contaId: int
    +nomePessoaId: int
  }
  class EquipesSemResponsavelQuery {
    +listar(escalas: list~Escala~) list~Equipe~
  }
  class PedidoDesativacaoService {
    +pedir(conta: Conta, equipe: Equipe) PedidoDesativacao
    +aprovar(ator: Conta, pedido: PedidoDesativacao) void
    +recusar(ator: Conta, pedido: PedidoDesativacao) void
  }
  class PedidoDesativacao {
    +id: int
    +equipeId: int
    +solicitanteId: int
    +estado: EstadoPedido
    +criadoEm: datetime
  }
  class NaoEhResponsavelError
  class MinhasMissasService {
    +proximas(conta: Conta, agora: datetime) list~MissaDaEquipe~
  }
  class MissaDaEquipe {
    +data: date
    +diaSemana: str
    +horario: time
    +equipe: str
    +nomeOuDescricao: str
    +contatos: list~ContatoRodape~
  }
  class EquipeService {
    +desativar(equipe: Equipe) Equipe
  }
  class Equipe {
    +id: int
    +nome: str
    +ativa: bool
  }
  class Conta {
    <<App Contas>>
    +id: int
    +nome: str
    +estado: EstadoConta
  }
  class RegistroAcoesService {
    <<App Contas>>
    +registrar(ator: Conta, tipo: TipoAcao, alvo: str, antes: dict, depois: dict) void
  }

  ResponsaveisView --> ResponsavelService : vincular() / desvincular()
  ResponsavelService --> Responsavel : grava
  Responsavel --> Equipe : da Equipe (FK)
  Responsavel --> Conta : conta do Membro (FK, CASCADE)
  EquipesSemResponsavelView --> EquipesSemResponsavelQuery : listar()
  EquipesSemResponsavelQuery ..> Responsavel : conta só os de conta ATIVA
  PedidosDesativacaoView --> PedidoDesativacaoService : pedir() / aprovar() / recusar()
  PedidoDesativacaoService ..> NaoEhResponsavelError : lança se não é Responsável
  PedidoDesativacaoService --> PedidoDesativacao : grava
  PedidoDesativacaoService --> EquipeService : desativa ao aprovar
  PedidoDesativacaoService --> RegistroAcoesService : registra a aprovação
  MinhasMissasView --> MinhasMissasService : proximas()
  MinhasMissasService ..> Responsavel : Equipes da conta
  MinhasMissasService --> MissaDaEquipe : monta
```

### Notas do diagrama (4e)

- **O Responsável é sempre a conta de um Membro** (RN19). No Ministério, o
  vínculo é feito com a Equipe; no Solista e na Dupla, com o Nome de pessoa
  (`nomePessoaId`), para saber qual das duas pessoas tem conta (RF20.1). Uma
  Equipe pode ter vários Responsáveis.
- **O vínculo some com a conta** (RF08): a chave para a `Conta` usa
  `CASCADE`, e a Equipe continua. A conta desativada mantém o vínculo, mas
  ele deixa de contar.
- **`EquipesSemResponsavelQuery` olha as Escalas que importam**: a Escala em
  montagem e as publicadas do mês atual e do seguinte. Uma Equipe escalada
  nelas sem nenhum Responsável de conta `ATIVA` entra no painel e é
  destacada nas Células (RF20.2). O aviso nunca bloqueia a publicação (RN04,
  4d). *(proposta deste diagrama: o recorte das Escalas)*
- **O pedido de desativação** (RF20.3, RN10). Só um Responsável da Equipe
  pode pedir (`NaoEhResponsavelError`); o Coordenador ou o Admin aprova ou
  recusa. A aprovação desativa a Equipe pelo `EquipeService` do 4a e é
  registrada no RF41 (`DESATIVACAO_DE_EQUIPE`); a recusa não muda nada.
- **`MinhasMissasService` expande a Escala em missas com data** (RF37). Para
  cada Equipe da conta, lê as Escalas `PUBLICADA` do mês atual e do seguinte
  (janela do Anexo A) e monta uma `MissaDaEquipe` por Célula de fim de
  semana, por horário de Missa especial e por dia útil da Escala fixa da
  semana dentro do Período (cada segunda-feira às 19:00, por exemplo). Só
  entram as missas depois de `agora`, em ordem de data e horário. O Nome
  litúrgico vem de `NomeLiturgicoDia`, e a descrição, da Missa especial.
- **`MissaDaEquipe` já leva os contatos do Rodapé daquela Escala**, para que
  a PWA monte o "Avisar falta" (RF38) sem outra chamada. A mensagem e o link
  `wa.me` são montados na PWA; o backend não registra a falta (RI08).

## Parâmetros configuráveis do app Escala

Os valores do Anexo A usados por este app ficam em `ParametrosEscalaConfig`,
no módulo `escala/parametros.py`, lidos das configurações do projeto
(`settings`). Os contatos do Rodapé não são parâmetros: ficam no banco, por
Escala (RF16). *(proposta deste diagrama)*

| Atributo | Valor inicial | Consumidor |
|---|---|---|
| `horarios_sabado` | 07:30 e 18:30 | `GradeHorarios` |
| `horarios_domingo` | 08:00, 10:00, 18:00 e 20:00 | `GradeHorarios` |
| `horarios_semana` | segunda a sexta, 07:30 (Manhã) e 19:00 (Noite) | `GradeHorarios` |
| `frase_rodape` | "Caso não possam comparecer à missa, por favor avisar:" | `LayoutEscalaPdf` |
| `max_contatos_rodape` | 3 | `RodapeValidator` |
| `janela_minhas_missas_meses` | 2 (mês atual e seguinte) | `MinhasMissasService`, `EscalasPublicadasView` |

A grafia dos horários no PDF ("07:30h", "08h") é do `LayoutEscalaPdf`, não um
parâmetro (RN11).

## Notas gerais

- Estes diagramas são uma **proposta de decomposição inicial**, não uma
  decisão de arquitetura registrada. Ajuste-os se a implementação, feita
  com TDD (RNF07), mostrar um desenho de classes melhor.
- A montagem da Escala (cópia por posição, Células e Missas especiais) e a
  geração do PDF são módulos críticos do RNF07. O teste de ponta a ponta
  "Nova escala → Publicar e baixar PDF" passa pelos diagramas 4b, 4c e 4d.
