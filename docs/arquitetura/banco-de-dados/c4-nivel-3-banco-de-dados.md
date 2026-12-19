# Arquitetura C4 — Nível 3 (Banco de Dados) — App da Pastoral da Música

> Este documento abre o container **Banco de Dados** (PostgreSQL) do
> [Nível 2](../c4-nivel-2-containers.md) e mostra as entidades que ele guarda
> e como se relacionam. Fontes: o [glossário do domínio](../../../CONTEXT.md),
> o [Documento de Requisitos](../../requisitos/documento-de-requisitos-pastoral.md)
> (versão 1.0), o [Documento de Visão](../../requisitos/documento-de-visao-pastoral.md)
> (versão 1.1) e os Níveis 4 do backend, em
> [`docs/arquitetura/backend/`](../backend/).
>
> **Os nomes das tabelas correspondem aos models dos Níveis 4 do backend**,
> escritos em maiúsculas e com `_` (o model `NomeLiturgicoDia` vira
> `NOME_LITURGICO_DIA`). As classes que não são gravadas — serviços,
> validadores, objetos montados na hora, como `MissaDaEquipe` ou
> `ContextoPdf` — não aparecem aqui. Os nomes de domínio seguem o glossário.
>
> Este nível mostra só as entidades e os relacionamentos, sem colunas. O
> Nível 4 do banco (diagrama entidade-relacionamento completo, dicionário de
> dados, constraints e estratégia de migração) está em
> [`c4-nivel-4-banco-de-dados.md`](c4-nivel-4-banco-de-dados.md).

As 26 entidades estão em dois diagramas, para que cada um fique abaixo de 20
entidades, seguindo a skill c4-architecture: **3a** Contas, Escala e
Calendário (R1 e R4) e **3b** Música na Liturgia e Biblioteca (R2, R3 e R4).
A `CONTA` aparece nos dois, porque as duas áreas apontam para ela.

## Nível 3a — Contas, Escala e Calendário

```mermaid
---
title: "Nível 3a — Banco de Dados: Contas, Escala e Calendário"
---
erDiagram
    CONTA |o--o{ ACAO_ADMINISTRATIVA : "executa"
    CONTA ||--o{ RESPONSAVEL : "responde por Equipe"
    CONTA ||--o{ PEDIDO_DESATIVACAO : "pede"

    EQUIPE ||--o{ INTEGRANTE_EQUIPE : "formada por"
    NOME_PESSOA ||--o{ INTEGRANTE_EQUIPE : "compõe"
    EQUIPE ||--o{ RESPONSAVEL : "tem"
    NOME_PESSOA |o--o{ RESPONSAVEL : "identifica"
    EQUIPE ||--o{ PEDIDO_DESATIVACAO : "recebe"

    ESCALA ||--|{ CELULA : "contém"
    ESCALA ||--o{ NOME_LITURGICO_DIA : "nomeia sábados e domingos"
    ESCALA ||--o{ CONTATO_RODAPE : "tem no rodapé"
    ESCALA ||--o{ MISSA_ESPECIAL : "inclui"
    MISSA_ESPECIAL ||--|{ HORARIO_MISSA_ESPECIAL : "acontece em"

    EQUIPE |o--o{ CELULA : "escalada em"
    EQUIPE |o--o{ CELULA : "copiada para"
    EQUIPE |o--o{ HORARIO_MISSA_ESPECIAL : "escalada em"

    TENTATIVA_LOGIN
    DATA_ESPECIAL
```

### Notas do diagrama (3a)

- **`CONTA` é a conta pessoal, não a pastoral.** É o model de usuário do
  projeto (`AUTH_USER_MODEL`), com o papel (Membro, Coordenador ou Admin) e o
  estado (pendente, ativa ou desativada) em colunas, e não em tabelas de
  apoio. A Conta pendente recusada ou vencida e a conta excluída são
  apagadas de verdade (RF02, RF08); a desativada continua, com o e-mail
  preso a ela (RF07).
- **O que acontece quando a conta é apagada** (RF08) decide o lado "pai"
  de cada relacionamento com a `CONTA`:
  - `ACAO_ADMINISTRATIVA` fica com a chave nula (`SET_NULL`) e guarda o nome
    do autor como texto, por isso o lado da conta é `|o`;
  - `RESPONSAVEL` some junto (`CASCADE`), e a Equipe continua (RF20);
  - `PEDIDO_DESATIVACAO` também some junto (`CASCADE`): o pedido de quem
    saiu da pastoral deixa de fazer sentido. *(decidido em 19/12/2026)*
- **`TENTATIVA_LOGIN` e `DATA_ESPECIAL` não se ligam a nada, de propósito.**
  A tentativa de login é guardada pelo e-mail digitado, exista a conta ou
  não, para que o bloqueio não revele quem tem conta (RF03). A Data especial
  é só uma regra de calendário: a Escala grava os Nomes litúrgicos em
  `NOME_LITURGICO_DIA` na criação, e mudar uma Data especial não muda Escalas
  já criadas (RN07). A `ACAO_ADMINISTRATIVA` também guarda o alvo (a conta, a
  Escala ou a Equipe afetada) como texto, sem chave estrangeira, para
  continuar legível quando o alvo deixa de existir.
- **Uma tabela `EQUIPE` para os três tipos** (RN09). O Ministério só tem
  nome; a Dupla e o Solista têm um ou dois `INTEGRANTE_EQUIPE`, cada um
  ligado a um `NOME_PESSOA`, que é reaproveitado entre Equipes. A unicidade
  (a mesma Dupla em outra ordem é a mesma Dupla) é uma constraint do banco,
  sobre uma chave normalizada guardada na Equipe.
- **Não existe uma entidade "Escala fixa da semana" nem "Fim de semana".**
  Os dois são `CELULA`s da `ESCALA`: cada Célula diz se é de sábado, de
  domingo ou de um dia útil, e a posição (1º a 5º fim de semana, ou o dia da
  semana). A Escala nasce com todas as Células, por isso o lado delas é `|{`
  (uma ou mais).
- **A `CELULA` aponta duas vezes para a `EQUIPE`**: a Equipe escalada e a
  Equipe copiada da Escala anterior (RN02), usada para marcar a Célula como
  trocada. As duas chaves são opcionais — a Célula pode estar vazia durante
  a montagem (RN04), e o 5º fim de semana nunca é copiado — e usam `PROTECT`,
  para que o banco recuse excluir uma Equipe já escalada (RN10). O mesmo
  vale para o `HORARIO_MISSA_ESPECIAL`.
- **A Missa especial tem um ou mais horários** (RN08), cada um com a sua
  Equipe. A troca de horário num sábado ou domingo (Sábado de Aleluia às 20h)
  não é uma Missa especial: é um campo da própria `CELULA`.
- **`NOME_LITURGICO_DIA` e `CONTATO_RODAPE` são da Escala, não globais.**
  Cada Escala guarda os seus Nomes litúrgicos (editáveis só nela, RF12.3) e
  o seu Rodapé (copiado da anterior, RF16). O Rodapé é `o{` porque a Escala
  de partida não tem Rodapé: ele é definido na primeira Escala montada no
  app. O limite de 3 contatos é garantido também pelo banco (ver o Nível 4).
- **Só uma Escala em montagem por vez, e uma Escala por mês** (RN03): as
  duas regras são constraints do banco (`UNIQUE (mes, ano)` e um índice
  único parcial sobre o estado `EM_MONTAGEM`). Excluir a Escala em montagem
  apaga junto as Células, os Nomes litúrgicos, o Rodapé e as Missas
  especiais (`CASCADE`).
- **`RESPONSAVEL` e `PEDIDO_DESATIVACAO` são da R4** (Épico 5); as outras
  entidades deste diagrama são da R1. Na Dupla e no Solista, o Responsável
  também aponta para o `NOME_PESSOA`, para saber qual das pessoas tem conta
  (RF20.1); no Ministério, essa chave fica vazia, por isso `|o`.

## Nível 3b — Música na Liturgia e Biblioteca

```mermaid
---
title: "Nível 3b — Banco de Dados: Música na Liturgia e Biblioteca"
---
erDiagram
    ARTIGO |o--o| VERSAO_ARTIGO : "publicada"
    ARTIGO |o--o| VERSAO_ARTIGO : "em trabalho"
    VERSAO_ARTIGO ||--o{ CITACAO : "cita"
    DOCUMENTO ||--o{ CITACAO : "citado em"
    ARTIGO ||--o{ CONTAGEM_VISITAS : "contado em"

    CONTA |o--o{ MUSICA : "inclui"
    CONTA |o--o{ CIFRA : "escreve"
    CONTA ||--o{ FAVORITA : "marca"
    CONTA |o--o{ ENTRADA_HISTORICO : "registra"

    MUSICA ||--o{ CIFRA : "tem"
    MUSICA ||--o{ FAVORITA : "recebe"
    MUSICA }o--o{ EVENTO : "usada em"

    MARCA_VISITA_DO_DIA
```

### Notas do diagrama (3b)

- **O Artigo separa a versão publicada da versão em trabalho** (RN13). O
  `ARTIGO` guarda o endereço e o estado e aponta para até duas
  `VERSAO_ARTIGO`: a `publicada`, que está no ar, e a `em trabalho`, em
  Rascunho ou Em revisão. As duas chaves ficam no `ARTIGO`, são opcionais e
  únicas, e cada versão ocupa uma só das duas. Assim, um Artigo Publicado
  pode ter uma nova versão Em revisão sem sair do ar (RF21.4). Não há
  histórico de versões: a versão aprovada substitui a publicada.
- **As Citações pertencem à versão, não ao Artigo** (RF23): uma nova versão
  pode corrigir uma Citação sem mexer na publicada. O `DOCUMENTO` é
  compartilhado entre os Artigos e não pode ser apagado enquanto for citado
  (`PROTECT`). *(decidido em 19/12/2026)*
- **Parte da missa e Tempo litúrgico não são entidades.** São as listas fixas
  do Anexo A (enums do app Calendário), guardadas como `ArrayField` na
  `VERSAO_ARTIGO` e na `MUSICA`. É assim que a Biblioteca acha os Artigos da
  mesma Parte (RF33) sem uma chave entre as duas áreas. Já o `EVENTO` é uma
  tabela, mantida pelos Coordenadores (Anexo A), ligada à `MUSICA` por uma
  tabela de junção muitos-para-muitos.
- **O contador de visitas guarda só contagens** (RNF08.3, RI12).
  `CONTAGEM_VISITAS` tem uma linha por Artigo, dia e origem (`UNIQUE`), com
  as leituras e os visitantes únicos. `MARCA_VISITA_DO_DIA` guarda só o hash
  do identificador do visitante com o Artigo e o dia, e **não se liga a
  nada, de propósito**: não aponta para o Artigo nem para uma conta, e as
  marcas de dias anteriores são apagadas todo dia (RN21).
- **Quem incluiu fica, mesmo depois que a conta é apagada** (RNF08.4).
  `MUSICA`, `CIFRA` e `ENTRADA_HISTORICO` guardam a chave da conta
  (`SET_NULL`, por isso `|o`) e o nome como texto. A `FAVORITA` é pessoal e
  some com a conta (`CASCADE`); `UNIQUE (conta, musica)`.
- **A Favorita marca a Música, não a Cifra** (RF34). A Cifra pertence a uma
  Música só, e apagar a Música apaga as suas Cifras e as Favoritas dela
  (`CASCADE`).
- **`ENTRADA_HISTORICO` não aponta para a Música nem para a Cifra.** Guarda o
  tipo e o id do item e uma descrição em texto, porque o Histórico de
  publicações (RF32) continua registrando o item depois que o Admin o apaga
  de vez.
- **Releases:** a Música na Liturgia é da R2 e a Biblioteca, da R3. As
  Sugestões para a missa (R4) não gravam nada (RI08).

## Fora dos diagramas

As tabelas que o Django e as bibliotecas criam sozinhas não são do domínio e
não aparecem nos diagramas:

- as sessões (`django_session`), que encerram junto com a conta (Nível 4 de
  Contas, 4b);
- o cache do Django (`DatabaseCache`), usado pelos limites por IP e pelas
  solicitações de redefinição de senha;
- as tabelas do Django Admin, de migrações e de permissões do Django
  (`django_admin_log`, `django_migrations`, `auth_permission` e afins).

O token da redefinição de senha não tem tabela: é o gerador do próprio
Django, que depende do hash da senha (Nível 4 de Contas, 4b).

## Referências

- [`CONTEXT.md`](../../../CONTEXT.md) — glossário do domínio (fonte dos nomes
  das entidades).
- [Documento de Requisitos](../../requisitos/documento-de-requisitos-pastoral.md)
  e [Documento de Visão](../../requisitos/documento-de-visao-pastoral.md).
- [Nível 2 — Containers](../c4-nivel-2-containers.md), onde o Banco de Dados
  aparece como um único container.
- Níveis 4 do backend, cujos models correspondem às tabelas deste nível:
  [Contas](../backend/c4-nivel-4-contas.md),
  [Escala](../backend/c4-nivel-4-escala.md),
  [Calendário](../backend/c4-nivel-4-calendario.md),
  [Música na Liturgia](../backend/c4-nivel-4-musica-na-liturgia.md) e
  [Biblioteca](../backend/c4-nivel-4-biblioteca.md).
- ADRs em [`docs/adr/`](../../adr/), em especial a 0001 (versões do Artigo e
  Link de prévia).
- [`c4-nivel-4-banco-de-dados.md`](c4-nivel-4-banco-de-dados.md) — Nível 4
  (diagrama entidade-relacionamento completo, dicionário de dados,
  constraints e estratégia de migração), que detalha este arquivo.
