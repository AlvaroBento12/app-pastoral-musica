# ADR 0002 — Workflow de branches e revisão por agente de IA

- **Status:** aceita
- **Data:** 15/12/2026

## Contexto

O projeto é desenvolvido por uma pessoa só: back-end, front-end, banco, infraestrutura e documentação. Não há outro desenvolvedor para revisar as mudanças, e o processo segue o do projeto Bandejão (GitFlow, TDD, CI/CD), em que a revisão de PR era feita por colegas.

O repositório é público e o app vai para produção numa VM, com deploy a partir da `main`. Uma mudança com erro que chegue à `main` derruba o app usado pela pastoral, e um dado pessoal que entre num commit fica exposto.

Há duas limitações práticas:

- O GitHub **não permite aprovar o próprio PR**. Uma regra que exija aprovação trava os merges de quem trabalha sozinho.
- O agente de IA (Claude Code) **não acompanha o repositório por conta própria**. Ele revisa quando é chamado, seja na máquina local, seja num PR.

As alternativas consideradas para a revisão foram:

- **Sem revisão:** commits direto na `develop` e na `main`. É o mais rápido, mas nada confere o código antes de ele chegar à produção.
- **Revisão sob demanda pelo agente, local e no PR:** o desenvolvedor chama o agente antes do push e, quando necessário, no PR, com os achados publicados como comentários no GitHub.
- **Revisão automática a cada PR** (app/Action do Claude no GitHub): todo PR é revisado sem precisar pedir, mas exige guardar uma credencial nos *secrets* do repositório e consome uso a cada PR, inclusive nos pequenos.

## Decisão

### Branches

| Branch | Duração | Papel |
|---|---|---|
| `main` | permanente | Código em produção. Recebe merge só da `develop`, no fechamento de cada release, marcado com uma tag (ex.: `v1.0.0`) |
| `develop` | até o fim do projeto | Integração do trabalho em andamento. Recebe os PRs das demais branches |
| `docs` | até o fim do projeto | Toda a documentação que não depende de código (Documento de Requisitos, ADRs gerais, diagramas). Não é apagada após o merge |
| `feature/<nome>`, `fix/<nome>` | curta | Uma funcionalidade ou correção. Nasce da `develop` e é apagada após o merge |

- Antes de começar um documento novo, a `docs` é sincronizada com a `develop` (`git merge develop`).
- A documentação que acompanha uma mudança de código (um termo novo no `CONTEXT.md`, um ADR causado pela feature) vai **na própria branch da feature**, não na `docs`.
- Cada documento concluído vira um PR `docs` → `develop`.

### Fluxo do dia a dia

1. Criar a branch a partir da `develop`.
2. Implementar com TDD.
3. **Revisão local** pelo agente, antes do push:
   - `/code-review` para bugs, sempre;
   - `/simplify` para clareza e duplicação, quando a mudança for grande;
   - `/security-review` em mudanças que envolvam login, permissões ou dados pessoais.
4. Fazer o push e abrir o PR para a `develop`.
5. Esperar o CI (testes, lint e build).
6. **Revisão no PR** pelo agente, em PRs maiores ou sensíveis:
   - `/code-review <número-do-PR> --comment`, que publica os achados como comentários nas linhas do código, deixando a revisão registrada no PR;
   - `/review-pr`, para uma revisão mais completa com agentes especializados (testes, tratamento de erros, comentários, tipos);
   - `/code-review ultra`, reservado para PRs grandes, como o fechamento de uma release.
7. Ler os comentários, ajustar o que fizer sentido e **fazer o merge pessoalmente**.

### Proteção das branches

- A `main` e a `develop` exigem **pull request** e, quando o CI existir, **CI aprovado**.
- **Não se exige aprovação** de PR, porque o GitHub não deixa o autor aprovar o próprio PR.
- O papel da aprovação passa a ser cumprido pelo CI aprovado somado à revisão do agente. A decisão final de merge é sempre do desenvolvedor.

### Revisão automática

A revisão automática a cada PR **não é adotada por enquanto**. A revisão sob demanda cobre o volume de um projeto solo sem credencial extra no repositório nem consumo a cada PR.

## Consequências

- Toda mudança passa por pelo menos uma revisão do agente antes do push e pelo CI antes do merge, mesmo sem outro desenvolvedor.
- A revisão local depende de disciplina: o agente não lembra de revisar sozinho. Esquecer o passo 3 significa que o código chega ao PR sem revisão.
- Os PRs revisados com `--comment` guardam no GitHub o histórico das revisões, como no Bandejão.
- O agente pode apontar falsos positivos ou deixar passar problemas. A revisão dele não substitui os testes nem o julgamento do desenvolvedor, que decide o que acatar.
- A `docs` vive muito tempo e pode ficar para trás em relação à `develop`. A sincronização antes de cada documento evita conflitos.
- Se esquecer a revisão virar um problema recorrente, a revisão automática pode ser reconsiderada.
- Quando o projeto estiver concluído, o workflow pode ser simplificado para só a `main` com branches curtas (`fix/...`), mantendo a exigência de PR e de CI. A `develop` e a `docs` são apagadas após o último merge e uma tag marca o ponto de corte. Essa transição será registrada num novo ADR.
