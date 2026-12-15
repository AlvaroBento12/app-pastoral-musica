# ADR 0002 — Workflow de branches e uso de agentes de IA (Claude Code e GitHub Copilot)

- **Status:** aceita
- **Data:** 15/12/2026

## Contexto

O projeto é desenvolvido por uma pessoa só: back-end, front-end, banco, infraestrutura e documentação. Não há outro desenvolvedor para revisar as mudanças, e o processo segue o do projeto Bandejão (GitFlow, TDD, CI/CD), em que a revisão de PR era feita por colegas.

O repositório é público e o app vai para produção numa VM, com deploy a partir da `main`. Uma mudança com erro que chegue à `main` derruba o app usado pela pastoral, e um dado pessoal que entre num commit fica exposto.

O trabalho conta com dois agentes de IA:

- **Claude Code:** roda na máquina do desenvolvedor (terminal e app desktop). Escreve código e documentação, revisa o diff local e revisa PRs, inclusive publicando os achados como comentários no GitHub.
- **GitHub Copilot:** roda no editor (autocompletar, chat e *agent mode*) e no próprio GitHub, onde o **coding agent** recebe uma tarefa ou issue, cria uma branch e abre o PR sozinho, e onde o Copilot pode ser pedido como **revisor** de um PR.

Usar os dois serve para distribuir o consumo de créditos entre os serviços e, ao mesmo tempo, permite que um agente revise o que o outro escreveu.

Há três limitações práticas:

- O GitHub **não permite aprovar o próprio PR**. Uma regra que exija aprovação trava os merges de quem trabalha sozinho.
- Os agentes **não acompanham o repositório por conta própria**. Eles agem quando são chamados.
- Os PRs abertos pelo **coding agent do Copilot** não são de autoria do desenvolvedor. O GitHub trata esses PRs de forma diferente: há uma opção de ruleset que exige uma aprovação extra para eles, e os workflows do GitHub Actions nesses PRs só rodam depois que uma pessoa autoriza.

As alternativas consideradas foram:

- **Sem revisão:** commits direto na `develop` e na `main`. É o mais rápido, mas nada confere o código antes de ele chegar à produção.
- **Um agente só (Claude Code):** fluxo mais simples, mas concentra o consumo de créditos num único serviço e o agente revisa o próprio trabalho.
- **Dois agentes (Claude Code e Copilot), com revisão sob demanda e cruzada:** ambos podem escrever, revisar e abrir PRs; um revisa o que o outro escreveu.
- **Revisão automática a cada PR** (app/Action do Claude no GitHub, ou pedido automático de revisão ao Copilot): todo PR é revisado sem precisar pedir, mas consome créditos a cada PR, inclusive nos pequenos.

## Decisão

### Branches

| Branch | Duração | Papel |
|---|---|---|
| `main` | permanente | Código em produção. Recebe merge só da `develop`, no fechamento de cada release, marcado com uma tag (ex.: `v1.0.0`) |
| `develop` | até o fim do projeto | Integração do trabalho em andamento. Recebe os PRs das demais branches |
| `docs` | até o fim do projeto | Toda a documentação que não depende de código (Documento de Requisitos, ADRs gerais, diagramas). Não é apagada após o merge |
| `feature/<nome>`, `fix/<nome>` | curta | Uma funcionalidade ou correção. Nasce da `develop` e é apagada após o merge |
| `copilot/<nome>` | curta | Branch criada pelo coding agent do Copilot. Segue as mesmas regras de `feature/` e `fix/` |

- Antes de começar um documento novo, a `docs` é sincronizada com a `develop` (`git merge develop`).
- A documentação que acompanha uma mudança de código (um termo novo no `CONTEXT.md`, um ADR causado pela feature) vai **na própria branch da feature**, não na `docs`.
- Cada documento concluído vira um PR `docs` → `develop`.

### Papéis dos agentes

Os dois agentes podem **escrever código e documentação, revisar código, abrir PRs e revisar PRs**. Nenhum deles tem papel exclusivo. As regras são:

- **O agente não decide o merge.** O merge é sempre feito pelo desenvolvedor, depois de ler a revisão.
- **Revisão cruzada:** sempre que possível, o PR escrito por um agente é revisado pelo outro (código do Copilot revisado pelo Claude Code, e vice-versa). Isso reduz o risco de um agente aprovar os próprios erros.
- **Mesmas regras para todos:** um PR aberto por agente passa pelo mesmo fluxo, pela mesma proteção e pelo mesmo CI de um PR aberto pelo desenvolvedor.
- **Mesmo contexto para os dois:** os dois agentes seguem o `CONTEXT.md` (glossário) e os ADRs. Arquivos de instrução de cada agente (`CLAUDE.md` para o Claude Code e `.github/copilot-instructions.md` para o Copilot) apontam para esses documentos e repetem as regras essenciais, como os nomes de branch, o TDD e a proibição de dados pessoais no repositório.

### Fluxo do dia a dia

1. Definir a tarefa e quem vai escrevê-la: o desenvolvedor com o Claude Code ou com o Copilot no editor, ou o coding agent do Copilot a partir de uma issue.
2. Criar a branch a partir da `develop`. O coding agent do Copilot cria a sua própria branch `copilot/...`.
3. Implementar com TDD.
4. **Revisão local**, antes do push (para o trabalho feito na máquina do desenvolvedor):
   - `/code-review` do Claude Code para bugs, sempre;
   - `/simplify` para clareza e duplicação, quando a mudança for grande;
   - `/security-review` em mudanças que envolvam login, permissões ou dados pessoais.
5. Fazer o push e abrir o PR para a `develop` (pelo desenvolvedor ou por um dos agentes).
6. Esperar o CI (testes, lint e build). Em PR do coding agent do Copilot, autorizar a execução dos workflows depois de conferir que o PR não altera os arquivos de CI de forma inesperada.
7. **Revisão no PR**, em PRs maiores, sensíveis ou abertos por agente, de preferência pelo agente que não escreveu o código:
   - Claude Code: `/code-review <número-do-PR> --comment`, que publica os achados como comentários nas linhas do código; `/review-pr`, para uma revisão mais completa com agentes especializados; e `/code-review ultra`, reservado para PRs grandes, como o fechamento de uma release;
   - Copilot: pedido como revisor do PR no GitHub.
8. Ler os comentários, ajustar o que fizer sentido (pessoalmente ou pedindo a um dos agentes) e **fazer o merge pessoalmente**.

### Proteção das branches

- A `main` e a `develop` exigem **pull request** e, quando o CI existir, **CI aprovado**.
- **Não se exige aprovação** de PR, porque o GitHub não deixa o autor aprovar o próprio PR.
- A opção **"Require an additional approval for unattributed Copilot pull requests"** fica **desmarcada**. Com ela marcada, os PRs do coding agent do Copilot exigiriam uma aprovação de outra pessoa, que não existe num projeto solo, e ficariam travados.
- O papel da aprovação passa a ser cumprido pelo CI aprovado somado à revisão de um agente. A decisão final de merge é sempre do desenvolvedor.

### Revisão automática

A revisão automática a cada PR **não é adotada por enquanto**. A revisão sob demanda cobre o volume de um projeto solo e evita gastar créditos em PRs pequenos.

## Consequências

- Toda mudança passa por pelo menos uma revisão de agente e pelo CI antes do merge, mesmo sem outro desenvolvedor.
- O consumo de créditos fica dividido entre dois serviços, e o projeto não depende de um único fornecedor de IA.
- A revisão cruzada dá uma segunda opinião de um modelo diferente, mas os dois agentes podem errar do mesmo jeito. A revisão deles não substitui os testes nem o julgamento do desenvolvedor, que decide o que acatar.
- A revisão depende de disciplina: os agentes não lembram de revisar sozinhos. Esquecer a revisão significa que o código chega ao merge sem revisão.
- Com a aprovação extra para PRs do Copilot desligada, nada além do fluxo impede o merge de um PR do coding agent. A leitura do PR, a revisão pelo Claude Code e a autorização manual dos workflows passam a ser a barreira.
- Os arquivos de instrução dos dois agentes precisam ser mantidos em dia. Se divergirem, cada agente segue regras diferentes.
- Os PRs revisados com comentários guardam no GitHub o histórico das revisões, como no Bandejão.
- A `docs` vive muito tempo e pode ficar para trás em relação à `develop`. A sincronização antes de cada documento evita conflitos.
- Se esquecer a revisão virar um problema recorrente, a revisão automática pode ser reconsiderada.
- Quando o projeto estiver concluído, o workflow pode ser simplificado para só a `main` com branches curtas (`fix/...`), mantendo a exigência de PR e de CI. A `develop` e a `docs` são apagadas após o último merge e uma tag marca o ponto de corte. Essa transição será registrada num novo ADR.
