# ADR 0008 — Versões da stack e ferramentas de teste e de qualidade

- **Status:** aceita
- **Data:** 29/12/2026

## Contexto

O README diz que as versões e as ferramentas de teste e de CI "serão fixadas quando o desenvolvimento começar". O desenvolvimento começa em 30/12/2026, e o backlog da R1 e da R2 depende dessa escolha (pendência D4).

O código é escrito com TDD. O CI recusa a mudança que não cumprir as metas do RNF07:
- cobertura de linhas de pelo menos 70% no backend e no frontend;
- teste de ponta a ponta do fluxo "Nova escala → Publicar e baixar PDF";
- testes de propriedade do calendário litúrgico;
- nenhum achado crítico ou alto no bandit, no pip-audit, no Semgrep e na auditoria de dependências do frontend (RNF05).

O projeto também tem um contrato OpenAPI conferido no CI (Visão 9.2). As imagens são geradas só para x86 (`amd64`), conforme a ADR 0009, que substituiu a ADR 0004.

O critério de escolha é usar ferramentas comuns no ecossistema do Django e do Vue, com boa documentação, para que o agente de IA e o desenvolvedor as conheçam bem, e que rodem tanto no Docker local quanto no GitHub Actions.

## Decisão

**Versões**, fixadas nas imagens Docker e nos arquivos de dependências:

| Peça | Versão |
|---|---|
| Python | 3.13 |
| Django | 5.2 LTS, com Django REST Framework |
| PostgreSQL | 18, a mesma em desenvolvimento, no CI e em produção |
| Node.js | 24 LTS, só no build e nos testes do frontend |
| Vue | 3, com Vite, Vue Router, Pinia e `vite-plugin-pwa` |

**Ferramentas de teste e de qualidade:**

| Uso | Backend | Frontend |
|---|---|---|
| Testes unitários e de integração | pytest + pytest-django, contra o PostgreSQL | Vitest + `@vue/test-utils` |
| Testes de propriedade | Hypothesis (calendário litúrgico e cópia por posição) | — |
| Servidor simulado da API | — | MSW (Mock Service Worker) |
| Cobertura | pytest-cov (≥ 70%) | cobertura do Vitest (≥ 70%) |
| Ponta a ponta | Playwright, contra a aplicação e o PostgreSQL do CI | (o mesmo) |
| Lint e formatação | ruff | ESLint + Prettier |
| Segurança | bandit, pip-audit, Semgrep | `npm audit` |
| Contrato OpenAPI | drf-spectacular gera o esquema, versionado e conferido no CI | o mesmo esquema serve ao servidor simulado |

As atualizações de dependência chegam por PR do Dependabot, que passa pelo mesmo CI.

## Consequências

- O README deixa de dizer que a stack é planejada e passa a apontar para esta ADR.
- **Django 5.2 LTS** tem suporte até abril de 2028. Isso evita uma troca de versão grande no meio das releases. A passagem para a próxima LTS é um item do backlog futuro.
- **Os testes do backend rodam contra o PostgreSQL**, e não contra o SQLite, porque as constraints, a busca textual e a concorrência são do PostgreSQL (Nível 4 do banco).
- O Playwright precisa de um navegador no CI. Por isso o teste de ponta a ponta roda num job à parte, que é obrigatório na `develop`.
- Mutação e sabotagem continuam fora da R1 e da R2 (RNF07). Quando entrarem, a ferramenta de mutação é escolhida numa ADR própria.
- Trocar uma destas ferramentas exige uma nova ADR que substitua esta.
