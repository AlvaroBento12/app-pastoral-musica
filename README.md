# Tom Litúrgico

> PWA que reúne a escala mensal dos músicos, textos públicos sobre a música na liturgia e uma biblioteca de cifras da Pastoral da Música da Paróquia São Sebastião (Gama, Brasília-DF).

**Tom Litúrgico** é o nome do projeto, com o domínio `tomliturgico.com.br`. Projeto pessoal, sem fins lucrativos, desenvolvido por uma pessoa só (back-end, front-end, banco de dados, infraestrutura e documentação).

📌 **Situação:** em fase de documentação. O desenvolvimento ainda não começou, mas já há um [protótipo da área pública](#protótipo-da-área-pública) (só frontend).

📘 **Documentação:** no site [alvarobento12.github.io/app-pastoral-musica](https://alvarobento12.github.io/app-pastoral-musica/#/), na pasta [`docs/`](docs/) e no [glossário do domínio](CONTEXT.md) (ver [Documentação](#documentação)).

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Releases e funcionalidades](#releases-e-funcionalidades)
- [Quem pode usar](#quem-pode-usar)
- [Hospedagem planejada](#hospedagem-planejada)
- [Protótipo da área pública](#protótipo-da-área-pública)
- [Documentação](#documentação)
- [Tecnologias](#tecnologias)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Fluxo de trabalho](#fluxo-de-trabalho)
- [Uso de IA no projeto](#uso-de-ia-no-projeto)
- [Licença](#licença)
- [Autor](#autor)

---

## Sobre o projeto

A Pastoral da Música da Paróquia São Sebastião escala músicos para cerca de 70 missas por mês. Hoje a escala é montada à mão pelo Coordenador, num modelo em Word ou Excel, e enviada em PDF no grupo de WhatsApp. Como as datas e os nomes das equipes são digitados mês a mês, aparecem erros, e o histórico das escalas não é reaproveitado. Além disso, não existe um acervo comum de cifras (o que gera tons trocados e cifras divergentes), e a comunidade tem pouco acesso a explicações simples sobre o papel da música na missa.

O app reúne tudo num só lugar:

- **Escala mensal:** montada a partir do mês anterior, por posição do fim de semana, com as datas e os nomes litúrgicos calculados e o PDF gerado no layout atual. A montagem é determinística: não usa IA generativa;
- **Música na Liturgia:** Artigos públicos sobre a música na missa, apoiados em documentos da Igreja, revisados antes da publicação e fáceis de compartilhar no WhatsApp;
- **Biblioteca de músicas:** acervo de cifras alimentado pelos próprios Membros, com transposição de tom, busca e leitura offline;
- **Visão do músico:** sugestões de músicas para cada missa, conforme o tempo litúrgico e a parte da missa, consulta da própria escala e aviso de falta.

O calendário litúrgico é calculado pelo próprio app, a partir da data da Páscoa, e é usado pela Escala, pela Música na Liturgia e pelas Sugestões.

## Releases e funcionalidades

| Release | Prioridade | Data | Conteúdo |
|---|---|---|---|
| **R1 — Contas e Escala mensal** | Compromisso | 12/02/2027 | Cadastro com aprovação, papéis, desativação e exclusão da conta · Equipes e Escala de partida · Nova escala por cópia do mês anterior · nomes litúrgicos e avisos de Datas especiais · trocas, Missas especiais e Rodapé · publicação, PDF e histórico das escalas |
| **R2 — Música na Liturgia** | Compromisso | 12/02/2027 | Artigos públicos com Documentos e Citações · navegação pública · prévia de links no WhatsApp · contador de visitas com consentimento |
| **R3 — Biblioteca de músicas** | Desejável | 12/02/2027 | Cadastro de Músicas e Cifras (com importação por link) · transposição e simplificação · busca e filtros · moderação e Histórico de publicações · Favoritas · leitura offline · consulta da Escala pelos Membros |
| **R4 — Visão do músico** | Desejável | 12/02/2027 | Sugestões para a missa · Minhas missas · aviso de falta · Responsável da Equipe |

A meta é que a escala de **março/2027** já seja gerada pelo app. O detalhamento por requisito está no [Documento de Requisitos](docs/requisitos/documento-de-requisitos-pastoral.md) (Seção 7, *Resumo por Release*).

## Quem pode usar

| Perfil | Como acessa | O que pode fazer |
|---|---|---|
| **Visitante** | Sem login | Ler a Música na Liturgia |
| **Membro** | Conta aprovada por um Coordenador ou pelo Admin | Consultar e alimentar a Biblioteca e, na R4, ver a escala da sua Equipe e avisar falta |
| **Coordenador** | Papel dado pelo Admin | Tudo do Membro, montar e publicar a Escala, aprovar contas e moderar a Biblioteca |
| **Admin** | O desenvolvedor | Acesso total: aprova contas e dá e retira o papel de Coordenador |

Contas pendentes ou desativadas não veem conteúdo restrito. Na R1, só os Coordenadores e o Admin usam o sistema de fato; o link de cadastro é divulgado aos Membros na R3. As definições completas de cada termo estão no [glossário do domínio](CONTEXT.md).

## Hospedagem planejada

A meta é **custo zero**, com exceção do domínio `.com.br`:

- **Servidor:** VM B2ats_v2 (1 GB de RAM) do Azure for Students, na região North Central US, com Docker Compose, Caddy, Gunicorn e o PostgreSQL num container na própria VM, sem banco gerenciado. A hospedagem é reavaliada no planejamento da R3;
- **Backup:** `pg_dump` diário, criptografado e guardado no Google Drive de uma conta do próprio projeto;
- **E-mail:** Brevo, no plano gratuito, para os avisos de cadastro, aprovação e recuperação de senha.

Essas escolhas estão no [Documento de Visão](docs/requisitos/documento-de-visao-pastoral.md) (Seção 4.4) e nas [ADRs](docs/adr/README.md) 0005 a 0007 e 0009 (backup, e-mail, monitoramento e hospedagem).

## Protótipo da área pública

A pasta [`prototipos/pagina-inicial/`](prototipos/pagina-inicial/) tem um protótipo navegável da **Música na Liturgia**, a área pública do site. É só frontend, em HTML e CSS estáticos com o mínimo de JavaScript, para virar os templates do Django depois ([ADR 0003](docs/adr/0003-area-publica-renderizada-no-servidor.md)). Os textos e as datas são exemplos e ainda não foram revisados.

- **Página inicial:** o texto mais recente, inteiro (no protótipo, "Por que o Glória volta a ser cantado no Natal");
- **Outros conteúdos**, cada um em sua página: o que muda na música no tempo litúrgico, as partes da missa, os textos anteriores com filtros, as fontes e regras de publicação e o compartilhamento no WhatsApp;
- **Cor do tempo litúrgico:** a página inteira veste a cor do tempo do dia, com uma estola bordada na lateral. O painel "Protótipo: ver em outro tempo" mostra os outros tempos;
- **Celular:** a estola fica mais fina, o menu vai para um ícone no topo e a área dos membros vira um ícone de cadeado com violão.

Para abrir, sirva a pasta com qualquer servidor estático (abrir o arquivo direto no navegador desliga parte do visual):

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory prototipos/pagina-inicial
```

e acesse <http://localhost:8765/>. O sistema visual (cores de cada tempo, tipografia, estola e regras de títulos) está descrito em [DESIGN.md](DESIGN.md), e o contexto do produto usado no design, em [PRODUCT.md](PRODUCT.md).

## Documentação

Toda a documentação fica na pasta [`docs/`](docs/), com o glossário do domínio na raiz do repositório. Ela também é publicada como site no [GitHub Pages](https://alvarobento12.github.io/app-pastoral-musica/#/), gerado com [Docsify](https://docsify.js.org) a partir da pasta `docs/` da branch `develop`.

| Seção | Conteúdo |
|---|---|
| **Domínio** | [Glossário do domínio (CONTEXT.md)](CONTEXT.md) |
| **Requisitos** | [Documento de Visão](docs/requisitos/documento-de-visao-pastoral.md) (v1.5) · [Documento de Requisitos](docs/requisitos/documento-de-requisitos-pastoral.md) (v1.1) · [Backlog da R1 e da R2](docs/requisitos/backlog.md) |
| **Arquitetura C4 — Níveis 1 e 2 e implantação** | [Nível 1 (Contexto)](docs/arquitetura/c4-nivel-1-contexto.md) · [Nível 2 (Containers)](docs/arquitetura/c4-nivel-2-containers.md) · [Implantação](docs/arquitetura/c4-implantacao.md) |
| **Arquitetura C4 — Backend** | [Nível 3 (Componentes)](docs/arquitetura/backend/c4-nivel-3-backend.md) · Nível 4: [Contas](docs/arquitetura/backend/c4-nivel-4-contas.md), [Escala](docs/arquitetura/backend/c4-nivel-4-escala.md), [Calendário Litúrgico](docs/arquitetura/backend/c4-nivel-4-calendario.md), [Música na Liturgia](docs/arquitetura/backend/c4-nivel-4-musica-na-liturgia.md) e [Biblioteca](docs/arquitetura/backend/c4-nivel-4-biblioteca.md) |
| **Arquitetura C4 — Frontend** | [Nível 3 (Telas, estado e serviços)](docs/arquitetura/frontend/c4-nivel-3-frontend.md) · [Nível 4 (Fluxos detalhados)](docs/arquitetura/frontend/c4-nivel-4-frontend.md) |
| **Arquitetura C4 — Banco de dados** | [Nível 3 (Entidades)](docs/arquitetura/banco-de-dados/c4-nivel-3-banco-de-dados.md) · [Nível 4 (Colunas, dicionário de dados, constraints e migração)](docs/arquitetura/banco-de-dados/c4-nivel-4-banco-de-dados.md) |
| **Decisões de arquitetura (ADRs)** | [0001 Artigos em Markdown, com revisão por link de prévia](docs/adr/0001-artigos-em-markdown-com-revisao-por-link-de-previa.md) · [0002 Workflow de branches e uso de agentes de IA](docs/adr/0002-workflow-de-branches-e-revisao-por-agente.md) · [0003 Área pública renderizada no servidor e área restrita em PWA](docs/adr/0003-area-publica-renderizada-no-servidor.md) · [0004 Hospedagem numa VM Oracle Always Free](docs/adr/0004-hospedagem-em-vm-oracle-com-docker-compose.md) · [0005 Backup com pg_dump, age e rclone](docs/adr/0005-backup-com-pg-dump-age-e-rclone.md) · [0006 E-mail pelo SMTP do Brevo](docs/adr/0006-e-mail-pelo-smtp-do-brevo.md) · [0007 Monitoramento com UptimeRobot e Healthchecks.io](docs/adr/0007-monitoramento-com-uptimerobot-e-healthchecks.md) · [0008 Versões da stack e ferramentas de teste e de qualidade](docs/adr/0008-ferramentas-de-teste-e-qualidade.md) |
| **Skills de IA** | [Skills usadas no projeto](skills/README.md) |

### Ordem de leitura sugerida

1. [Documento de Visão](docs/requisitos/documento-de-visao-pastoral.md): o problema, os usuários e o escopo de cada release;
2. [Glossário do domínio](CONTEXT.md): os termos usados em todos os outros documentos;
3. [Documento de Requisitos](docs/requisitos/documento-de-requisitos-pastoral.md): requisitos funcionais, não funcionais e inversos, regras de negócio e rastreabilidade;
4. Arquitetura C4, do [Nível 1](docs/arquitetura/c4-nivel-1-contexto.md) ao Nível 4, e as [ADRs](docs/adr/).

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Backend | Django + Django REST Framework, com o Django Admin para a escrita dos Artigos e a administração |
| Área pública | Templates do Django, com o mínimo de JavaScript ([ADR 0003](docs/adr/0003-area-publica-renderizada-no-servidor.md)) |
| Área restrita | Vue 3 (PWA), com Vite, Vue Router e Pinia |
| Geração do PDF da Escala | WeasyPrint |
| Banco de dados | PostgreSQL em desenvolvimento, no CI e em produção, via Docker |
| Infraestrutura | Docker Compose, Caddy e Gunicorn numa VM Oracle Always Free ([ADR 0004](docs/adr/0004-hospedagem-em-vm-oracle-com-docker-compose.md)) |
| E-mail | Brevo (plano gratuito), por SMTP ([ADR 0006](docs/adr/0006-e-mail-pelo-smtp-do-brevo.md)) |
| Backup | `pg_dump`, `age` e `rclone` para o Google Drive ([ADR 0005](docs/adr/0005-backup-com-pg-dump-age-e-rclone.md)) |
| Monitoramento | UptimeRobot e Healthchecks.io ([ADR 0007](docs/adr/0007-monitoramento-com-uptimerobot-e-healthchecks.md)) |
| Documentação | Markdown + Mermaid (diagramas C4) |

As versões e as ferramentas de teste e de qualidade estão fixadas na [ADR 0008](docs/adr/0008-ferramentas-de-teste-e-qualidade.md).

## Estrutura do repositório

```
.
├── .github/workflows/       # CI no GitHub Actions
├── backend/                 # Django e DRF; openapi.yaml é o contrato da API
├── frontend/                # PWA em Vue 3 e Vite
├── docs/
│   ├── requisitos/          # Documento de Visão, Documento de Requisitos e backlog
│   ├── arquitetura/         # C4: níveis 1 e 2 na raiz
│   │   ├── backend/         # nível 3 e níveis 4 (um por app Django)
│   │   ├── frontend/        # níveis 3 e 4 da PWA
│   │   └── banco-de-dados/  # níveis 3 e 4 do PostgreSQL
│   ├── adr/                 # decisões de arquitetura
│   ├── index.html           # site da documentação (Docsify, GitHub Pages)
│   └── _sidebar.md          # menu lateral do site
├── prototipos/
│   └── pagina-inicial/      # protótipo da área pública (HTML, CSS e JS estáticos)
├── skills/                  # skills do Claude Code usadas no projeto
├── CONTEXT.md               # glossário do domínio
├── DESIGN.md                # sistema visual do site
├── PRODUCT.md               # contexto do produto para o design
└── README.md
```

## Fluxo de trabalho

O processo segue o do projeto [Bandejão](https://github.com/unb-mds/2026-2-Bandejao-UnB) (GitFlow, TDD e CI/CD), adaptado a um projeto solo ([ADR 0002](docs/adr/0002-workflow-de-branches-e-revisao-por-agente.md)):

| Branch | Papel |
|---|---|
| `main` | Código em produção. Recebe merge só da `develop`, no fechamento de cada release, com tag |
| `develop` | Integração do trabalho em andamento |
| `docs` | Branch de longa duração para a documentação que não depende de código, com PRs recorrentes para a `develop` |
| `feature/…`, `fix/…`, `copilot/…` | Uma funcionalidade ou correção, criada a partir da `develop` |

A `main` e a `develop` exigem pull request e CI aprovado. Como não há outro desenvolvedor para revisar, a revisão dos PRs é feita por agentes de IA, de preferência pelo agente que não escreveu a mudança, e **o merge é sempre feito pelo desenvolvedor**.

O CI ([`backend-ci.yml`](.github/workflows/backend-ci.yml) e [`frontend-ci.yml`](.github/workflows/frontend-ci.yml)), com base no do Bandejão, roda em todo PR: ruff, ESLint e Prettier; testes do backend contra o PostgreSQL 18, com migrations do zero, e do frontend com Vitest, com cobertura de linhas de pelo menos 70% no total e, no backend, em cada app; bandit, pip-audit, Semgrep e `npm audit`, que recusam achados altos; e a conferência do contrato OpenAPI. Quem muda a API regenera o contrato com `python manage.py spectacular --file openapi.yaml` dentro de `backend/` e o versiona junto.

O repositório é público: **nenhum dado pessoal** (nomes, telefones, escalas reais) entra em commits.

## Uso de IA no projeto

O projeto usa o Claude Code e o GitHub Copilot como apoio, sempre com revisão humana:

- os dois agentes podem escrever código e documentação e revisar PRs, mas não decidem o merge ([ADR 0002](docs/adr/0002-workflow-de-branches-e-revisao-por-agente.md));
- os Artigos da Música na Liturgia são escritos pelo desenvolvedor com auxílio de IA, e não gerados 100% por ela: o texto é editado por ele e só é publicado depois da revisão humana de alguém da pastoral, ou de um padre ou diácono ([ADR 0001](docs/adr/0001-artigos-em-markdown-com-revisao-por-link-de-previa.md));
- as skills usadas na documentação e no desenvolvimento estão em [`skills/`](skills/README.md).

## Licença

- **Código e documentação deste repositório:** [MIT](LICENSE), exceto onde indicado;
- **Skills em [`skills/`](skills/README.md):** licença original de cada autor (MIT ou Apache 2.0), com o `LICENSE` de cada uma na própria pasta;
- **Artigos da Música na Liturgia:** [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br) (outras paróquias podem reutilizá-los com crédito, sem uso comercial e com a mesma licença). Os Artigos ficam no banco de dados, e não neste repositório; a licença é mostrada na página de cada Artigo. As citações dos documentos da Igreja seguem as regras de cada editora.

Detalhes no [Documento de Visão](docs/requisitos/documento-de-visao-pastoral.md) (Seção 4.5).

## Autor

**Álvaro Bento** — estudante de Engenharia de Software e músico da Pastoral da Música.
