# Skills usadas no projeto

Registro das skills do Claude Code usadas no desenvolvimento e na documentação da Pastoral da Música.

| Skill | Para que serve | Uso no projeto | Origem e licença |
|---|---|---|---|
| grill-with-docs | Questiona o plano e registra as decisões em documentos | CONTEXT.md e ADRs | [mattpocock/skills](https://github.com/mattpocock/skills), MIT ([`LICENSE`](https://github.com/AlvaroBento12/app-pastoral-musica/blob/develop/skills/grill-with-docs/LICENSE)) |
| ├─ grilling | Faz perguntas duras sobre o plano (usada pela grill-with-docs) | — | [mattpocock/skills](https://github.com/mattpocock/skills), MIT ([`LICENSE`](https://github.com/AlvaroBento12/app-pastoral-musica/blob/develop/skills/grilling/LICENSE)) |
| └─ domain-modeling | Mantém os termos do domínio, o CONTEXT.md e as ADRs (usada pela grill-with-docs) | — | [mattpocock/skills](https://github.com/mattpocock/skills), MIT ([`LICENSE`](https://github.com/AlvaroBento12/app-pastoral-musica/blob/develop/skills/domain-modeling/LICENSE)) |
| c4-architecture | Gera diagramas C4 em Mermaid | docs/ (níveis 1 a 4) | [softaworks/agent-toolkit](https://github.com/softaworks/agent-toolkit), MIT ([`LICENSE`](https://github.com/AlvaroBento12/app-pastoral-musica/blob/develop/skills/c4-architecture/LICENSE)) |
| taste-skill | Orienta o design de interfaces web e evita telas com cara de genéricas | Telas do frontend | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill), MIT ([`LICENSE`](https://github.com/AlvaroBento12/app-pastoral-musica/blob/develop/skills/taste-skill/LICENSE)) |
| impeccable | Cria, revisa e refina interfaces (críticas, polimento, telas responsivas), com checks automáticos de design | Telas do frontend | [pbakaus/impeccable](https://github.com/pbakaus/impeccable), Apache 2.0 ([`LICENSE`](https://github.com/AlvaroBento12/app-pastoral-musica/blob/develop/skills/impeccable/LICENSE)) |
| caveman | Respostas curtas, commits e revisões compactas, e agentes que economizam tokens | Desenvolvimento em geral | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman), Apache 2.0 ([`LICENSE`](https://github.com/AlvaroBento12/app-pastoral-musica/blob/develop/skills/caveman/LICENSE), [`NOTICE`](https://github.com/AlvaroBento12/app-pastoral-musica/blob/develop/skills/caveman/NOTICE)) |

As skills são de terceiros e ficam sob a licença original de cada uma, e não sob a licença do projeto. Cada pasta mantém o aviso de copyright do autor.

De três skills foi guardado só o texto, sem scripts, imagens e outros arquivos grandes, que ficam no repositório original:

- **taste-skill:** SKILL.md, references/ e subskills/. As pastas assets/, scripts/, tools/ e library/ (cerca de 120 MB) estão no [repositório original](https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill);
- **impeccable:** SKILL.md e reference/. A pasta scripts/ (CLI e checks de design) é instalada com `npx impeccable install`;
- **caveman:** os textos das skills (skills/). É um plugin do Claude Code, e o runtime, os scripts e os agentes estão no [repositório original](https://github.com/JuliusBrussee/caveman).
