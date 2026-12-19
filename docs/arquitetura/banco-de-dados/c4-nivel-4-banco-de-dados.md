# Arquitetura C4 — Nível 4 (Banco de Dados) — App da Pastoral da Música

> Este documento detalha o [Nível 3 do banco de dados](c4-nivel-3-banco-de-dados.md):
> traz as colunas de cada entidade, o dicionário de dados, as constraints e a
> estratégia de migração. Fontes: o [glossário do domínio](../../../CONTEXT.md),
> o [Documento de Requisitos](../../requisitos/documento-de-requisitos-pastoral.md)
> (versão 1.0, em especial o Anexo A), o [Documento de Visão](../../requisitos/documento-de-visao-pastoral.md)
> (versão 1.1) e os Níveis 4 do backend, em
> [`docs/arquitetura/backend/`](../backend/).
>
> **Os nomes das tabelas e das colunas correspondem aos models dos Níveis 4
> do backend.** Nos diagramas de classes os atributos estão em `camelCase`
> (`inicioPeriodo`); no banco, como no Python, em `snake_case`
> (`inicio_periodo`). As chaves estrangeiras levam o sufixo `_id`, como o
> Django as cria.
>
> O banco é **PostgreSQL em desenvolvimento, CI e produção**, sempre via
> Docker (Visão 9.2). Por isso este nível usa sem receio recursos próprios do
> PostgreSQL — `ArrayField`, `SearchVectorField`, índices GIN e índices únicos
> parciais —, ao contrário de um projeto que precise rodar em dois bancos.

As 26 entidades e a tabela de junção `MUSICA_EVENTO` estão em dois
diagramas, com a mesma divisão do Nível 3, para que cada um fique abaixo de
20 entidades, seguindo a skill c4-architecture: **4a** Contas, Escala e
Calendário e **4b** Música na Liturgia e Biblioteca. A `CONTA` aparece nos
dois, completa só no 4a.

## Nível 4a — Contas, Escala e Calendário

```mermaid
---
title: "Nível 4a — Banco de Dados: Contas, Escala e Calendário"
---
erDiagram
    CONTA {
        bigint id PK
        string nome "nome de exibição"
        string email UK "minúsculas, sem espaços nas pontas; é o login"
        string password "hash do Django, nunca texto plano"
        string papel "membro | coordenador | admin"
        string estado "pendente | ativa | desativada"
        datetime ciencia_privacidade_em "ciência do aviso (RNF08.1)"
        datetime criada_em
        datetime last_login "nullable"
    }

    TENTATIVA_LOGIN {
        bigint id PK
        string email "e-mail digitado, normalizado; sem FK"
        datetime momento
    }

    ACAO_ADMINISTRATIVA {
        bigint id PK
        bigint ator_id FK "nullable, SET_NULL"
        string ator_nome "nome do autor como texto"
        string tipo "um dos 9 valores de TipoAcao"
        string alvo "conta, Escala ou Equipe, como texto"
        json antes "só o que mudou"
        json depois "só o que mudou"
        datetime momento
    }

    EQUIPE {
        bigint id PK
        string tipo "ministerio | dupla | solista"
        string nome "nome exibido"
        string chave "nome normalizado; na Dupla, os dois em ordem alfabética"
        boolean ativa "default true"
    }

    NOME_PESSOA {
        bigint id PK
        string nome
        string nome_normalizado UK "minúsculas, sem acentos e espaços extras"
    }

    INTEGRANTE_EQUIPE {
        bigint id PK
        bigint equipe_id FK
        bigint nome_pessoa_id FK
        smallint ordem "1 ou 2; ordem do primeiro cadastro"
    }

    ESCALA {
        bigint id PK
        smallint mes "1 a 12"
        smallint ano
        string estado "em_montagem | publicada"
        boolean eh_partida "default false"
        int versao "travamento otimista; começa em 1"
        date inicio_periodo "sábado do 1º fim de semana"
        date fim_periodo "sexta antes do 1º fim de semana do mês seguinte"
        string alterada_por "nome de quem salvou por último"
        datetime publicada_em "nullable"
        datetime criada_em
    }

    CELULA {
        bigint id PK
        bigint escala_id FK
        string dia "sabado | domingo | dia_util"
        smallint posicao "fim de semana 1 a 5, ou segunda (1) a sexta (5)"
        time horario "horário padrão do Anexo A"
        time horario_especial "nullable; só sábado e domingo"
        bigint equipe_id FK "nullable, PROTECT"
        bigint equipe_copiada_id FK "nullable, PROTECT"
        boolean trocada "default false"
        string vazia_por "nullable: equipe_desativada"
    }

    NOME_LITURGICO_DIA {
        bigint id PK
        bigint escala_id FK
        date data "um sábado ou um domingo do Período"
        string nome "algarismos romanos, nome completo"
        boolean editado "default false"
    }

    CONTATO_RODAPE {
        bigint id PK
        bigint escala_id FK
        smallint ordem "1 a 3"
        string nome
        string telefone "DDD + número"
    }

    MISSA_ESPECIAL {
        bigint id PK
        bigint escala_id FK
        string descricao "ex.: Quarta-feira de Cinzas"
        date data "dentro do Período da Escala"
    }

    HORARIO_MISSA_ESPECIAL {
        bigint id PK
        bigint missa_id FK
        time horario "nullable: Sexta-feira Santa"
        bigint equipe_id FK "nullable, PROTECT"
    }

    RESPONSAVEL {
        bigint id PK
        bigint equipe_id FK
        bigint conta_id FK "CASCADE"
        bigint nome_pessoa_id FK "nullable; vazio no Ministério"
    }

    PEDIDO_DESATIVACAO {
        bigint id PK
        bigint equipe_id FK
        bigint solicitante_id FK "CASCADE"
        string estado "pendente | aprovado | recusado"
        datetime criado_em
        datetime decidido_em "nullable"
    }

    DATA_ESPECIAL {
        bigint id PK
        string descricao
        string tipo "movel | fixa | avulsa"
        smallint dia "nullable; só na fixa"
        smallint mes "nullable; só na fixa"
        date data_avulsa "nullable; só na avulsa"
        smallint dias_desde_pascoa "nullable; só na móvel"
        boolean da_nome
        boolean dispara_aviso
    }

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
```

## Nível 4b — Música na Liturgia e Biblioteca

```mermaid
---
title: "Nível 4b — Banco de Dados: Música na Liturgia e Biblioteca"
---
erDiagram
    CONTA {
        bigint id PK
        string nome
    }

    ARTIGO {
        bigint id PK
        string slug UK "endereço público"
        string estado "rascunho | em_revisao | publicado"
        bigint publicada_id FK, UK "nullable, PROTECT"
        bigint em_trabalho_id FK, UK "nullable, PROTECT"
        datetime publicado_em "nullable"
        datetime atualizado_em "nullable; correção pequena"
    }

    VERSAO_ARTIGO {
        bigint id PK
        string titulo
        string resumo "até 200 caracteres"
        text corpo_markdown
        string imagem_capa "nullable; caminho no volume de mídia"
        string texto_alternativo "obrigatório com capa"
        string[] partes "ParteDaMissa; zero ou mais"
        string[] tempos "TempoLiturgico; zero ou mais"
        string token_previa UK "nullable; só Em revisão"
        string revisor_nome "nunca público (RI11)"
        date revisado_em "nullable"
    }

    CITACAO {
        bigint id PK
        bigint versao_id FK
        smallint numero "marca no texto"
        bigint documento_id FK "PROTECT"
        string trecho "ex.: IGMR 47-48"
        string link "página exata ou o Documento"
    }

    DOCUMENTO {
        bigint id PK
        string nome UK "ex.: IGMR"
        string autor
        string link_oficial
    }

    CONTAGEM_VISITAS {
        bigint id PK
        bigint artigo_id FK
        date dia "fuso de Brasília"
        string origem "domínio do referer ou direto"
        int leituras "default 0"
        int visitantes_unicos "default 0"
    }

    MARCA_VISITA_DO_DIA {
        bigint id PK
        string hash UK "SHA-256 de identificador + Artigo + dia"
        date dia "apagada no dia seguinte"
    }

    MUSICA {
        bigint id PK
        string titulo
        text letra "obrigatória sem Cifra"
        string autor_da_cancao
        string[] partes "ParteDaMissa; ao menos uma"
        string[] tempos "TempoLiturgico; vazio = qualquer tempo"
        string link_youtube
        string link_spotify
        bigint incluida_por_id FK "nullable, SET_NULL"
        string incluida_por_nome "nome como texto (RNF08.4)"
        boolean oculta "default false"
        tsvector busca "título, letra e autor; índice GIN"
        datetime criada_em
        datetime atualizada_em
    }

    CIFRA {
        bigint id PK
        bigint musica_id FK
        text chordpro
        string tom "ex.: G, Bb, F#m"
        string rotulo_versao "opcional"
        string link_origem "opcional"
        bigint autor_id FK "nullable, SET_NULL"
        string autor_nome "nome como texto (RNF08.4)"
        boolean oculta "default false"
        boolean oculta_com_a_musica "default false"
        datetime criada_em
        datetime atualizada_em
    }

    EVENTO {
        bigint id PK
        string nome UK "ex.: casamento, batismo"
    }

    MUSICA_EVENTO {
        bigint id PK
        bigint musica_id FK
        bigint evento_id FK
    }

    FAVORITA {
        bigint id PK
        bigint conta_id FK "CASCADE"
        bigint musica_id FK "CASCADE"
        datetime criada_em
    }

    ENTRADA_HISTORICO {
        bigint id PK
        string tipo_item "musica | cifra"
        bigint item_id "sem FK: o item pode ser apagado"
        string item_descricao "título no momento da ação"
        string acao "incluiu | alterou | ocultou | restaurou | apagou"
        bigint pessoa_id FK "nullable, SET_NULL"
        string pessoa_nome "nome como texto"
        datetime momento
    }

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
    MUSICA ||--o{ MUSICA_EVENTO : "classificada em"
    EVENTO ||--o{ MUSICA_EVENTO : "classifica"
```

---

## Dicionário de dados

Os tipos são os campos do Django (`models.*` e `django.contrib.postgres`),
não os tipos físicos do PostgreSQL; a coluna "Constraints" diz o que o banco
garante. Todos os `id` são **`BigAutoField`**, o padrão do Django
(`DEFAULT_AUTO_FIELD`), e as chaves estrangeiras seguem o mesmo tipo. Os
`DateTimeField` são gravados como `timestamp with time zone` (`USE_TZ =
True`); os `DateField` são dias no fuso de Brasília (RNF09).

Os campos de escolha (`choices`) são gravados em minúsculas no banco
(`em_montagem`); os enums dos diagramas de classes (`EM_MONTAGEM`) são os
nomes no Python. Os tamanhos dos `CharField` que o Documento de Requisitos
não fixa foram definidos aqui: largos o bastante para os casos reais e
conferidos de novo nos serializers. *(decidido em 19/12/2026)*

Entre parênteses, ao lado do nome, a release em que a tabela entra; as sem
indicação são da R1.

### `CONTA`

Conta pessoal de quem usa a área restrita; é o model de usuário do projeto
(`AUTH_USER_MODEL`, herda de `AbstractBaseUser`). Ver o
[Nível 4 de Contas](../backend/c4-nivel-4-contas.md).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno da conta. |
| `nome` | CharField(150) | NOT NULL | Nome mostrado na área restrita, no Histórico de publicações e no registro de ações. Alterável pela própria pessoa (RF05). |
| `email` | EmailField(254) | NOT NULL, **UNIQUE** | Login. Gravado em minúsculas e sem espaços nas pontas pelo `EmailNormalizer`, para que o `UNIQUE` valha sem depender de maiúsculas (RF01.2). A conta desativada mantém o e-mail (RF07); a recusada e a excluída o liberam, porque a linha é apagada. |
| `password` | CharField(128) | NOT NULL | Hash da senha (hasher padrão do Django); nunca texto plano (RNF05). Nome herdado do `AbstractBaseUser`. |
| `papel` | CharField(20) | NOT NULL, choices, default `membro` | `membro` \| `coordenador` \| `admin` (RN12). O `admin` só é criado pelo `CriarAdminCommand`. |
| `estado` | CharField(20) | NOT NULL, choices, default `pendente` | `pendente` \| `ativa` \| `desativada`. Não há `recusada` nem `excluida`: as duas apagam a linha (RF02.3, RF08). |
| `ciencia_privacidade_em` | DateTimeField | NOT NULL | Quando a pessoa deu ciência do aviso de privacidade (RF01, RNF08.1). Sem ela, o cadastro é recusado. |
| `criada_em` | DateTimeField | NOT NULL, auto | Data do cadastro; base do prazo de 30 dias da Conta pendente (RF02.4). |
| `last_login` | DateTimeField | nullable | Herdado do `AbstractBaseUser`. Entra no token de redefinição de senha, que deixa de valer depois de um novo login (Nível 4 de Contas, 4b). |
| — | — | **UNIQUE** parcial (`papel`) `WHERE papel = 'admin'` | No máximo um Admin (RF06). |

`is_active` e `is_staff`, que o Django e o Django Admin consultam, são
propriedades do model calculadas a partir de `estado` e `papel`, e não
colunas. *(decidido em 19/12/2026)*

### `TENTATIVA_LOGIN`

Falha de login, para o bloqueio por conta (RF03.3).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `email` | CharField(254) | NOT NULL, índice (`email`, `momento`) | E-mail digitado, normalizado. **Sem chave estrangeira**: a falha é gravada exista a conta ou não, para não revelar quem tem conta (RF03.1). |
| `momento` | DateTimeField | NOT NULL | Quando a falha ocorreu. 5 falhas em 10 minutos bloqueiam a conta por 10 minutos (Anexo A). |

As falhas de um e-mail são apagadas no login certo, e as antigas, pelo
comando diário que expira as Contas pendentes.

### `ACAO_ADMINISTRATIVA`

Registro de ações administrativas (RF41), lido só pelo Admin.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `ator_id` | ForeignKey → `CONTA` | **nullable**, `ON DELETE SET NULL` | Quem fez a ação. Fica nulo se a conta for excluída. |
| `ator_nome` | CharField(150) | NOT NULL | Nome do autor no momento da ação, para o registro continuar legível depois da exclusão da conta. |
| `tipo` | CharField(40) | NOT NULL, choices | `aprovacao` \| `recusa` \| `desativacao` \| `reativacao` \| `troca_de_papel` \| `troca_de_email` \| `publicacao_de_escala` \| `edicao_de_escala_publicada` \| `desativacao_de_equipe`. |
| `alvo` | CharField(255) | NOT NULL | A conta, a Escala ou a Equipe afetada, como texto (ex.: "Escala de junho/2027, Célula 2º domingo 10h"). Sem chave estrangeira, porque o alvo pode deixar de existir. |
| `antes` / `depois` | JSONField | NOT NULL, default `{}` | Só os campos que mudaram (ex.: a Equipe da Célula antes e depois). |
| `momento` | DateTimeField | NOT NULL, auto, índice | Quando a ação foi feita; o relatório é listado do mais recente ao mais antigo. |

A aplicação nunca edita nem apaga linhas desta tabela.

### `EQUIPE`

Unidade escalada numa Missa: Ministério, Dupla ou Solista (RN09). Ver o
[Nível 4 da Escala](../backend/c4-nivel-4-escala.md), 4a.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `tipo` | CharField(12) | NOT NULL, choices | `ministerio` \| `dupla` \| `solista`. |
| `nome` | CharField(150) | NOT NULL | Nome exibido. No Ministério, digitado; na Dupla e no Solista, montado a partir dos Nomes de pessoa ("Lucas e Marina") e gravado, para as Células e o PDF não juntarem os nomes a cada leitura. Renomear o Ministério muda o nome em todas as Escalas (RF09.3). |
| `chave` | CharField(255) | NOT NULL | Base da unicidade: no Ministério e no Solista, o nome normalizado; na Dupla, os dois nomes normalizados em ordem alfabética, separados por `\|`. |
| `ativa` | BooleanField | NOT NULL, default `true` | A Equipe desativada sai da escolha das Células e da cópia por posição, mas continua nas Escalas antigas (RF09.4). |
| — | — | **UNIQUE** (`tipo`, `chave`) | "Paulo e Sara" e "Sara e Paulo" são a mesma Dupla; "estrela da manha" e "Estrela da Manhã", o mesmo Ministério (RN09). |

### `NOME_PESSOA`

Nome usado nas Duplas e nos Solistas, reaproveitado entre Equipes (RN09).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `nome` | CharField(100) | NOT NULL | Nome como foi digitado na primeira vez. |
| `nome_normalizado` | CharField(100) | NOT NULL, **UNIQUE** | Minúsculas, sem acentos e sem espaços extras (`NomeNormalizer`). Dois nomes que diferem só nisso são o mesmo. Também atende à busca da `SugestaoNomesView`. |

É dado pessoal de terceiros: só sai pela API autenticada e pelo PDF
(RNF08.2, RI11).

### `INTEGRANTE_EQUIPE`

Liga a Dupla e o Solista aos seus Nomes de pessoa.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `equipe_id` | ForeignKey → `EQUIPE` | NOT NULL, `ON DELETE CASCADE` | Equipe. Só a Equipe nunca escalada pode ser excluída, e os seus integrantes vão junto. |
| `nome_pessoa_id` | ForeignKey → `NOME_PESSOA` | NOT NULL, `ON DELETE PROTECT` | Nome da pessoa. |
| `ordem` | SmallIntegerField | NOT NULL, **CHECK** `ordem IN (1, 2)` | Ordem do primeiro cadastro, usada no nome exibido. |
| — | — | **UNIQUE** (`equipe_id`, `ordem`) e (`equipe_id`, `nome_pessoa_id`) | No máximo dois integrantes, sem repetir a pessoa. Que o Ministério tenha zero, o Solista um e a Dupla dois é conferido pelo `EquipeService`. |

### `ESCALA`

Distribuição mensal das Equipes pelas Missas de um mês.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `mes` | SmallIntegerField | NOT NULL, **CHECK** `1 <= mes <= 12` | Mês da Escala (o mês do domingo de cada fim de semana, RN01). |
| `ano` | SmallIntegerField | NOT NULL | Ano da Escala. |
| `estado` | CharField(12) | NOT NULL, choices, default `em_montagem` | `em_montagem` \| `publicada`. |
| `eh_partida` | BooleanField | NOT NULL, default `false` | Marca a Escala de partida (RF10), que não gera PDF. |
| `versao` | IntegerField | NOT NULL, default `1`, **CHECK** `versao >= 1` | Travamento otimista da montagem (RF14.2): toda escrita faz `UPDATE ... SET versao = versao + 1 WHERE id = ? AND versao = ?`. |
| `inicio_periodo` / `fim_periodo` | DateField | NOT NULL, **CHECK** `inicio_periodo < fim_periodo` | Período da Escala (RN01), calculado na criação e gravado, porque as Missas especiais e os avisos dependem dele. |
| `alterada_por` | CharField(150) | NOT NULL, default `''` | Nome de quem salvou por último, mostrado no aviso de Escala desatualizada. |
| `publicada_em` | DateTimeField | nullable | Preenchido na publicação. |
| `criada_em` | DateTimeField | NOT NULL, auto | Data da criação. |
| — | — | **UNIQUE** (`mes`, `ano`) | Uma Escala por mês (RN03). |
| — | — | **UNIQUE** parcial (`estado`) `WHERE estado = 'em_montagem'` | No máximo uma Escala em montagem (RN03). |
| — | — | **UNIQUE** parcial (`eh_partida`) `WHERE eh_partida` | No máximo uma Escala de partida (RF10). *(decidido em 19/12/2026)* |

### `CELULA`

Um horário de Missa de uma Escala, com a sua Equipe.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `escala_id` | ForeignKey → `ESCALA` | NOT NULL, `ON DELETE CASCADE` | Escala. Excluir a Escala em montagem apaga as Células (RF18). |
| `dia` | CharField(10) | NOT NULL, choices | `sabado` \| `domingo` \| `dia_util`. As Células de `dia_util` formam a Escala fixa da semana. |
| `posicao` | SmallIntegerField | NOT NULL, **CHECK** `1 <= posicao <= 5` | No sábado e no domingo, a posição do fim de semana no mês (1º a 5º); no dia útil, o dia da semana (1 = segunda, 5 = sexta). |
| `horario` | TimeField | NOT NULL | Horário padrão do Anexo A, gravado na criação (RF11.2). |
| `horario_especial` | TimeField | nullable, **CHECK** nulo quando `dia = 'dia_util'` | Horário que substitui o padrão num sábado ou domingo (RF15.2). Não é copiado para a Escala seguinte. |
| `equipe_id` | ForeignKey → `EQUIPE` | **nullable**, `ON DELETE PROTECT` | Equipe escalada. Nula enquanto a Célula está vazia (RN04). |
| `equipe_copiada_id` | ForeignKey → `EQUIPE` | **nullable**, `ON DELETE PROTECT` | Equipe copiada da Escala anterior pela posição (RN02); nula no 5º fim de semana e na Escala de partida. |
| `trocada` | BooleanField | NOT NULL, default `false` | Verdadeira quando a Equipe é diferente da copiada. |
| `vazia_por` | CharField(20) | nullable, choices | `equipe_desativada`: a Equipe copiada estava desativada e a Célula nasceu vazia (RN02). Nulo nos outros casos. |
| — | — | **UNIQUE** (`escala_id`, `dia`, `posicao`, `horario`) | Uma Célula por horário padrão em cada dia da Escala. |

### `NOME_LITURGICO_DIA`

Nome litúrgico de um sábado ou domingo de uma Escala (RF12, RN05, RN06).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `escala_id` | ForeignKey → `ESCALA` | NOT NULL, `ON DELETE CASCADE` | Escala. |
| `data` | DateField | NOT NULL | O sábado ou o domingo. |
| `nome` | CharField(150) | NOT NULL | Ex.: "XIX Domingo do Tempo Comum". Calculado na criação da Escala e usado pelo PDF. |
| `editado` | BooleanField | NOT NULL, default `false` | Marca a edição pelo Coordenador (RF12.3), que vale só para esta Escala. |
| — | — | **UNIQUE** (`escala_id`, `data`) | Um nome por dia. |

### `CONTATO_RODAPE`

Contato do Rodapé de uma Escala (RF16).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `escala_id` | ForeignKey → `ESCALA` | NOT NULL, `ON DELETE CASCADE` | Escala. A Nova escala copia os contatos da anterior. |
| `ordem` | SmallIntegerField | NOT NULL, **CHECK** `1 <= ordem <= 3` | Posição no Rodapé. |
| `nome` | CharField(100) | NOT NULL | Nome do contato. |
| `telefone` | CharField(20) | NOT NULL | DDD + número, só dígitos; o formato é conferido pelo `RodapeValidator`. Dado pessoal (RNF08.2). |
| — | — | **UNIQUE** (`escala_id`, `ordem`) | Com o `CHECK` da `ordem`, o banco também garante o máximo de 3 contatos (Anexo A). |

### `MISSA_ESPECIAL`

Celebração fora dos horários padrão (RN08).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `escala_id` | ForeignKey → `ESCALA` | NOT NULL, `ON DELETE CASCADE` | Escala em cujo Período a Missa cai. |
| `descricao` | CharField(150) | NOT NULL | Ex.: "Quarta-feira de Cinzas". |
| `data` | DateField | NOT NULL | Data dentro do Período da Escala; conferida pelo `MissaEspecialService` (RF15.1), porque o Período está em outra tabela. |

### `HORARIO_MISSA_ESPECIAL`

Horário de uma Missa especial, com a sua Equipe.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `missa_id` | ForeignKey → `MISSA_ESPECIAL` | NOT NULL, `ON DELETE CASCADE` | Missa especial. |
| `horario` | TimeField | nullable | Pode faltar quando a Missa tem um horário só (Sexta-feira Santa); a aplicação confere essa condição. |
| `equipe_id` | ForeignKey → `EQUIPE` | **nullable**, `ON DELETE PROTECT` | Equipe escalada. Um horário sem Equipe impede a publicação (RN04). |
| — | — | **UNIQUE** (`missa_id`, `horario`) | Sem horários repetidos na mesma Missa. |

### `RESPONSAVEL` (R4)

Conta de Membro que representa uma Equipe (RF20, RN19).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `equipe_id` | ForeignKey → `EQUIPE` | NOT NULL, `ON DELETE CASCADE` | Equipe. |
| `conta_id` | ForeignKey → `CONTA` | NOT NULL, `ON DELETE CASCADE` | Conta do Membro. O vínculo some com a conta excluída (RF08); a conta desativada mantém o vínculo, mas ele deixa de contar. |
| `nome_pessoa_id` | ForeignKey → `NOME_PESSOA` | **nullable**, `ON DELETE PROTECT` | Na Dupla e no Solista, qual das pessoas tem a conta (RF20.1); vazio no Ministério. |
| — | — | **UNIQUE** (`equipe_id`, `conta_id`) | A mesma conta não é vinculada duas vezes à mesma Equipe. |

### `PEDIDO_DESATIVACAO` (R4)

Pedido do Responsável para desativar a sua Equipe (RF20.3).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `equipe_id` | ForeignKey → `EQUIPE` | NOT NULL, `ON DELETE CASCADE` | Equipe. |
| `solicitante_id` | ForeignKey → `CONTA` | NOT NULL, `ON DELETE CASCADE` | Responsável que pediu. Sai junto com a conta (decidido em 19/12/2026). |
| `estado` | CharField(10) | NOT NULL, choices, default `pendente` | `pendente` \| `aprovado` \| `recusado`. |
| `criado_em` | DateTimeField | NOT NULL, auto | Data do pedido. |
| `decidido_em` | DateTimeField | nullable, **CHECK** nulo se e só se `estado = 'pendente'` | Data da decisão do Coordenador ou do Admin. |
| — | — | **UNIQUE** parcial (`equipe_id`) `WHERE estado = 'pendente'` | Um pedido pendente por Equipe. *(decidido em 19/12/2026)* |

### `DATA_ESPECIAL`

Data do calendário litúrgico que dá nome, dispara aviso ou as duas coisas
(RN07). Ver o [Nível 4 do Calendário](../backend/c4-nivel-4-calendario.md), 4b.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `descricao` | CharField(150) | NOT NULL | Ex.: "Sábado de Aleluia", "N. Sra. Aparecida". |
| `tipo` | CharField(6) | NOT NULL, choices | `movel` (só o Admin mantém) \| `fixa` \| `avulsa`. |
| `dia` / `mes` | SmallIntegerField | nullable, **CHECK** `1 <= dia <= 31` e `1 <= mes <= 12` | Só na fixa: o dia e o mês, em qualquer ano. |
| `data_avulsa` | DateField | nullable | Só na avulsa: uma data de um ano só. |
| `dias_desde_pascoa` | SmallIntegerField | nullable | Só na móvel: Páscoa ± N dias (Cinzas = −46). |
| `da_nome` | BooleanField | NOT NULL | Dá nome ao sábado ou ao domingo. |
| `dispara_aviso` | BooleanField | NOT NULL | Dispara o aviso de Missa especial na Nova escala. |
| — | — | **CHECK** dos campos do tipo | Os campos do tipo preenchidos e os outros nulos (ex.: `tipo = 'fixa'` exige `dia` e `mes` e proíbe `data_avulsa` e `dias_desde_pascoa`). |
| — | — | **CHECK** `da_nome OR dispara_aviso` | Toda Data especial serve para alguma coisa. |

As Datas especiais iniciais do Anexo A entram por migração de dados
(`CargaDatasEspeciais`).

### `ARTIGO` (R2)

Texto da Música na Liturgia. Guarda o endereço e o estado; o conteúdo fica
em `VERSAO_ARTIGO`. Ver o [Nível 4 da Música na Liturgia](../backend/c4-nivel-4-musica-na-liturgia.md), 4a.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `slug` | SlugField(200) | NOT NULL, **UNIQUE** | Endereço público (`/artigos/{slug}/`). |
| `estado` | CharField(12) | NOT NULL, choices, default `rascunho` | `rascunho` \| `em_revisao` \| `publicado` (RN13). Só o `CicloDeVidaArtigoService` o altera. |
| `publicada_id` | OneToOneField → `VERSAO_ARTIGO` | **nullable**, **UNIQUE**, `ON DELETE PROTECT` | A versão que está no ar. |
| `em_trabalho_id` | OneToOneField → `VERSAO_ARTIGO` | **nullable**, **UNIQUE**, `ON DELETE PROTECT` | A versão em Rascunho ou Em revisão. |
| `publicado_em` | DateTimeField | nullable | Data da primeira publicação. |
| `atualizado_em` | DateTimeField | nullable | Data da última correção pequena ou nova versão publicada ("Atualizado em", RF21.3). |
| — | — | **CHECK** `(estado = 'publicado') = (publicada_id IS NOT NULL)` | Só o Artigo Publicado tem versão no ar, e todo Artigo Publicado tem uma (RN13). |
| — | — | **CHECK** `estado = 'publicado' OR em_trabalho_id IS NOT NULL` | Rascunho e Em revisão sempre têm a versão em trabalho. |
| — | — | **CHECK** `publicada_id <> em_trabalho_id` | Uma versão ocupa só uma das duas posições. |

O Artigo Publicado com uma nova versão Em revisão (RF21.4) continua com
`estado = 'publicado'`; quem está em revisão é a `em_trabalho`, que tem o
`token_previa`.

### `VERSAO_ARTIGO` (R2)

Conteúdo de um Artigo.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `titulo` | CharField(200) | NOT NULL | Título (RF22.1). |
| `resumo` | CharField(200) | NOT NULL, **CHECK** tamanho `<= 200` (`Length`) | Resumo de até 200 caracteres (Anexo A), também usado na prévia do WhatsApp (RF25). |
| `corpo_markdown` | TextField | NOT NULL | Corpo em Markdown (ADR 0001); sanitizado na hora de mostrar (RF22.2). |
| `imagem_capa` | ImageField | nullable | Caminho da capa no volume de mídia; JPEG, PNG ou WebP de até 2 MB, conferido pelo `VersaoArtigoValidator` (RF22.3). |
| `texto_alternativo` | CharField(250) | NOT NULL, default `''`, **CHECK** não vazio quando há capa | Texto alternativo da capa (RF22.3, acessibilidade). |
| `partes` | ArrayField(CharField(20)) | NOT NULL, default `[]`, índice GIN | Partes da missa (`ParteDaMissa`); zero ou mais. O índice atende o `daParte` da Biblioteca (RF33). |
| `tempos` | ArrayField(CharField(20)) | NOT NULL, default `[]` | Tempos litúrgicos (`TempoLiturgico`); zero ou mais. |
| `token_previa` | CharField(64) | nullable, **UNIQUE** | Link de prévia (`secrets.token_urlsafe(32)`). Existe só Em revisão e é apagado na publicação ou na volta para Rascunho (ADR 0001). |
| `revisor_nome` | CharField(150) | NOT NULL, default `''` | Nome do Revisor; obrigatório para publicar (RF21.2) e nunca mostrado na área pública (RI11). |
| `revisado_em` | DateField | nullable | Data da revisão; obrigatória para publicar. |

### `CITACAO` (R2)

Referência de uma versão de Artigo a um trecho numerado de um Documento
(RF23).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `versao_id` | ForeignKey → `VERSAO_ARTIGO` | NOT NULL, `ON DELETE CASCADE` | Versão que cita. |
| `numero` | SmallIntegerField | NOT NULL, **CHECK** `numero >= 1` | Número da marca no texto e na seção "Referências". |
| `documento_id` | ForeignKey → `DOCUMENTO` | NOT NULL, `ON DELETE PROTECT` | Documento citado. Não pode ser apagado enquanto for citado (decidido em 19/12/2026). |
| `trecho` | CharField(100) | NOT NULL | Trecho numerado (ex.: "IGMR 47–48"). |
| `link` | URLField(500) | NOT NULL | Página exata da fonte oficial ou, na falta dela, o link do Documento (RF23.1). |
| — | — | **UNIQUE** (`versao_id`, `numero`) | Cada marca aparece uma vez na versão. |

### `DOCUMENTO` (R2)

Fonte de autoridade citada pelos Artigos.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `nome` | CharField(200) | NOT NULL, **UNIQUE** | Ex.: "IGMR", "Sacrosanctum Concilium". |
| `autor` | CharField(200) | NOT NULL | Ex.: "CNBB". |
| `link_oficial` | URLField(500) | NOT NULL | Link para a fonte oficial (RF23.2). |

### `CONTAGEM_VISITAS` (R2)

Contagens agregadas de leituras por Artigo, dia e origem (RF26, RN21).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `artigo_id` | ForeignKey → `ARTIGO` | NOT NULL, `ON DELETE CASCADE` | Artigo lido; as contagens saem com o Artigo. *(decidido em 19/12/2026)* |
| `dia` | DateField | NOT NULL | Dia da leitura, no fuso de Brasília. |
| `origem` | CharField(253) | NOT NULL | Só o domínio do *referer* (ex.: `google.com`) ou `direto`. Nunca o endereço completo nem o IP (RI12). |
| `leituras` | PositiveIntegerField | NOT NULL, default `0` | Somado com `F('leituras') + 1` num *upsert*, sem ler antes. |
| `visitantes_unicos` | PositiveIntegerField | NOT NULL, default `0`, **CHECK** `visitantes_unicos <= leituras` | Só conta quem aceitou o cookie de visitas. |
| — | — | **UNIQUE** (`artigo_id`, `dia`, `origem`) | Uma linha por combinação; alvo do *upsert*. |

### `MARCA_VISITA_DO_DIA` (R2)

Marca temporária do visitante único (RN21, decidido em 19/12/2026).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `hash` | CharField(64) | NOT NULL, **UNIQUE** | SHA-256, em hexadecimal, do identificador do cookie com o Artigo e o dia. O identificador em claro nunca é gravado. |
| `dia` | DateField | NOT NULL, índice | Dia da marca; as de dias anteriores são apagadas pelo `LimparMarcasCommand` (RNF08.3). |

Sem chave estrangeira, de propósito: a marca não se liga ao Artigo nem a
uma conta.

### `MUSICA` (R3)

Item da Biblioteca. Ver o [Nível 4 da Biblioteca](../backend/c4-nivel-4-biblioteca.md).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `titulo` | CharField(200) | NOT NULL, índice GIN `gin_trgm_ops` | Título. O índice de trigramas atende o aviso de título parecido (RF27.2, RN20). |
| `letra` | TextField | NOT NULL, default `''` | Obrigatória quando a Música não tem Cifra (RF27.3); conferida pelo `MusicaValidator`, porque depende de outra tabela. |
| `autor_da_cancao` | CharField(200) | NOT NULL, default `''` | Autor da canção, quando conhecido. |
| `partes` | ArrayField(CharField(20)) | NOT NULL, **CHECK** ao menos um valor, índice GIN | Partes da missa (RF27.1). |
| `tempos` | ArrayField(CharField(20)) | NOT NULL, default `[]` | Tempos litúrgicos; vazio quer dizer "qualquer tempo". |
| `link_youtube` / `link_spotify` | URLField(500) | NOT NULL, default `''` | Links de gravação, só dos domínios do Anexo A (`MusicaValidator`). |
| `incluida_por_id` | ForeignKey → `CONTA` | **nullable**, `ON DELETE SET NULL` | Quem incluiu. |
| `incluida_por_nome` | CharField(150) | NOT NULL | Nome de quem incluiu, como texto (RNF08.4). A pedido, o Admin o troca por "Membro da pastoral". |
| `oculta` | BooleanField | NOT NULL, default `false` | Moderação (RF31.2). A Música oculta nunca sai para os Membros. |
| `busca` | SearchVectorField | nullable, índice GIN | Vetor de busca de título, letra e autor, com a configuração `portuguese` + `unaccent` (RF30). Atualizado a cada gravação. |
| `criada_em` / `atualizada_em` | DateTimeField | NOT NULL, auto | `atualizada_em` entra na versão do acervo offline (`ETag`, RF35). |

### `CIFRA` (R3)

Versão da letra com acordes de uma Música, em ChordPro (RN15).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `musica_id` | ForeignKey → `MUSICA` | NOT NULL, `ON DELETE CASCADE` | Música. Apagar a Música apaga as Cifras (RF31.3). |
| `chordpro` | TextField | NOT NULL | Cifra em ChordPro, no tom em que foi salva. |
| `tom` | CharField(5) | NOT NULL | Ex.: `G`, `Bb`, `F#m`. |
| `rotulo_versao` | CharField(100) | NOT NULL, default `''` | Rótulo opcional (ex.: "versão simplificada"). |
| `link_origem` | URLField(500) | NOT NULL, default `''` | Página de onde a Cifra foi importada, quando houver. |
| `autor_id` | ForeignKey → `CONTA` | **nullable**, `ON DELETE SET NULL` | Quem incluiu a Cifra. |
| `autor_nome` | CharField(150) | NOT NULL | Nome do autor, como texto (RNF08.4). |
| `oculta` | BooleanField | NOT NULL, default `false` | Moderação (RF31.2). |
| `oculta_com_a_musica` | BooleanField | NOT NULL, default `false`, **CHECK** só verdadeiro se `oculta` | Marca as Cifras ocultadas junto com a Música, para que restaurar a Música devolva só essas (RN22). |
| `criada_em` / `atualizada_em` | DateTimeField | NOT NULL, auto | Também entram na versão do acervo offline. |

### `EVENTO` (R3)

Celebração fora da missa dominical em que uma Música pode ser usada.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `nome` | CharField(50) | NOT NULL, **UNIQUE** | Ex.: casamento, batismo. Os 7 iniciais do Anexo A entram por migração de dados; os Coordenadores e o Admin acrescentam outros. |

### `MUSICA_EVENTO` (associativa, R3)

Tabela de junção do `ManyToManyField` entre `MUSICA` e `EVENTO`, criada pelo
Django.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador criado pelo Django. |
| `musica_id` | ForeignKey → `MUSICA` | NOT NULL, `ON DELETE CASCADE` | Música. |
| `evento_id` | ForeignKey → `EVENTO` | NOT NULL, `ON DELETE CASCADE` | Evento. |
| — | — | **UNIQUE** (`musica_id`, `evento_id`) | Criada pelo próprio `ManyToManyField`. |

### `FAVORITA` (R3)

Música marcada por um Membro (RF34). Só a própria pessoa a vê.

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `conta_id` | ForeignKey → `CONTA` | NOT NULL, `ON DELETE CASCADE` | Dona da Favorita. Some com a conta (RF08). |
| `musica_id` | ForeignKey → `MUSICA` | NOT NULL, `ON DELETE CASCADE` | Música marcada. A Favorita de uma Música oculta continua gravada, mas não é devolvida. |
| `criada_em` | DateTimeField | NOT NULL, auto | Data da marcação; entra na versão do acervo offline. |
| — | — | **UNIQUE** (`conta_id`, `musica_id`) | Marcar de novo não dá erro nem duplica: `PUT` idempotente. |

### `ENTRADA_HISTORICO` (R3)

Histórico de publicações da Biblioteca (RF32).

| Campo | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | BigAutoField | PK | Identificador interno. |
| `tipo_item` | CharField(6) | NOT NULL, choices | `musica` \| `cifra`. |
| `item_id` | BigIntegerField | NOT NULL | Id do item. **Sem chave estrangeira**: o registro continua depois que o Admin apaga o item (RF31.3). |
| `item_descricao` | CharField(255) | NOT NULL | Título da Música (e o rótulo da Cifra) no momento da ação. |
| `acao` | CharField(10) | NOT NULL, choices | `incluiu` \| `alterou` \| `ocultou` \| `restaurou` \| `apagou`. |
| `pessoa_id` | ForeignKey → `CONTA` | **nullable**, `ON DELETE SET NULL` | Quem fez a ação. |
| `pessoa_nome` | CharField(150) | NOT NULL | Nome como texto (RNF08.4). |
| `momento` | DateTimeField | NOT NULL, auto, índice | Quando a ação foi feita; base do filtro por período. |

---

## Constraints principais

Como no Documento de Visão (9.2), as regras do domínio viram constraints no
banco sempre que possível. Algumas dependem de outra tabela, da data
corrente ou de quem faz a ação, e ficam na aplicação (Django), com testes. A
tabela abaixo separa as duas.

| Regra | Origem | Onde é aplicada |
|---|---|---|
| E-mail único, sem distinção de maiúsculas | RF01.2 | **Banco**: `UNIQUE` em `CONTA.email`. **Aplicação**: `EmailNormalizer` grava em minúsculas. |
| Um Admin só | RF06 | **Banco**: `UNIQUE` parcial em `CONTA.papel` quando `admin`. **Aplicação**: `CriarAdminCommand` e `trocarPapel`. |
| Quem pode gerir quem (Coordenador só Membros; ninguém mexe no Admin) | RN12, RI10 | **Aplicação**: `HierarquiaPapeis`. |
| Bloqueio de login após 5 falhas em 10 minutos | RF03.3 | **Aplicação**: `TentativaLoginTracker`, lendo `TENTATIVA_LOGIN`. |
| Conta pendente excluída em 30 dias | RF02.4, RNF08.3 | **Aplicação**: `ExpirarPendentesCommand`, diário. |
| Senha nunca em texto plano | RNF05 | **Aplicação**: hashers do Django antes de qualquer gravação. |
| Equipe sem duplicatas (mesma Dupla em outra ordem; nomes iguais sem acento) | RN09 | **Banco**: `UNIQUE (tipo, chave)` em `EQUIPE` e `UNIQUE` em `NOME_PESSOA.nome_normalizado`. **Aplicação**: `NomeNormalizer` monta a chave. |
| Dupla com dois nomes, Solista com um, Ministério com nenhum | RN09 | **Banco**: no máximo dois (`CHECK` e `UNIQUE` em `INTEGRANTE_EQUIPE.ordem`). **Aplicação**: a quantidade exata por tipo, no `EquipeService`. |
| Só a Equipe nunca escalada pode ser excluída | RN10 | **Banco**: `PROTECT` nas chaves de `CELULA` e `HORARIO_MISSA_ESPECIAL`. **Aplicação**: `EquipeJaEscaladaError`, com mensagem clara. |
| Uma Escala por mês; uma em montagem por vez | RN03 | **Banco**: `UNIQUE (mes, ano)` e `UNIQUE` parcial em `ESCALA.estado`. |
| Nova escala só do mês seguinte ao da última publicada | RN03 | **Aplicação**: `MesPermitidoValidator` (depende das outras linhas da tabela). |
| Uma Escala de partida, criada só pelo Admin | RF10 | **Banco**: `UNIQUE` parcial em `ESCALA.eh_partida`. **Aplicação**: a permissão do Admin. |
| Edição simultânea recusada | RF14.2 | **Banco**: `UPDATE` condicional em `ESCALA.versao`. **Aplicação**: `VersaoEscalaGuard`. |
| Célula com Equipe ativa | RF14.1 | **Aplicação**: `MontagemService` (a desativação não tira a Equipe das Escalas antigas, então não cabe em constraint). |
| Escala publicada sem Célula vazia nem horário de Missa especial sem Equipe | RN04, RI06 | **Aplicação**: `CelulasVaziasValidator`, na publicação, no PDF oficial e em cada edição da Escala publicada. |
| Horário especial só em sábado e domingo | RF15.2 | **Banco**: `CHECK` em `CELULA.horario_especial`. |
| Missa especial dentro do Período da Escala | RF15.1, RN08 | **Aplicação**: `MissaEspecialService` (o Período está em `ESCALA`). |
| Rodapé com 1 a 3 contatos | RF16, Anexo A | **Banco**: no máximo 3 (`CHECK` e `UNIQUE` em `CONTATO_RODAPE.ordem`). **Aplicação**: ao menos um, e o formato do telefone, no `RodapeValidator`. |
| Só a Escala em montagem pode ser excluída | RF18 | **Aplicação**: `ExclusaoEscalaService`. **Banco**: `CASCADE` apaga Células, Nomes litúrgicos, Rodapé e Missas especiais junto. |
| Um pedido de desativação pendente por Equipe | RF20.3 | **Banco**: `UNIQUE` parcial em `PEDIDO_DESATIVACAO.equipe_id` quando `pendente`. **Aplicação**: só um Responsável pede (`NaoEhResponsavelError`). |
| Data especial com os campos do seu tipo, que dá nome ou dispara aviso | RN07 | **Banco**: `CHECK` em `DATA_ESPECIAL`. **Aplicação**: `DataEspecialValidator`, com mensagens claras. |
| Data especial móvel só pelo Admin | RF13.2 | **Aplicação**: `DataEspecialService` (`DataMovelSoAdminError`). |
| Artigo Publicado sempre com versão no ar; Rascunho e Em revisão nunca no ar | RN13 | **Banco**: `CHECK`s em `ARTIGO`. **Aplicação**: `CicloDeVidaArtigoService` é o único que muda o estado, e a `ArtigosPublicadosQuery` é a única porta de leitura pública. |
| Publicar exige Revisor e data | RF21.2, RI05 | **Aplicação**: `RevisaoNaoRegistradaError`. Não cabe em constraint, porque a versão em trabalho pode existir sem revisão. |
| Resumo de até 200 caracteres | RF22.1, Anexo A | **Banco**: `CHECK` com `Length`. **Aplicação**: `VersaoArtigoValidator`. |
| Capa com texto alternativo | RF22.3 | **Banco**: `CHECK` em `VERSAO_ARTIGO`. **Aplicação**: formato e tamanho da imagem, pelo conteúdo do arquivo. |
| Documento citado não pode ser apagado | RF23 | **Banco**: `PROTECT` em `CITACAO.documento_id`. |
| Uma linha de contagem por Artigo, dia e origem; leituras simultâneas não se perdem | RN21, RNF08.3 | **Banco**: `UNIQUE (artigo_id, dia, origem)` e *upsert* com `F()`. |
| Visitante único contado uma vez por Artigo por dia | RN21 | **Banco**: `UNIQUE` em `MARCA_VISITA_DO_DIA.hash`. |
| Sem IP, sem endereço completo, sem identificador em claro | RI12, RNF08.3 | **Banco**: ausência deliberada dessas colunas em qualquer tabela. |
| Música com ao menos uma Parte da missa | RF27.1 | **Banco**: `CHECK` em `MUSICA.partes`. **Aplicação**: `MusicaValidator`. |
| Música sem Cifra tem letra | RF27.3, RN22 | **Aplicação**: `MusicaValidator` (depende de `CIFRA`). |
| Links de gravação só dos domínios do Anexo A | RF27.1 | **Aplicação**: `MusicaValidator`. |
| Quem edita a Música e a Cifra | RF31.1, RN12 | **Aplicação**: `PermissaoAcervo`. |
| Restaurar a Música devolve só as Cifras ocultadas com ela | RN22 | **Banco**: `CHECK` em `CIFRA.oculta_com_a_musica`. **Aplicação**: `ModeracaoService`. |
| Apagar de vez só item oculto, só pelo Admin | RF31.3 | **Aplicação**: `ModeracaoService` (`ItemNaoOcultoError`). |
| Uma Favorita por conta e Música | RF34 | **Banco**: `UNIQUE (conta_id, musica_id)`. |
| Nome de quem incluiu continua depois da exclusão da conta | RNF08.4 | **Banco**: `SET_NULL` nas chaves de `MUSICA`, `CIFRA`, `ENTRADA_HISTORICO` e `ACAO_ADMINISTRATIVA`, com o nome gravado como texto. |
| Dados pessoais da conta excluída somem na hora | RF08, RNF08.4 | **Banco**: a linha de `CONTA` é apagada, com `CASCADE` em `RESPONSAVEL`, `PEDIDO_DESATIVACAO` e `FAVORITA`. Ver o item 5 da estratégia de migração. |

### O que não é tabela

Para não criar uma segunda fonte de verdade para dados que podem ser
calculados, **não são tabelas**:

- **Parte da missa e Tempo litúrgico**: listas fixas do Anexo A (enums do
  app Calendário), guardadas como `ArrayField` em `VERSAO_ARTIGO` e `MUSICA`.
  Mudar a lista exige migração.
- **Tempo litúrgico do dia e Nome litúrgico calculado**: o Calendário os
  calcula a partir da data. Só os Nomes litúrgicos de cada Escala são
  gravados (`NOME_LITURGICO_DIA`), para que a edição e as mudanças futuras
  da regra não alterem Escalas publicadas.
- **PDF da Escala**: gerado a cada pedido, sem cache (RNF01, medição de
  19/12/2026 no Nível 4 da Escala).
- **Minhas missas, Equipes sem Responsável e Sugestões para a missa**:
  consultas sobre as Escalas publicadas, `RESPONSAVEL` e `MUSICA` (RF37,
  RF20.2, RF36).
- **Acervo offline**: pacote JSON montado a cada pedido, com `ETag` derivado
  das datas de alteração (RF35).
- **Relatório de visitas**: soma de `CONTAGEM_VISITAS` no mês (RF26.3).
- **Escolha do banner de cookies e identificador do visitante**: ficam só
  nos cookies do navegador (RF26.1).
- **Token de redefinição de senha**: gerado pelo Django a partir do hash da
  senha e do `last_login`, sem tabela (RF04.2).

---

## Estratégia de migração

O banco é PostgreSQL em todos os ambientes (desenvolvimento, CI e produção),
na mesma imagem Docker. Por isso, ao contrário de um projeto com dois
bancos, a estratégia não trata de portabilidade: trata de **como criar e
evoluir o schema com as migrations do Django**, release a release, sem
perder dados de Escalas, contas e acervo (L16).

1. **Mesma versão do PostgreSQL em todo lugar.** O `docker-compose.yml` e o
   CI usam a mesma imagem, com a versão maior fixada (ex.: `postgres:17`),
   nunca `latest`. Um `pg_dump` de uma versão maior mais nova pode não
   restaurar numa mais velha, e o restore mensal (RF40) precisa funcionar.
   Trocar a versão maior é uma mudança planejada: backup, restore na versão
   nova num banco limpo e só então a troca.

2. **Recursos do PostgreSQL entram por migration, antes de quem os usa.** A
   primeira migration do app Biblioteca cria as extensões com as operações do
   `django.contrib.postgres` (`UnaccentExtension`, `TrigramExtension`) e a
   configuração de busca `portuguese` com `unaccent`, por `RunSQL`, com o
   `reverse_sql` correspondente. Só depois vêm o `SearchVectorField`, os
   índices GIN e o índice de trigramas. Criar extensão exige que o usuário do
   banco seja dono do banco (como no container do projeto); se a hospedagem
   mudar, isso precisa ser revisto. *(decidido em 19/12/2026)*

3. **Só migrations geradas pelo Django, revisadas antes do merge.**
   `makemigrations` gera; o `RunSQL` cru fica restrito ao item 2. As
   constraints (`UniqueConstraint`, inclusive as parciais com `condition`, e
   `CheckConstraint`) são declaradas no `Meta` dos models, para aparecerem
   nas migrations e nos testes. O CI roda `makemigrations --check` para
   recusar um model alterado sem migration.

4. **Migrações de dados para os dados de partida.** As Datas especiais
   iniciais (`CargaDatasEspeciais`) e os 7 Eventos do Anexo A entram por
   migration de dados (`RunPython`), com a função reversa. O Admin **não**
   entra por migration: é criado pelo `CriarAdminCommand`, para que o e-mail
   e a senha não fiquem no repositório. A Escala de partida é digitada pelo
   Admin na tela de montagem (RF10), não carregada por migration.

5. **`ON DELETE` é do ORM do Django, não do banco.** O `CASCADE`, o
   `SET_NULL` e o `PROTECT` dos models são aplicados pelo Django ao apagar
   pelo ORM; por padrão, as chaves estrangeiras que ele cria no PostgreSQL
   não têm `ON DELETE`. Por isso, **nenhuma exclusão deve ser feita com `DELETE`
   direto no banco** (por exemplo, pelo `psql`): a exclusão de conta (RF08)
   passa pelo `ExclusaoContaService`, e o atendimento a pedidos de remoção
   (RNF08.2) passa pelo Django Admin.

6. **Normalização na aplicação, unicidade no banco.** Os textos que precisam
   ser únicos sem distinção de maiúsculas e acentos (`CONTA.email`,
   `NOME_PESSOA.nome_normalizado`, `EQUIPE.chave`) são normalizados pela
   aplicação antes de gravar, e o `UNIQUE` vale sobre a coluna já
   normalizada. Assim a regra não depende da collation do banco, e a mesma
   função normaliza o que é gravado e o que é buscado.

7. **Concorrência.** O PostgreSQL fica em **READ COMMITTED**, o padrão do
   Django. A aprovação de conta trava a linha (`select_for_update`), a Escala
   usa o `versao` (travamento otimista) e a contagem de visitas usa *upsert*
   com `F()`. Os testes de concorrência desses três casos rodam contra o
   PostgreSQL do CI.

8. **Tabelas criadas fora do `migrate`.** O cache do Django
   (`DatabaseCache`), usado pelos limites por IP e pelas solicitações de
   redefinição, precisa do comando `createcachetable`, que o `migrate` não
   roda. Ele entra no script de deploy, logo depois do `migrate`. As sessões
   (`django_session`) vêm do `migrate`, e o `clearsessions` roda uma vez por
   dia pelo agendador da VM, junto com o `ExpirarPendentesCommand` e o
   `LimparMarcasCommand`.

9. **Uma release, um conjunto de migrations.** Cada release só acrescenta
   tabelas e colunas: R1 (Contas, Escala e Calendário), R2 (Música na
   Liturgia), R3 (Biblioteca e Eventos) e R4 (`RESPONSAVEL` e
   `PEDIDO_DESATIVACAO`). Como as tabelas novas nascem vazias, não há dado a
   migrar entre releases. Uma coluna nova `NOT NULL` numa tabela que já tem
   dados entra em três passos: criada aceitando nulo, preenchida por
   migration de dados e só então tornada `NOT NULL`.

10. **Fuso horário.** `USE_TZ = True` e `TIME_ZONE = "America/Sao_Paulo"`
    (RNF09). O `DateTimeField` é gravado em UTC (`timestamptz`); os
    `DateField` que representam "o dia" (`CONTAGEM_VISITAS.dia`,
    `MARCA_VISITA_DO_DIA.dia`) são calculados com `timezone.localdate()`.

11. **Backup e restore.** O backup diário é um `pg_dump` do banco inteiro,
    que leva junto as extensões e a configuração de busca do item 2 (RF40).
    O restore mensal num banco limpo deve conferir, além das Escalas, das
    contas e do acervo, que a busca da Biblioteca ainda acha "cristao" em
    "Os Cristãos Tinham Tudo em Comum", o sinal de que a configuração de busca
    voltou. Depois do restore, o `createcachetable` do item 8 precisa ser
    rodado de novo se a tabela de cache tiver ficado de fora do dump.
    *(decidido em 19/12/2026)*

12. **Testes contra o banco real.** A suíte do backend (RNF07) roda contra o
    PostgreSQL do CI, nunca contra SQLite, para que as constraints parciais,
    os `CHECK`, os `ArrayField` e a busca sejam testados como estão em
    produção. Cada constraint deste documento tem ao menos um teste que tenta
    violá-la e espera o `IntegrityError`.

---

## Referências

- [`CONTEXT.md`](../../../CONTEXT.md) — glossário do domínio (fonte dos nomes
  das entidades).
- [Documento de Requisitos](../../requisitos/documento-de-requisitos-pastoral.md)
  (em especial o Anexo A) e [Documento de Visão](../../requisitos/documento-de-visao-pastoral.md)
  (9.2: regras do domínio como constraints; PostgreSQL em todos os
  ambientes).
- [Nível 2 — Containers](../c4-nivel-2-containers.md), onde o Banco de Dados
  aparece como um único container.
- Níveis 4 do backend, cujos models são a referência das colunas e dos
  nomes: [Contas](../backend/c4-nivel-4-contas.md),
  [Escala](../backend/c4-nivel-4-escala.md),
  [Calendário](../backend/c4-nivel-4-calendario.md),
  [Música na Liturgia](../backend/c4-nivel-4-musica-na-liturgia.md) e
  [Biblioteca](../backend/c4-nivel-4-biblioteca.md).
- ADRs em [`docs/adr/`](../../adr/), em especial a 0001 (versões do Artigo e
  Link de prévia) e a 0003 (área pública renderizada no servidor).
- [`c4-nivel-3-banco-de-dados.md`](c4-nivel-3-banco-de-dados.md) — Nível 3
  (entidades e relacionamentos), que este arquivo detalha.
