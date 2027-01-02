# Tom Litúrgico

> PWA que reúne a escala mensal dos músicos, textos públicos sobre a música na liturgia e uma biblioteca de cifras da Pastoral da Música da Paróquia São Sebastião (Gama, Brasília-DF).

**Tom Litúrgico** é o nome do projeto, com o domínio `tomliturgico.com.br`. Projeto pessoal, sem fins lucrativos, desenvolvido por uma pessoa só (back-end, front-end, banco de dados, infraestrutura e documentação).

📌 **Situação:** em fase de documentação. O desenvolvimento ainda não começou.

## Sobre o projeto

A Pastoral da Música escala músicos para cerca de 70 missas por mês. Hoje a escala é montada à mão, num modelo em Word ou Excel, e enviada em PDF no grupo de WhatsApp. Não existe um acervo comum de cifras, e a comunidade tem pouco acesso a explicações simples sobre o papel da música na missa. O app reúne tudo num só lugar:

- **Escala mensal:** montada a partir do mês anterior, com as datas e os nomes litúrgicos calculados e o PDF gerado no layout atual;
- **Música na Liturgia:** Artigos públicos sobre a música na missa, apoiados em documentos da Igreja e revisados antes da publicação;
- **Biblioteca de músicas:** acervo de cifras alimentado pelos próprios Membros, com transposição de tom, busca e leitura offline;
- **Visão do músico:** sugestões de músicas para cada missa, consulta da própria escala e aviso de falta.

## Releases

| Release | Prioridade | Data |
|---|---|---|
| **R1 — Contas e Escala mensal** | Compromisso | 12/02/2027 |
| **R2 — Música na Liturgia** | Compromisso | 12/02/2027 |
| **R3 — Biblioteca de músicas** | Desejável | 12/02/2027 |
| **R4 — Visão do músico** | Desejável | 12/02/2027 |

## Onde encontrar cada coisa

| Seção | O que tem |
|---|---|
| **Domínio** | [Glossário do domínio](/CONTEXT.md), com os termos usados em todos os documentos |
| **Requisitos** | [Documento de Visão](/requisitos/documento-de-visao-pastoral.md), [Documento de Requisitos](/requisitos/documento-de-requisitos-pastoral.md) e [Backlog da R1 e da R2](/requisitos/backlog.md) |
| **Arquitetura** | Modelo C4, do [Nível 1](/arquitetura/c4-nivel-1-contexto.md) ao Nível 4, por frente: backend, frontend e banco de dados |
| **Decisões de arquitetura** | [ADRs](/adr/README.md) |
| **Uso de IA** | [Skills usadas no projeto](/skills/README.md) |

### Ordem de leitura sugerida

1. [Documento de Visão](/requisitos/documento-de-visao-pastoral.md): o problema, os usuários e o escopo de cada release;
2. [Glossário do domínio](/CONTEXT.md): os termos usados em todos os outros documentos;
3. [Documento de Requisitos](/requisitos/documento-de-requisitos-pastoral.md): requisitos funcionais, não funcionais e inversos, regras de negócio e rastreabilidade;
4. Arquitetura C4, do [Nível 1](/arquitetura/c4-nivel-1-contexto.md) ao Nível 4, e as [ADRs](/adr/README.md).

Repositório: [AlvaroBento12/app-pastoral-musica](https://github.com/AlvaroBento12/app-pastoral-musica)
