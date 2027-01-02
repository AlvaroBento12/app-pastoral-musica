# Backlog da R1 e da R2 — App da Pastoral da Música (30/12/2026 a 12/02/2027)

> **Objetivo:** R1 (Contas e Escala mensal) e R2 (Música na Liturgia) em uso até **sexta, 12/02/2027**, com testes, e a Escala de março/2027 gerada pelo app (critério de sucesso da Visão 3.5).
> **Base:** branch `docs`, commit `e610e8a` (29/12/2026). Conferido contra: Documento de Visão 1.2, Documento de Requisitos 1.1, glossário (`CONTEXT.md`), C4 Níveis 1 e 2, diagrama de implantação, C4 Nível 3 e os Níveis 4 do backend, C4 Níveis 3 e 4 do banco, C4 Níveis 3 e 4 do frontend, ADRs 0001 a 0008, `DESIGN.md` e o protótipo da área pública (`prototipos/pagina-inicial/`).
> **Ordem:** dentro de cada frente, os itens estão na ordem em que devem ser feitos. R3 e R4 ficam fora deste backlog.

---

## 1. Como usar este backlog

### 1.1 IDs e frentes

O projeto tem uma pessoa só. As frentes separam o tipo de trabalho, e não quem faz.

| Prefixo | Frente |
|---|---|
| `BD-` | Banco de dados, infraestrutura, deploy e operação (backup, cron, monitoramento) |
| `BE-` | Backend (Django, DRF e os templates da área pública) |
| `FE-` | Frontend (PWA em Vue 3 + Pinia) |
| `QA-` | Testes de aceite, testes em produção e revisão de segurança |
| `DOC-` | Documentação, decisões e conteúdo dos Artigos |

Cada item aponta os requisitos que atende (`RFxx` ou `RFxx.y`, `RNFxx`, `RNxx`) e a parte da arquitetura onde estão os nomes que o código deve usar.

### 1.2 Tamanho

| Tam. | Esforço com agente de IA, incluindo testes e revisão |
|---|---|
| **P** | Até meio dia |
| **M** | 1 dia |
| **G** | 2 dias ou mais |

### 1.3 Situação

A coluna **Situação** de cada item vale **Pendente**, **Em andamento** ou **Feito** (com a data). Um item fica **Feito** quando o critério de "Pronto quando" foi conferido; o que faltar da Definition of Done fica anotado na seção 11.

### 1.4 Labels sugeridas para as issues do GitHub

`frente:banco|back|front|qa|doc` · `release:r1|r2` · `marco:m0|m1|m2|m3|m4|entrega` · `semana:1|2|3|4|5|6|7`.

### 1.5 Definition of Done (todo item)

- [ ] PR pequeno para a `develop`, com o CI verde e a revisão por agente da ADR 0002.
- [ ] **TDD**: o teste entra num commit antes do código (vermelho → verde → refatorar), a partir do critério Dado/Quando/Então ou da regra de negócio.
- [ ] **Testes no mesmo PR**, no back e no front: unitários para as regras de negócio; de integração (cliente de teste do DRF no back; store + `apiClient` + servidor simulado no front); de propriedade quando a regra vale para qualquer entrada (calendário litúrgico, cópia por posição); e os do tema que o item tocar (concorrência, privacidade, PDF real, horário).
- [ ] **Portas de qualidade do RNF07 verdes no CI**: cobertura de linhas ≥ 70% no back e no front, e 0 achados críticos ou altos no bandit, no pip-audit, no Semgrep e na auditoria de dependências do front (RNF05).
- [ ] Contrato OpenAPI atualizado se algum endpoint mudou.
- [ ] Valores do Anexo A lidos da configuração, nunca fixos no código.
- [ ] **Nomes iguais aos da arquitetura**: classes dos Níveis 4 do backend, tabelas e colunas do Nível 4 do banco, telas, stores e rotas do C4 do front, termos do glossário.
- [ ] **Nenhum dado pessoal no repositório**: nada de nomes, telefones, e-mails ou escalas reais em código, fixtures, testes ou commits (RNF05, RNF08). Os testes usam nomes inventados.
- [ ] Se a implementação divergir do C4, o documento de arquitetura é atualizado no mesmo PR.
- [ ] Commits no padrão Conventional Commits.

### 1.6 Arquivos de arquitetura que cada frente deve passar ao agente

| Frente | Arquivos |
|---|---|
| BD | `docs/arquitetura/banco-de-dados/c4-nivel-3-banco-de-dados.md`, `docs/arquitetura/banco-de-dados/c4-nivel-4-banco-de-dados.md`, `docs/arquitetura/c4-implantacao.md`, ADRs 0005 a 0007 e 0009 |
| BE | `docs/arquitetura/backend/c4-nivel-3-backend.md` e o Nível 4 do app da tarefa (`c4-nivel-4-*.md`), o Nível 4 do banco, as ADRs citadas no item |
| FE | `docs/arquitetura/frontend/c4-nivel-3-frontend.md`, `docs/arquitetura/frontend/c4-nivel-4-frontend.md`, o contrato OpenAPI, `DESIGN.md`, ADR 0003 |
| Todas | `CONTEXT.md`, `docs/requisitos/documento-de-requisitos-pastoral.md` (RF, RN, RNF e Anexo A), ADR 0008 (versões e ferramentas de teste) |

---

## 2. Decisões tomadas antes do início (29/12/2026)

A conferência encontrou quatro pontos sem decisão. Todos foram decididos em 29/12/2026, com as propostas abaixo. A tabela fica como registro.

| # | Ponto | Decisão | Onde ficou |
|---|---|---|---|
| **D1** | A Visão 4.4 dizia que o domínio é comprado "antes da divulgação da parte pública". As ADRs 0004 e 0006 mostram que ele é necessário já na R1, para o HTTPS e para o remetente do e-mail | O domínio é comprado na semana 1, antes de a R1 entrar em produção | Visão 1.3 (4.4), BD-03 |
| **D2** | Quantos Artigos a Música na Liturgia tem no lançamento | A quantidade é definida com a Coordenação até dom 17/01. O backlog reserva tempo para escrever e revisar poucos Artigos, e não um acervo | DOC-06 |
| **D3** | O que sai se a R2 atrasar. Os requisitos não definiam a ordem de corte dentro da R1 e da R2 | A R1 não é cortada. Na R2, sai primeiro o Relatório de visitas na PWA (RF26.3), que pode ser lido no Django Admin; depois, os filtros da lista de Artigos (RF24.2), e a lista fica simples | §4, FE-09 |
| **D4** | As ferramentas de teste e de CI "seriam fixadas quando o desenvolvimento começasse" | Python 3.13, Django 5.2 LTS e PostgreSQL 18; pytest, pytest-django e Hypothesis no back; Vitest, `@vue/test-utils` e MSW no front; Playwright no teste de ponta a ponta; ruff, ESLint e Prettier; drf-spectacular para o OpenAPI | ADR 0008 |

---

## 3. O que a arquitetura definiu e o backlog segue

1. **Cinco apps Django** (RNF07), cada um com os seus models: `contas`, `escala`, `calendario`, `musica_liturgia` e, só na R3, `biblioteca`. O app `biblioteca` não é criado agora.
2. **Área pública em templates do Django e área restrita na PWA** (ADR 0003). A PWA fica em `/app/`, a API em `/api/`, o Django Admin em `/admin/` e a área pública em `/`.
3. **O Admin trabalha no Django Admin** para Artigos, Documentos, papéis e Datas especiais móveis (RF06, RF13.2, RF21). Essas telas não entram na PWA.
4. **Na R1, só os Coordenadores e o Admin usam o sistema de fato** (Visão 3.3). O Membro vê "Minha conta" e uma mensagem. As telas de Membro são da R3.
5. **A Escala de partida (fevereiro/2027) é digitada pelo Admin** na própria tela de montagem, a partir do PDF real, direto em produção (RF10). Os nomes reais nunca entram no repositório.
6. **O PDF não é guardado**: é gerado sob demanda (RF17), em até 10 s (RNF01).
7. **Sem tabelas da R3 e da R4.** `RESPONSAVEL`, `PEDIDO_DESATIVACAO`, `MUSICA`, `CIFRA`, `FAVORITA`, `EVENTO`, `MUSICA_EVENTO` e `ENTRADA_HISTORICO` ficam para as suas releases (Nível 4 do banco, nota 9).

---

## 4. Marcos e semanas

| Semana | Período | Foco | Marco |
|---|---|---|---|
| **1** | Qua 30/12 – Dom 03/01 | Decisões, esqueleto, CI, pedido da VM e do domínio | **M0** dom 03/01: esqueleto com CI verde |
| **2** | Seg 04/01 – Dom 10/01 | Contas (back e front) e primeiro deploy | **M1** dom 10/01: contas em produção, com HTTPS e e-mail |
| **3** | Seg 11/01 – Dom 17/01 | Calendário litúrgico, Datas especiais e Equipes | — |
| **4** | Seg 18/01 – Dom 24/01 | Nova escala, montagem, Missas especiais e Rodapé | **M2** dom 24/01: montagem da Escala em produção, sem PDF |
| **5** | Seg 25/01 – Dom 31/01 | PDF, publicação, histórico, backup, cron e monitor; Escala de partida | **M3** dom 31/01: **R1 completa em produção** |
| **6** | Seg 01/02 – Dom 07/02 | Música na Liturgia: Artigos, área pública, prévia no WhatsApp e visitas | **M4** dom 07/02: **R2 completa em produção** |
| **7** | Seg 08/02 – Sex 12/02 | Ensaio da Escala de março com um Coordenador, correções, testes finais | **Entrega** sex 12/02 |

> **Feriados e datas litúrgicas:** sexta, 01/01 (Santa Maria, Mãe de Deus). Segunda e terça, 08 e 09/02 (Carnaval). Quarta, 10/02 (Quarta-feira de Cinzas). A Escala de março/2027 cobre a Quaresma e a Semana Santa (Páscoa em 28/03), então tem muitas Missas especiais.

**Regra de corte:** a R1 não é cortada, porque sem ela a Escala de março não sai pelo app. Se um marco atrasar, a R2 perde itens na ordem da decisão D3. O dia 12/02 não muda.

---

## 5. Banco de dados, infraestrutura e operação (BD)

### 5.1 R1

| ID | Item | Req. / Arquitetura | Pronto quando (inclui testes) | Tam. | Prazo | Depende de | Situação |
|---|---|---|---|---|---|---|---|
| **BD-01** | **Esqueleto do repositório**: projeto Django com os apps `contas`, `escala`, `calendario` e `musica_liturgia`; projeto Vue em `frontend/`; `docker-compose.yml` de desenvolvimento com PostgreSQL 18, a mesma versão do CI e da produção (ADR 0008) e a aplicação; configuração por variáveis de ambiente; `TIME_ZONE = "America/Sao_Paulo"`, `USE_TZ = True` e `LANGUAGE_CODE = "pt-br"` | RNF07, RNF09, ADR 0009, Banco N4 (estratégia 1) | `docker compose up` sobe o banco e um "olá" da API e da PWA. Um teste de fumaça roda contra o PostgreSQL | M | Qui 31/12 | DOC-01 | **Feito** (02/01/2027) |
| **BD-02** | **CI no GitHub Actions** em todo PR para `develop` e `main`: lint (ruff, ESLint), testes do back contra PostgreSQL em serviço, testes do front, cobertura ≥ 70%, bandit, pip-audit, Semgrep, auditoria do npm e conferência do contrato OpenAPI. Proteção das branches `develop` e `main` (ADR 0002) | RNF05, RNF07, ADR 0002 | Um PR de teste com cobertura abaixo de 70% é recusado. Os checks são obrigatórios na `develop` e na `main` | M | Sáb 02/01 | BD-01 | **Feito** (02/01/2027) |
| **BD-03** | **Criar a VM e comprar o domínio**: assinatura Azure for Students, VM B2ats_v2 com Ubuntu LTS na região North Central US (a B1s e as regiões Brazil South e East US estão bloqueadas para a assinatura), IP público estático, swap, `ufw` e Docker, domínio `.com.br` e o DNS apontando para o IP da VM. Na criação, conferir na estimativa de custo do portal se a VM sai da franquia gratuita ou do crédito | ADR 0009, L10, D1 | VM criada, custo mensal conferido e o domínio resolvendo para o IP | P | Sex 08/01 | — | Em andamento |
| **BD-04** | **Models e migrations do app `contas`**, exatamente como no Nível 4 do banco: `CONTA`, `TENTATIVA_LOGIN` e `ACAO_ADMINISTRATIVA`. Cache do Django em banco (`createcachetable`) para os limites por IP e as solicitações de redefinição | Banco N4, RF01.2, RF03.3, RF41 | Testes das constraints: e-mail único normalizado, estado com choices, `CHECK`s do Nível 4. Migrations rodam do zero no PostgreSQL do CI | M | Seg 04/01 | BD-01 | Pendente |
| **BD-05** | **Configuração do Anexo A** em classes de configuração (`ParametrosContasConfig`, `ParametrosEscalaConfig` e as do Calendário), lidas do `settings` | Anexo A, Backend N3 (parâmetros) | Nenhum número do Anexo A fora da configuração. Um teste lê cada valor | P | Seg 04/01 | BD-01 | Pendente |
| **BD-06** | **Produção na VM**: `docker-compose.yml` de produção (Caddy, aplicação, PostgreSQL sem porta publicada, backup), `Caddyfile` com `/`, `/app/`, `/api/` e `/admin/`, HTTPS automático, firewall só com 443, 80 e 22, SSH só com chave, arquivo de ambiente com os segredos fora do repositório, usuário do banco da aplicação separado; swap de 2 GB na VM, limite de memória e `restart: unless-stopped` em cada serviço, Gunicorn com 2 workers e PostgreSQL com `shared_buffers` e `max_connections` baixos | ADR 0009, Implantação, RNF05 | "Olá" da API e da PWA em produção por HTTPS (**M1**). O banco não responde de fora da VM | G | Sáb 09/01 | BD-03 | Pendente |
| **BD-07** | **CD por SSH**: a cada merge na `main`, gerar as imagens `amd64`, publicar no GitHub Container Registry, entrar na VM, rodar `docker compose pull` e `up -d`, depois `migrate` e `createcachetable` | Visão 9.2, ADR 0009, Banco N4 (nota 8) | Um merge na `main` aparece em produção sem passo manual | M | Dom 10/01 | BD-02, BD-06 | Pendente |
| **BD-08** | **Brevo**: conta no e-mail do projeto, domínio autenticado com SPF, DKIM e DMARC, chave SMTP no arquivo de ambiente, `EMAIL_TIMEOUT = 10` | ADR 0006, RF42 | Um e-mail de teste sai de produção e chega à caixa de entrada, e não ao spam | P | Sáb 09/01 | BD-03, BD-06 | Pendente |
| **BD-09** | **Models e migrations dos apps `calendario` e `escala`**: `DATA_ESPECIAL`; `EQUIPE`, `NOME_PESSOA`, `INTEGRANTE_EQUIPE`, `ESCALA`, `CELULA`, `MISSA_ESPECIAL`, `HORARIO_MISSA_ESPECIAL`, `NOME_LITURGICO_DIA` e `CONTATO_RODAPE` | Banco N4, RN01–RN04, RN08, RN09 | Testes das constraints do Nível 4: uma Equipe por Célula, `versao` da Escala, Nome de pessoa normalizado, Dupla sem duplicar com a ordem dos nomes trocada, uma Escala em montagem | G | Ter 12/01 | BD-04 | Pendente |
| **BD-10** | **Carga inicial das Datas especiais** (`CargaDatasEspeciais`), por data migration | RF13, Calendário N4b | `migrate` do zero cria as Datas especiais iniciais com aviso e nome | P | Qua 13/01 | BD-09, BE-05 | Pendente |
| **BD-11** | **Cron da VM**: `ExpirarPendentesCommand` e `clearsessions` uma vez por dia, depois do backup, com o aviso ao Healthchecks.io no fim | RF02.4, ADR 0007, ADR 0009 | Tarefas rodando em produção, com log, e o check `tarefas-diarias` verde | P | Ter 26/01 | BD-07, BE-03 | Pendente |
| **BD-12** | **Backup** (ADR 0005): container com `pg_dump`, `age`, `rclone` e `msmtp`; par de chaves do `age` com a privada fora da VM; cliente OAuth próprio no Google Cloud, com a tela de consentimento publicada e o escopo `drive.file`; retenção de 30 dias; e-mail de falha; avisos ao Healthchecks.io. **Primeiro restore** num banco limpo, anotado no checklist de operação | RF40, RNF02, RNF08.3, ADR 0005 | Backup diário em produção. Uma falha forçada manda o e-mail e marca o check como falho. O restore sobe o app com as contas e as Escalas | M | Qui 28/01 | BD-06, BD-08 | Pendente |
| **BD-13** | **Monitoramento** (ADR 0007): UptimeRobot na página de login do Django Admin (até a R2), checks `backup-diario` e `tarefas-diarias` no Healthchecks.io | RF42, ADR 0007 | Derrubar o Gunicorn de propósito gera o aviso do UptimeRobot | P | Qui 28/01 | BD-06 | Pendente |
| **BD-14** | **Teste de carga**: 100 usuários simultâneos, p95 ≤ 2 s nas páginas e na API, PDF em até 10 s | RNF01 | Resultado registrado. Se não chegar à meta, abrir item de correção | M | Sáb 30/01 | BE-09 | Pendente |

### 5.2 R2

| ID | Item | Req. / Arquitetura | Pronto quando (inclui testes) | Tam. | Prazo | Depende de | Situação |
|---|---|---|---|---|---|---|---|
| **BD-15** | **Models e migrations do app `musica_liturgia`**: `ARTIGO`, `VERSAO_ARTIGO`, `DOCUMENTO`, `CITACAO`, `CONTAGEM_VISITAS` e `MARCA_VISITA_DO_DIA`. Volume de mídia ligado ao Django (gravação) e ao Caddy (leitura) | Banco N4, RN13, RN21, ADR 0009 | Testes das constraints do Nível 4, entre elas `(estado = 'publicado') = (publicada_id IS NOT NULL)`. Contagem sem IP (RI12) | M | Seg 01/02 | BD-09 | Pendente |
| **BD-16** | **Cron e monitor da R2**: `LimparMarcasCommand` no cron diário; UptimeRobot passa a checar a página inicial | RN21, RNF08.3, ADR 0007 | Marca do visitante único apagada no dia seguinte. O monitor checa `/` | P | Sáb 06/02 | BD-11, BE-13 | Pendente |

---

## 6. Backend (BE)

### 6.1 R1

| ID | Item | Req. / Arquitetura | Pronto quando (inclui testes) | Tam. | Prazo | Depende de | Situação |
|---|---|---|---|---|---|---|---|
| **BE-01** | **Contrato OpenAPI**: drf-spectacular gerando o esquema, versionado no repositório e conferido no CI; códigos de erro como no Nível 3 do front | Visão 9.2, Front N3 (nota sobre erros) | O CI falha se o esquema gerado divergir do versionado | P | Sáb 02/01 | BD-01 | Pendente |
| **BE-02** | **Cadastro e aprovação** (Contas 4a): `CadastroService`, `EmailNormalizer`, `SenhaValidator`, `CienciaPrivacidadeAusenteError`, `AprovacaoService`, `EmailContaService` (aviso de cadastro pendente, aprovação e recusa neutra), `ContasPendentesView`, `AprovacaoView`, `CadastroView`, `LimitePorIpThrottle` | RF01, RF02.1–RF02.3, RNF05, RNF08.1, Contas N4a | Testes dos critérios do RF01 e do RF02: e-mail único sem diferenciar maiúsculas, Conta pendente, e-mails enviados (backend `locmem`), recusa apaga a conta e libera o e-mail, aprovação concorrente com `select_for_update` | G | Ter 05/01 | BD-04, BD-05 | Pendente |
| **BE-03** | **Entrada, sessão e redefinição** (Contas 4b): `LoginService`, `TentativaLoginTracker` (bloqueio, RF03.3), `SessaoView`, `RedefinicaoSenhaService`, `TokenRedefinicaoGenerator`, `SolicitacaoRedefinicaoTracker`, `SolicitarRedefinicaoView`, `RedefinirSenhaView`. Cookie de sessão `HttpOnly`, `Secure`, `SameSite`, com CSRF | RF03, RF04, RNF05, Contas N4b | Testes: sem revelar se o e-mail existe, estado informado só com a senha certa, bloqueio e limites por IP do Anexo A, link de uso único válido por 1 hora que encerra as outras sessões | M | Qua 06/01 | BE-02 | Pendente |
| **BE-04** | **Gestão, exclusão e registro** (Contas 4c): `ContaGestaoService` (desativar, reativar, troca de e-mail pelo Admin, papéis com `HierarquiaPapeis`), permissões `EhCoordenador` e `EhAdmin`, `MinhaContaView` (RF05.1), `ExclusaoContaService` (RF08), `RegistroAcoesService` e `RegistroAcoesView` (RF41), `CriarAdminCommand` (RF06), `ExpirarPendentesCommand` (RF02.4), `ContaAdmin` | RF02.4, RF05, RF06, RF07, RF08, RF41, RNF08.4, Contas N4c | Testes: Coordenador não muda papel nem desativa Coordenador, desativar encerra as sessões, exclusão apaga e-mail e senha e mantém o nome como texto, um Admin só, cada ação do RF41 registrada | G | Sex 08/01 | BE-03 | Pendente |
| **BE-05** | **Erros e e-mail resilientes**: `ADMINS` e `mail_admins` sem dados de formulário; falha de envio vai para o log sem desfazer a operação | RF42, RNF02, ADR 0006 | Teste: SMTP fora do ar não impede o cadastro nem gera erro 500; o e-mail de erro não traz o corpo da requisição | P | Sáb 09/01 | BE-02 | Pendente |
| **BE-06** | **Calendário litúrgico** (Calendário 4a): `DomingoDePascoa` (`dateutil.easter`), `TempoLiturgicoService`, `TempoDoDia`, `NomeLiturgicoService`, `RegraNomeDomingo`, `NumeracaoDoTempo`, `AlgarismoRomano`, `DomingoComNomeProprio` | RF12.1, RF12.2, RF24.1, Calendário N4a | **Testes de propriedade** da Páscoa, das Datas móveis e dos Nomes litúrgicos, comparados com tabelas conhecidas de vários anos (RNF07) | G | Qua 13/01 | BD-09 | Pendente |
| **BE-07** | **Datas especiais** (Calendário 4b): `DataEspecialService`, `DataEspecialValidator`, `DataMovelSoAdminError`, `ResolvedorDatasEspeciais`, `DatasAvisoService`, `DatasEspeciaisView`, `DataEspecialView`, `DataEspecialAdmin` | RF12.4, RF13, Calendário N4b | Testes: Coordenador inclui, edita e exclui as fixas e avulsas; só o Admin mexe nas móveis; aviso das Datas especiais que caem no Período da Escala | M | Qui 14/01 | BE-06 | Pendente |
| **BE-08** | **Equipes e Nomes de pessoa** (Escala 4a): `EquipeService`, `NomePessoaResolver`, `NomeNormalizer`, `PrimeiroNomeRepetidoError` (RN09), `EquipeDuplicadaError`, `EquipesView`, `EquipeView`, `SugestaoNomesView` | RF09, RN09, L06, Escala N4a | Testes: Ministério só pelo nome; Dupla com a ordem dos nomes trocada não duplica; renomear vale nas Escalas antigas; desativar tira da escolha e mantém nas Escalas | M | Sáb 16/01 | BD-09 | Pendente |
| **BE-09** | **Nova escala e Escala de partida** (Escala 4b): `MesPermitidoValidator`, `PeriodoEscalaCalculator` (regra do domingo, RN01), `NovaEscalaService`, `CopiaPorPosicaoService`, `GradeHorarios`, `FimDeSemana`, Escala de partida (RF10) | RF10, RF11, RN01–RN04, Escala N4b | Testes: só o mês seguinte ao da última publicada; fins de semana pela regra do domingo; cópia por posição dos fins de semana 1 a 4 e da Escala fixa da semana; 5º fim de semana e Células com Equipe desativada vazios e destacados; Escala de partida de fevereiro/2027 com os 4 fins de semana | G | Ter 19/01 | BE-06, BE-08 | Pendente |
| **BE-10** | **Montagem, Missas especiais, Nomes litúrgicos e Rodapé** (Escala 4c): `MontagemService`, `VersaoEscalaGuard` e `EscalaDesatualizadaError` (RF14.2), `EquipeJaEscaladaError`, `MissaEspecialService`, `FormatadorMissaEspecial`, `NomesLiturgicosView` (RF12.3), `RodapeValidator` e `RodapeView` (RF16), `AvisosDatasEspeciaisView`, `CelulasView` | RF12.3, RF14, RF15, RF16, Escala N4c | Testes: trocar a Equipe de uma Célula; salvar sobre versão desatualizada é recusado com aviso (concorrência no PostgreSQL); Missa especial dentro do Período; substituição de horário; rodapé com 1 a 3 contatos e telefone válido; cada Escala guarda o rodapé da sua publicação | G | Sex 22/01 | BE-09 | Pendente |
| **BE-11** | **Publicação, PDF e histórico** (Escala 4d): `GeradorPdfEscala` (WeasyPrint), `LayoutEscalaPdf`, `ContextoPdf`, `PdfEscalaView` (prévia), `CelulasVaziasValidator` e `EscalaIncompletaError`, `PublicacaoService`, `EscalaPublicadaError`, `EscalasView` e `EscalasPublicadasView` (RF18), `ExclusaoEscalaService` | RF17, RF18, RF41, RNF01, Escala N4d | Testes com **PDF real**: prévia com as Células vazias marcadas; publicar só sem Célula vazia; edição de Escala publicada registrada (RF41); PDF em até 10 s; só a Escala em montagem pode ser excluída | G | Qua 27/01 | BE-10 | Pendente |

### 6.2 R2

| ID | Item | Req. / Arquitetura | Pronto quando (inclui testes) | Tam. | Prazo | Depende de | Situação |
|---|---|---|---|---|---|---|---|
| **BE-12** | **Ciclo de vida do Artigo** (Música na Liturgia 4a): `CicloDeVidaArtigoService`, `EstadoArtigo`, `TransicaoInvalidaError`, `TokenPreviaGenerator`, `RevisaoNaoRegistradaError`, `VersaoArtigoValidator` e `ConteudoInvalidoError`, `MarkdownRenderer` com sanitização, `ArtigoAdmin`, `DocumentoAdmin` com as Citações | RF21, RF22, RF23.1, RN13, ADR 0001, Música N4a | Testes de cada transição do RF21 (Rascunho → Em revisão → Publicado, correção pequena, nova versão, tirar do ar); publicar exige Revisor e data; Markdown sem script nem HTML proibido; capa JPEG, PNG ou WebP até 2 MB com texto alternativo | G | Ter 02/02 | BD-15 | Pendente |
| **BE-13** | **Área pública** (Música na Liturgia 4b), a partir do protótipo `prototipos/pagina-inicial/` e do `DESIGN.md`: `PaginaInicialView` com o Tempo litúrgico do dia (RF24.1), `ListaArtigosView` com filtros (RF24.2), `ArtigoView` e `PaginaArtigoBuilder`, `PreviaArtigoView` (sem indexação), `DocumentosView` (RF23.2), `PrivacidadeView` (RNF08.1), `OpenGraphBuilder` (RF25) | RF23.2, RF24, RF25, RNF06, ADR 0003, Música N4b | Testes: Open Graph no HTML do Artigo e imagem padrão sem capa; Link de prévia com `noindex` e sem capa; páginas funcionam sem JavaScript; Artigo não publicado dá 404 | G | Qui 04/02 | BE-12, BE-06 | Pendente |
| **BE-14** | **Contador de visitas** (Música na Liturgia 4c): `ConsentimentoView` e `ConsentimentoCookies` (RF26.1), `ContadorVisitasService` com *upsert* e `F()`, `IdentificadorVisitante`, `DetectorRobos`, `OrigemResolver`, `LimparMarcasCommand`, `RelatorioVisitasService` e `RelatorioVisitasView` (RF26.3) | RF26, RN21, RI12, RNF08.5, Música N4c | Testes: leitura contada com o cookie recusado, visitante único só com o cookie aceito, origem só pelo domínio, nenhum IP gravado, contagem concorrente correta no PostgreSQL | M | Sáb 06/02 | BE-13 | Pendente |

---

## 7. Frontend (FE)

### 7.1 R1

| ID | Item | Req. / Arquitetura | Pronto quando (inclui testes) | Tam. | Prazo | Depende de | Situação |
|---|---|---|---|---|---|---|---|
| **FE-01** | **Esqueleto da PWA**: Vite, Vue 3, Vue Router, Pinia e `vite-plugin-pwa` com base `/app/`; manifest e ícone provisório; tokens do `DESIGN.md`; `apiClient` (CSRF, erros e `versao`); `Router` com `meta.papel` e `meta.title`; menu por papel no `App`; página não encontrada; `AvisoNovaVersao` | RF39, RN12, ADR 0003, Front N3 (roteamento e estado) | Testes do `Router` (redireciona sem sessão e com papel abaixo do pedido) e do `apiClient` (CSRF e erros) com servidor simulado. Service worker só em `/app/` | M | Dom 03/01 | BD-01 | Pendente |
| **FE-02** | **Telas de Conta** e `sessaoStore`: entrar, cadastro com o aviso de privacidade, recuperar e redefinir a senha (`uid` e `token` da query string), Minha conta (nome, senha, excluir a conta) e a mensagem do Membro até a R3 | RF01, RF03, RF04, RF05.1, RF08, RNF08.1 | Testes de componente e da store; nenhum dado sensível guardado no aparelho | M | Qui 07/01 | FE-01, BE-03 | Pendente |
| **FE-03** | **Telas de Gestão de contas** e `contasStore`: Contas pendentes (aprovar e recusar), Contas (desativar, reativar; papel e e-mail só para o Admin) e Registro de ações (só Admin) | RF02, RF05.2, RF06, RF07, RF41 | Testes de componente e da store. Coordenador não vê as ações do Admin | M | Sáb 09/01 | FE-02, BE-04 | Pendente |
| **FE-04** | **Equipes e Datas especiais** (`/app/equipes`, `/app/datas-especiais`) no `escalaStore`: cadastro de Ministério, Dupla e Solista com sugestão de nomes e o pedido de nome completo (RN09); Datas especiais fixas e avulsas | RF09, RF13.1, RN09 | Testes de componente e da store | M | Seg 18/01 | FE-03, BE-07, BE-08 | Pendente |
| **FE-05** | **Escalas, Nova escala e Escala de partida** (`/app/escalas`, `/app/escalas/nova`): lista com estado (RF18), "Nova escala" só para o mês permitido, opção "Escala de partida" enquanto não há Escala, avisos de Datas especiais | RF10, RF11, RF12.4, RF18 | Testes de componente e da store | M | Qua 20/01 | FE-04, BE-09 | Pendente |
| **FE-06** | **Montagem da Escala** (`/app/escalas/:id`): tabelas de sábados e de domingos e Escala fixa da semana, troca de Equipe por Célula, Células vazias destacadas, Missas especiais, Nomes litúrgicos editáveis, Rodapé e o aviso de versão desatualizada. Em 360 px, só as tabelas rolam, dentro do próprio quadro | RF12.3, RF14, RF15, RF16, RF39, Front N4a | Testes de componente, da store e da edição simultânea (resposta de conflito) | G | Dom 24/01 (**M2**) | FE-05, BE-10 | Pendente |
| **FE-07** | **Prévia, publicação e PDF**: prévia do PDF, "Publicar e baixar PDF" habilitado só sem Célula vazia, baixar e editar depois de publicada, excluir a Escala em montagem | RF17, RF18, Front N4b | Testes de componente e da store | M | Qui 28/01 | FE-06, BE-11 | Pendente |
| **FE-08** | **Teste de ponta a ponta** "Nova escala → Publicar e baixar PDF", com Playwright, no CI, contra a aplicação e o PostgreSQL | RNF07 | Teste passando no CI e obrigatório na `develop` | M | Sáb 30/01 | FE-07, BD-02 | Pendente |

### 7.2 R2

| ID | Item | Req. / Arquitetura | Pronto quando (inclui testes) | Tam. | Prazo | Depende de | Situação |
|---|---|---|---|---|---|---|---|
| **FE-09** | **Relatório de visitas** (`/app/visitas`) e `visitasStore`: leituras, visitantes únicos e origens por Artigo, no mês | RF26.3 | Testes de componente e da store. É o primeiro item a sair se a R2 atrasar (decisão D3) | P | Dom 07/02 | BE-14 | Pendente |

### 7.3 Fora da R1 e da R2 (não implementar)

Telas da Biblioteca, Leitor de Cifra, Consulta da Escala pelos Membros (R3); Responsáveis, pedidos de desativação, Minhas missas, Avisar falta e Sugestões (R4); `acervoOfflineStore` e `preferenciasCifraStore` (R3).

---

## 8. Testes de aceite, produção e segurança (QA)

| ID | Item | Req. | Pronto quando | Tam. | Prazo | Depende de | Situação |
|---|---|---|---|---|---|---|---|
| **QA-01** | Teste de ponta a ponta do **M1 em produção**: cadastro → e-mail ao Coordenador → aprovação → e-mail à pessoa → entrar → redefinir a senha | RF01–RF04 | Fluxo completo em produção, com os e-mails na caixa de entrada | P | Dom 10/01 | BD-07, BD-08, FE-03 | Pendente |
| **QA-02** | **Criar o Admin e as contas dos Coordenadores** em produção (`CriarAdminCommand` e cadastro com aprovação) | RF06 | Admin único criado; Coordenador 1 e Coordenador 2 com papel dado pelo Admin | P | Seg 25/01 | QA-01 | Pendente |
| **QA-03** | **Cadastrar as Equipes reais e digitar a Escala de partida** (fevereiro/2027) em produção, a partir do PDF real que fica fora do repositório | RF09, RF10, Visão 5.5 | Escala de partida confirmada, como a última publicada, sem PDF | M | Dom 31/01 (**M3**) | FE-06, QA-02 | Pendente |
| **QA-04** | **Compatibilidade e acessibilidade**: instalar a PWA no Android e no iOS; conferir as telas em 360 px; conferir os navegadores do RNF06; checagem automática de acessibilidade nas telas | RF39, RNF04, RNF06 | Lista conferida e problemas abertos como itens | P | Sáb 30/01 | FE-07 | Pendente |
| **QA-05** | **Revisão de segurança da R1**: `/security-review` no código, conferência de que o repositório não tem dados pessoais, de que o banco não responde de fora e de que toda permissão é conferida no servidor | RNF05, RNF08 | 0 achados críticos ou altos em aberto | P | Dom 31/01 | BE-11, BD-06 | Pendente |
| **QA-06** | **Prévia do WhatsApp num celular real**: colar o link de um Artigo Publicado e de um Link de prévia no WhatsApp | RF25 | Título, resumo e imagem no Artigo; no Link de prévia, sem a capa | P | Sáb 06/02 | BE-13 | Pendente |
| **QA-07** | **Revisão de segurança da R2**: Markdown sanitizado, Link de prévia imprevisível, cookie só com consentimento, nenhum IP gravado | RNF05, RNF08.5, RI12 | 0 achados críticos ou altos em aberto | P | Dom 07/02 | BE-14 | Pendente |
| **QA-08** | **Ensaio com um Coordenador**: montar a Escala de março/2027 (Quaresma e Semana Santa), publicar e comparar o PDF com o layout usado hoje | Visão 3.5 (critério de sucesso), RF11–RF17 | Escala de março publicada pelo app e PDF aprovado pelo Coordenador | M | Qua 10/02 | QA-03 | Pendente |

---

## 9. Documentação, decisões e conteúdo (DOC)

| ID | Item | Pronto quando | Tam. | Prazo | Depende de | Situação |
|---|---|---|---|---|---|---|
| **DOC-01** | ~~ADR 0008 das ferramentas de teste e de qualidade (D4)~~ **Feito em 29/12/2026** | ADR 0008 aceita e o README atualizado | P | Qui 31/12 | — | Pendente |
| **DOC-02** | ~~Atualizar a Visão 4.4 com a compra do domínio antes da R1 (D1)~~ **Feito em 29/12/2026** (Visão 1.3) | Visão e Requisitos sem contradição com as ADRs 0004 e 0006 | P | Sex 01/01 | — | Pendente |
| **DOC-03** | **Trocar os links do Docsify** de `develop` para `main`, como combinado para quando o código começar | Nenhum link da documentação para fora de `docs/` aponta para a `develop` | P | Dom 03/01 | BD-01 | Pendente |
| **DOC-04** | **Texto do aviso de privacidade** (RNF08.1): finalidades, base legal, retenção, exclusão e cookies | Texto revisado, usado no cadastro da R1 e na página de privacidade da R2 | P | Seg 04/01 | — | Pendente |
| **DOC-05** | **README técnico e checklist de operação**: rodar em desenvolvimento, fazer o deploy, restaurar o backup e o teste mensal de restore | Passos testados uma vez do zero, inclusive o restore do BD-12 | M | Sáb 30/01 | BD-12 | Pendente |
| **DOC-06** | **Escrever e revisar os primeiros Artigos** (quantidade em D2), com as Citações dos Documentos e a revisão pelo Link de prévia (ADR 0001) | Artigos Publicados, cada um com Revisor e data registrados | G | Dom 07/02 | BE-12 | Pendente |
| **DOC-07** | **Apresentar o projeto à Coordenação** antes de divulgar a Música na Liturgia (Visão 4.3, dependência) | Coordenação de acordo; até lá os Artigos não são divulgados | P | Qua 10/02 | DOC-06 | Pendente |
| **DOC-08** | **Notas da R1 e da R2** a partir dos Conventional Commits, tags `v1.0.0` e `v2.0.0` | Notas publicadas no GitHub | P | Sex 12/02 | QA-08 | Pendente |

---

## 10. Rastreabilidade — requisitos × itens

| Requisito | Itens |
|---|---|
| RF01, RF02 | BD-04, BE-02, FE-02, FE-03, QA-01 |
| RF03, RF04 | BD-04, BE-03, FE-02, QA-01 |
| RF05, RF06, RF07, RF08 | BE-04, FE-02, FE-03, QA-02 |
| RF09 | BD-09, BE-08, FE-04, QA-03 |
| RF10, RF11 | BE-09, FE-05, QA-03 |
| RF12 | BE-06, BE-07, BE-10, FE-05, FE-06 |
| RF13 | BD-10, BE-07, FE-04 |
| RF14, RF15, RF16 | BE-10, FE-06 |
| RF17, RF18 | BE-11, FE-07, FE-08, QA-08 |
| RF21, RF22, RF23 | BD-15, BE-12, BE-13, DOC-06 |
| RF24, RF25 | BE-13, QA-06 |
| RF26 | BD-16, BE-14, FE-09 |
| RF39 | FE-01, FE-06, QA-04 |
| RF40 | BD-12, DOC-05 |
| RF41 | BE-04, BE-11, FE-03 |
| RF42 | BD-08, BD-13, BE-05 |
| RNF01 | BD-14, BE-11 |
| RNF05, RNF08 | BD-02, BD-06, QA-05, QA-07, DOC-04 |
| RNF07 | BD-02, BE-06, FE-08 |

---

## 11. Andamento

### BD-01 — Esqueleto do repositório (Feito em 02/01/2027)

Branch `feature/bd-01-esqueleto`, criada da `develop`.

**Entregue:**

- `backend/`: projeto Django `config` com os apps `contas`, `escala`, `calendario` e `musica_liturgia` (sem models ainda). Configuração por variáveis de ambiente (`DJANGO_SECRET_KEY`, `DJANGO_DEBUG`, `DJANGO_ALLOWED_HOSTS`, `POSTGRES_*`), `LANGUAGE_CODE = "pt-br"`, `TIME_ZONE = "America/Sao_Paulo"` e `USE_TZ = True`. Endpoint `GET /api/ola/`. Dependências em `requirements.txt` e `requirements-dev.txt`; ruff e pytest configurados no `pyproject.toml`; `Dockerfile` com Python 3.13.
- `frontend/`: Vue 3 com Vite, base `/app/` e proxy de `/api` para a API. A página mostra o "olá" que vem da API. Vue Router, Pinia e `vite-plugin-pwa` ficam para a FE-01.
- `docker-compose.yml` de desenvolvimento: `db` (`postgres:18` com healthcheck), `api` e `pwa` (Node 24). `.env.example` com os valores de desenvolvimento.
- Teste de fumaça `backend/tests/test_fumaca.py`: confere a resposta de `/api/ola/` e que o banco é PostgreSQL.

**Verificado:**

- `docker compose exec api pytest`: `1 passed`, com Python 3.13.18 e Django 5.2.20, contra o PostgreSQL 18 do compose.
- `http://localhost:5173/app/` mostra "Olá do Tom Litúrgico", vindo da API.
- ruff sem achados, `manage.py check` sem problemas, `vite build` ok e `npm audit` com 0 vulnerabilidades.

**Corrigido durante a verificação:** o proxy do Vite envia `Host: api:8000`, e o Django respondia 400. O `docker-compose.yml` passou a incluir `api` no `DJANGO_ALLOWED_HOSTS` do serviço `api`.

**Pendente da Definition of Done:**

- Commit, PR para a `develop` e revisão por agente (ADR 0002).
- CI verde: depende da BD-02.
- O teste de fumaça não entrou num commit antes do código (TDD).

### BD-03 — Criar a VM e comprar o domínio (Em andamento)

**Conferido em 02/01/2027:**

- VM criada em 31/12/2026, com Ubuntu 24.04.5 LTS e IP `20.80.48.150`.
- Swap de 2 GB em `/swapfile`.
- `ufw` ativo, liberando só OpenSSH, `80/tcp` e `443/tcp`. Pela rede, as portas 5432 e 8000 não respondem.
- Docker 29.10.2 e Docker Compose v5.8.1 instalados, com o serviço `docker` ativo.
- Domínio `tomliturgico.com.br` comprado em 01/01/2027 no registro.br. A raiz e o `www` (CNAME para a raiz) resolvem para `20.80.48.150`.

**Pendente:** conferir o custo mensal. Em 02/01/2027 o gasto era R$ 2,54, o que ainda não mostra se a VM sai da franquia gratuita ou do crédito. A Análise de custo do portal não aceita esta assinatura: conferir pelo Education hub em 04/01/2027. Cerca de R$ 4 indica a franquia; R$ 8 a 9 indica o crédito.
