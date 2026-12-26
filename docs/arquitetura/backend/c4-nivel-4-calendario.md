# Arquitetura C4 — Nível 4 (Calendário Litúrgico) — App da Pastoral da Música

> Detalha, em diagrama de classes, o app **Calendário Litúrgico**, desenhado
> no [Nível 3 do backend](c4-nivel-3-backend.md). Cobre o cálculo do Nome
> litúrgico do domingo e do sábado (RF12.1, RF12.2, RN05, RN06), o Tempo
> litúrgico do dia e a cor (RN14), as Datas especiais (RF13, RN07) e as
> listas da classificação litúrgica (Partes da missa e Tempos litúrgicos,
> Anexo A).
>
> É o único app que **não chama nenhum outro** (ver as notas do Nível 3).
> Ele é chamado por três:
>
> - **Escala:** `NomeLiturgicoService.nomesDoPeriodo` e
>   `DatasAvisoService.avisosDoPeriodo`, ao criar a Escala (ver o
>   [Nível 4 da Escala](c4-nivel-4-escala.md), 4b);
> - **Música na Liturgia:** `TempoLiturgicoService.tempoDoDia`, na página
>   inicial (R2; ver o [Nível 4 da Música na Liturgia](c4-nivel-4-musica-na-liturgia.md), 4b);
> - **Biblioteca:** `TempoLiturgicoService.tempoDoDia`, nas Sugestões para
>   a missa (R4; ver o [Nível 4 da Biblioteca](c4-nivel-4-biblioteca.md), 4d).
>
> Os enums `TempoLiturgico` e `ParteDaMissa` (4a) também são importados
> pela Música na Liturgia e pela Biblioteca, para classificar Artigos e
> Músicas.
>
> **Endpoints deste app:**
>
> | Endpoint | Acesso | View |
> |---|---|---|
> | `GET`, `POST /api/datas-especiais/` | Coordenador | `DatasEspeciaisView` |
> | `PUT`, `DELETE /api/datas-especiais/{id}/` | Coordenador | `DataEspecialView` |
>
> As Datas especiais móveis não têm endpoint: são mantidas pelo Admin no
> Django Admin (`DataEspecialAdmin`, RF13.2).

Há dois diagramas: **4a** Nome litúrgico e Tempo litúrgico e **4b** Datas
especiais e avisos. Cada diagrama tem no máximo 20 elementos e um título
próprio, seguindo a skill c4-architecture; classes compartilhadas (como
`DatasDoAno` ou `DataEspecial`) aparecem nos dois.

## Nível 4a — Nome litúrgico e Tempo litúrgico

```mermaid
---
title: "Nível 4a — Calendário: Nome litúrgico e Tempo litúrgico"
---
classDiagram
  class NomeLiturgicoService {
    +nomeDoDomingo(data: date) str
    +nomeDoSabado(data: date) str
    +nomesDoPeriodo(datas: list~date~) dict
  }
  class RegraNomeDomingo {
    <<interface>>
    +nome(domingo: date, ano: DatasDoAno) str
  }
  class DataEspecialQueDaNome {
    +nome(domingo: date, ano: DatasDoAno) str
  }
  class DomingoDePascoa {
    +nome(domingo: date, ano: DatasDoAno) str
  }
  class DomingoComNomeProprio {
    +nome(domingo: date, ano: DatasDoAno) str
  }
  class NumeracaoDoTempo {
    +nome(domingo: date, ano: DatasDoAno) str
  }
  class DatasDoAno {
    +pascoa: date
    +cinzas: date
    +pentecostes: date
    +primeiroDomingoAdvento: date
    +batismoDoSenhor: date
    +cristoRei: date
    +de(ano: int) DatasDoAno
  }
  class AlgarismoRomano {
    +de(numero: int) str
  }
  class TempoLiturgicoService {
    +tempoDoDia(data: date) TempoDoDia
  }
  class TempoDoDia {
    +tempo: TempoLiturgico
    +rotulo: str
    +cor: CorLiturgica
  }
  class TempoLiturgico {
    <<enumeration>>
    ADVENTO
    NATAL
    QUARESMA
    PASCOA
    COMUM
  }
  class CorLiturgica {
    <<enumeration>>
    ROXO
    BRANCO
    VERMELHO
    VERDE
  }
  class ParteDaMissa {
    <<enumeration>>
    ENTRADA
    ATO_PENITENCIAL
    GLORIA
    SALMO
    ACLAMACAO
    OFERTORIO
    SANTO
    CORDEIRO
    COMUNHAO
    FINAL
  }
  class ResolvedorDatasEspeciais {
    +ocorrencias(inicio: date, fim: date) list~OcorrenciaDataEspecial~
  }

  NomeLiturgicoService --> RegraNomeDomingo : aplica em ordem de precedência
  RegraNomeDomingo <|.. DataEspecialQueDaNome
  RegraNomeDomingo <|.. DomingoDePascoa
  RegraNomeDomingo <|.. DomingoComNomeProprio
  RegraNomeDomingo <|.. NumeracaoDoTempo
  DataEspecialQueDaNome --> ResolvedorDatasEspeciais : Datas que dão nome
  NumeracaoDoTempo --> AlgarismoRomano : numera o domingo
  NomeLiturgicoService --> DatasDoAno : calcula a Páscoa do ano
  TempoLiturgicoService --> DatasDoAno : limites dos tempos
  TempoLiturgicoService --> TempoDoDia : devolve
  TempoDoDia --> TempoLiturgico : tem
  TempoDoDia --> CorLiturgica : tem
```

### Notas do diagrama (4a)

- **A precedência da RN05 vira uma lista de regras.** O
  `NomeLiturgicoService` guarda as quatro `RegraNomeDomingo` na ordem da
  RN05 e devolve o nome da primeira que responder; as outras devolvem
  `None`. Assim, "quando duas regras disputam o mesmo domingo, vale a que
  aparece primeiro" é a própria ordem da lista, e cada regra é testada
  sozinha:
  1. `DataEspecialQueDaNome` — Datas especiais que dão nome, incluídas pelo
     Coordenador, no próprio domingo;
  2. `DomingoDePascoa`;
  3. `DomingoComNomeProprio` — a tabela da RN05 (Ramos, Misericórdia,
     Ascensão, Pentecostes, Trindade, Cristo Rei, Sagrada Família, Epifania,
     Batismo, Natal, Santa Maria, Assunção, Todos os Santos, São Pedro e São
     Paulo, Finados), incluídas as solenidades transferidas para o domingo
     no Brasil;
  4. `NumeracaoDoTempo` — I a IV do Advento, I a V da Quaresma, II a VI da
     Páscoa e Tempo Comum, contado para a frente até a Quaresma e de trás
     para a frente a partir de Cristo Rei (XXXIV) depois de Pentecostes.
- **`DatasDoAno` calcula as datas-base uma vez por ano** a partir de
  `dateutil.easter` (Páscoa, Cinzas = Páscoa − 46, Pentecostes = Páscoa + 49,
  I Domingo do Advento = domingo entre 27/11 e 03/12, Batismo do Senhor,
  Cristo Rei). É uma função pura, com cache por ano (`lru_cache`). Um
  domingo do Advento pertence ao ano litúrgico seguinte, e a numeração do
  Tempo Comum depende das datas dos dois anos; por isso as regras recebem
  `DatasDoAno` e não só a data.
- **O nome do sábado segue a RN06**: é o nome do domingo seguinte, salvo
  quando o próprio sábado é uma Data especial que dá nome (Sábado Santo →
  "Sábado de Aleluia"; 01/11 num sábado → "Todos os Santos"). As Datas que
  dão nome no sábado vêm do mesmo `ResolvedorDatasEspeciais` do 4b.
- **O formato é sempre o nome completo**, com o número em algarismos romanos
  (`AlgarismoRomano`) e sem o ano litúrgico (RN05): "XII Domingo do Tempo
  Comum".
- **`TempoLiturgicoService` aplica a RN14.** O Tríduo Pascal é um caso
  especial: para a classificação e os filtros, `tempo` é `QUARESMA`, mas o
  `rotulo` é "Tríduo Pascal" e a `cor` é a do dia: `BRANCO` na
  Quinta-feira Santa e no Sábado Santo, `VERMELHO` na Sexta-feira da Paixão,
  como as páginas públicas mostram (RF24.1). As Sugestões para a missa usam só o `tempo` (RN18). O
  Natal vai de 25/12 até o Batismo do Senhor, inclusive quando o Batismo cai
  numa segunda-feira.
- **"Hoje" é sempre no fuso de Brasília.** Quem chama passa a data, obtida
  com `timezone.localdate()` (`TIME_ZONE = "America/Sao_Paulo"`, RNF09); o
  app nunca usa a data do servidor em UTC.
- **`ParteDaMissa` e `TempoLiturgico` são as listas fixas do Anexo A**
  (`TextChoices` do Django), usadas pelos Artigos e pelas Músicas. Ficam aqui
  porque o Tempo litúrgico já é deste app; a ordem de `ParteDaMissa` é a da
  missa e é a ordem das Sugestões (RN18). *(proposta do Nível 3)*
- **As cores são parâmetros** (Anexo A), lidas de `ParametrosCalendarioConfig`
  pelo `TempoLiturgicoService`.
- **Testes de propriedade** (RNF07, L05). As regras são funções puras sobre
  datas, o que permite comparar o cálculo com tabelas conhecidas de vários
  anos (Páscoa, Datas móveis e Nomes litúrgicos) e testar propriedades,
  como "todo domingo recebe exatamente um nome" e "o Tempo Comum nunca passa
  de XXXIV". É o módulo crítico com a regra mais difícil do projeto.

## Nível 4b — Datas especiais e avisos

```mermaid
---
title: "Nível 4b — Calendário: Datas especiais e avisos"
---
classDiagram
  class DatasEspeciaisView {
    +get(request) Response
    +post(request) Response
  }
  class DataEspecialView {
    +put(request, id: int) Response
    +delete(request, id: int) Response
  }
  class DataEspecialAdmin {
    <<Django Admin>>
    +get_queryset(request) QuerySet
  }
  class DataEspecialService {
    +salvar(ator: Conta, data: DataEspecial) DataEspecial
    +excluir(ator: Conta, data: DataEspecial) void
  }
  class DataEspecialValidator {
    +validar(data: DataEspecial) void
  }
  class DataEspecialInvalidaError
  class DataMovelSoAdminError
  class DataEspecial {
    +id: int
    +descricao: str
    +tipo: TipoDataEspecial
    +dia: int
    +mes: int
    +dataAvulsa: date
    +diasDesdePascoa: int
    +daNome: bool
    +disparaAviso: bool
  }
  class TipoDataEspecial {
    <<enumeration>>
    MOVEL
    FIXA
    AVULSA
  }
  class ResolvedorDatasEspeciais {
    +ocorrencias(inicio: date, fim: date) list~OcorrenciaDataEspecial~
  }
  class OcorrenciaDataEspecial {
    +data: date
    +descricao: str
    +daNome: bool
    +disparaAviso: bool
  }
  class DatasAvisoService {
    +avisosDoPeriodo(inicio: date, fim: date) list~OcorrenciaDataEspecial~
  }
  class DatasDoAno {
    +pascoa: date
    +de(ano: int) DatasDoAno
  }
  class CargaDatasEspeciais {
    <<migração de dados>>
    +carregar() void
  }
  class EhCoordenador {
    <<App Contas>>
    +has_permission(request, view) bool
  }

  DatasEspeciaisView --> EhCoordenador : Coordenador ou Admin
  DatasEspeciaisView --> DataEspecialService : salvar()
  DataEspecialView --> DataEspecialService : salvar() / excluir()
  DataEspecialAdmin --> DataEspecialService : salvar() / excluir()
  DataEspecialService --> DataEspecialValidator : valida os campos do tipo
  DataEspecialValidator ..> DataEspecialInvalidaError : lança se faltar campo ou não dá nome nem aviso
  DataEspecialService ..> DataMovelSoAdminError : lança se o Coordenador mexe em MOVEL
  DataEspecialService ..> DataEspecial : grava
  DataEspecial --> TipoDataEspecial : tem
  ResolvedorDatasEspeciais ..> DataEspecial : lê todas
  ResolvedorDatasEspeciais --> DatasDoAno : resolve as móveis
  ResolvedorDatasEspeciais --> OcorrenciaDataEspecial : produz
  DatasAvisoService --> ResolvedorDatasEspeciais : só as que disparam aviso
  CargaDatasEspeciais ..> DataEspecial : cria as iniciais
```

### Notas do diagrama (4b)

- **Uma tabela, três tipos** (RN07). Cada `DataEspecial` usa os campos do
  seu tipo: `diasDesdePascoa` na móvel (Páscoa ± N dias), `dia` e `mes` na
  fixa e `dataAvulsa` na avulsa. O `DataEspecialValidator` confere que os
  campos do tipo estão preenchidos e os outros vazios, e que a Data dá nome,
  dispara aviso ou as duas coisas. Uma `CHECK` constraint no banco repete a
  regra.
- **O Coordenador mantém só as fixas e as avulsas; as móveis são do Admin**
  (RF13.1, RF13.2, RN12). As duas portas — a API da PWA e o Django Admin —
  passam pelo mesmo `DataEspecialService`, que recusa com
  `DataMovelSoAdminError` qualquer mudança de um Coordenador numa Data
  móvel. O `DataEspecialAdmin` só aparece para o Admin.
- **`ResolvedorDatasEspeciais` transforma as regras em datas.** Para um
  intervalo (o Período da Escala, ou o domingo e o sábado do 4a), ele
  calcula em que dia cai cada Data especial — a móvel a partir da Páscoa de
  cada ano do intervalo, a fixa em cada ano, a avulsa só no seu dia — e
  devolve `OcorrenciaDataEspecial` em ordem de data. O Período de dezembro
  pode atravessar o ano (RN01: a Escala de dezembro/2028 inclui 01/01/2029),
  por isso o resolvedor sempre trabalha com intervalo, não com mês.
- **`DatasAvisoService` é o que a Escala chama** (RF12.4). Ele filtra as
  ocorrências com `disparaAviso`; as que dão nome são usadas pelo 4a.
- **As Datas especiais iniciais do Anexo A entram por migração de dados**
  (`CargaDatasEspeciais`): as de aviso (Cinzas, Ramos, Quinta-feira Santa,
  Sexta-feira Santa, Vigília Pascal, Páscoa, Pentecostes, Corpus Christi,
  São Sebastião, N. Sra. Aparecida, Finados, Imaculada Conceição, Natal,
  Santa Maria, Mãe de Deus) e o Sábado Santo, que dá nome no sábado. Os
  nomes da tabela da RN05 não são Datas especiais: estão no código de
  `DomingoComNomeProprio` (4a), porque dependem de regras como "o domingo
  seguinte quando 15/08 não cai em domingo". *(proposta deste diagrama)*
- **Mudar uma Data especial não muda Escalas já criadas.** Os nomes e os
  avisos são lidos na criação da Escala e gravados nela (ver o 4b da
  Escala).

## Parâmetros configuráveis do app Calendário

Os valores do Anexo A usados por este app ficam em
`ParametrosCalendarioConfig`, no módulo `calendario/parametros.py`, lidos das
configurações do projeto (`settings`). As Datas especiais não são
parâmetros: ficam no banco, com a carga inicial por migração.
*(proposta deste diagrama)*

| Atributo | Valor inicial | Consumidor |
|---|---|---|
| `cores_tempos` | Advento: roxo; Natal: branco; Quaresma: roxo; Tríduo Pascal: branco na Quinta-feira Santa e no Sábado Santo, vermelho na Sexta-feira da Paixão; Páscoa: branco; Tempo Comum: verde | `TempoLiturgicoService` |

As Partes da missa são o enum `ParteDaMissa` (4a): uma mudança na lista exige
migração, porque Artigos e Músicas guardam os valores.

## Notas gerais

- Estes diagramas são uma **proposta de decomposição inicial**, não uma
  decisão de arquitetura registrada. Ajuste-os se a implementação, feita
  com TDD (RNF07), mostrar um desenho de classes melhor.
- O calendário litúrgico é um módulo crítico do RNF07, e o risco L05 (erro
  no calendário) é mitigado aqui: testes de propriedade, Nome litúrgico
  editável na Escala (RF12.3) e Datas especiais editáveis (RF13).
