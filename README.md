# App da Pastoral da Música

> Nome provisório.

PWA da Pastoral da Música da Paróquia São Sebastião (Gama, Brasília-DF). Abre no navegador e pode ser instalado no celular.

## Módulos

| Release | Módulo | Descrição |
|---|---|---|
| R1 | Contas e Escala mensal | Cadastro com aprovação e montagem da Escala do mês, com geração do PDF |
| R2 | Música na Liturgia | Área pública com textos sobre a música na missa, apoiados em documentos da Igreja |
| R3 | Biblioteca de músicas | Acervo de cifras para os membros, com transposição de tom e busca |
| R4 | Visão do músico | Sugestões para a missa, consulta da própria escala e aviso de falta |

## Situação

Em fase de documentação. O desenvolvimento ainda não começou.

## Stack planejada

- **Back-end:** Django + Django REST Framework
- **Front-end:** Vue 3 (PWA)
- **Banco de dados:** PostgreSQL
- **Infraestrutura:** Docker Compose, Caddy e Gunicorn numa VM gratuita

## Documentação

- [Glossário do domínio (CONTEXT.md)](CONTEXT.md)
- [Documento de Visão](docs/requisitos/documento-de-visao-pastoral.md)
- [Documento de Requisitos](docs/requisitos/documento-de-requisitos-pastoral.md)
- [Arquitetura C4 — Nível 1 (Contexto)](docs/arquitetura/c4-nivel-1-contexto.md)
- [Arquitetura C4 — Nível 2 (Containers)](docs/arquitetura/c4-nivel-2-containers.md)
- [Decisões de arquitetura (ADRs)](docs/adr/)

## Autor

Álvaro Bento
