# ADR 0001 — Artigos em Markdown, com revisão por link de prévia

- **Status:** aceita
- **Data:** 15/12/2026

## Contexto

A Música na Liturgia (R2) publica Artigos públicos, no estilo de um blog. Os Artigos não são digitados do zero à mão, mas também não são gerados 100% por IA: o desenvolvedor escreve com auxílio de um agente de IA, definindo o tema, a estrutura e as fontes, pedindo rascunhos e editando o texto. Nenhum Artigo é publicado sem revisão humana, feita por outra pessoa da pastoral, sem formação técnica (ou por um padre ou diácono).

As alternativas consideradas foram:

- **Markdown:** texto simples com marcações. É o formato que os agentes de IA já produzem.
- **Editor visual de texto no Django Admin:** caixa parecida com a do Word. Serve para quem digita à mão, mas o texto pronto vindo da IA precisaria ser convertido, o HTML gerado precisa ser sanitizado e a formatação tende a ficar inconsistente.
- **Wagtail (gerenciador de conteúdo para Django):** editor por blocos, com rascunho e fluxo de aprovação prontos. Resolve a escrita por vários autores, mas acrescenta uma ferramenta grande para aprender e manter, e o projeto tem um autor só, poucos Artigos e prazo curto (12/02/2027).

## Decisão

- O corpo dos Artigos é guardado em **Markdown** e editado pelo Django Admin.
- O Artigo passa por três estados: **Rascunho**, **Em revisão** e **Publicado**. Só um Artigo Publicado aparece na área pública.
- Na passagem para Em revisão, o sistema gera um **link de prévia**, que mostra o Artigo exatamente como ele será publicado. O revisor abre o link sem precisar de conta. As correções chegam ao autor pelo canal que for mais prático (WhatsApp ou pessoalmente), e o autor as aplica.
- O revisor confere o texto e **também cada Citação contra a fonte oficial**, usando o link que acompanha cada Documento.

## Consequências

- O texto escrito com auxílio da IA entra no sistema sem conversão, e as correções são fáceis de pedir à IA e de comparar.
- O revisor nunca vê marcações de Markdown nem precisa de treinamento.
- Não há dependência de editor visual nem de gerenciador de conteúdo; o Django Admin é suficiente.
- O link de prévia precisa ser difícil de adivinhar e deixar de funcionar quando o Artigo é publicado ou volta para Rascunho, para que um texto não revisado não circule como se fosse oficial.
- O Markdown precisa ser convertido em HTML com sanitização, para que nenhum HTML arbitrário chegue à página pública.
- As Citações sugeridas pela IA podem ter números de parágrafo errados ou atribuir a um Documento algo que ele não diz. A conferência de cada Citação passa a fazer parte da revisão (risco registrado no Documento de Visão, 11.4).
- Se no futuro houver vários autores escrevendo à mão, um editor visual ou o Wagtail podem ser reconsiderados. O conteúdo em Markdown pode ser migrado.
