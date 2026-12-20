# ADR 0003 — Área pública renderizada no servidor e área restrita em PWA

- **Status:** aceita
- **Data:** 16/12/2026

## Contexto

O app tem duas áreas com públicos e necessidades diferentes:

- **Área pública (Música na Liturgia, R2):** Artigos lidos por qualquer pessoa, quase sempre a partir de um link compartilhado no WhatsApp, num celular, muitas vezes simples e com conexão fraca, por pessoas de todas as idades. O link precisa mostrar no WhatsApp o título, o resumo e a imagem do Artigo (prévia de links). O conteúdo deve ser encontrado por buscadores.
- **Área restrita (Escala, Biblioteca e Visão do músico):** usada por Membros logados, com telas interativas (montagem da Escala, transposição e simplificação de Cifras) e leitura offline do acervo (PWA).

O WhatsApp e os buscadores leem o HTML que o servidor entrega e não executam JavaScript. Uma página montada no navegador por uma SPA em Vue chega a eles vazia, sem título, sem resumo e sem imagem.

As alternativas consideradas foram:

- **Tudo numa SPA em Vue:** uma base de código só para o frontend, mas sem a prévia de links e com indexação ruim, além de mais JavaScript para baixar no celular de quem só quer ler um texto.
- **SPA em Vue com pré-renderização ou SSR (por exemplo, Nuxt):** resolve a prévia e a indexação, mas acrescenta um servidor Node.js ou um passo de build que gera as páginas a cada publicação. Isso é mais uma peça para operar numa VM gratuita com pouca memória e para aprender num prazo curto.
- **Área pública em templates do Django e área restrita em Vue:** o Django entrega o HTML pronto dos Artigos, com as marcações Open Graph, e a PWA em Vue cuida só da área restrita.

## Decisão

- A **área pública** (página inicial, lista e filtros de Artigos, página do Artigo, página de Documentos, Link de prévia, aviso de privacidade e banner de cookies) é renderizada no servidor com **templates do Django**, com o mínimo de JavaScript.
- A **área restrita** é a **PWA em Vue 3**, que consome a API do Django REST Framework.
- As duas áreas compartilham a mesma identidade visual (cores, tipografia e componentes visuais definidos num guia de estilo comum).
- Os links da Biblioteca para os Artigos (RF33) saem da PWA para a área pública.

## Consequências

- A prévia de links funciona sem truques: as marcações Open Graph vêm no HTML de cada Artigo (RF25).
- A área pública carrega rápido em celulares fracos e funciona mesmo com o JavaScript desativado (RNF06), o que ajuda a acessibilidade.
- Não há servidor Node.js em produção: o Caddy serve os arquivos estáticos da PWA, e o Gunicorn serve o Django (área pública, API e Django Admin).
- Há duas tecnologias de interface para manter (templates do Django e Vue). O guia de estilo comum precisa ser seguido nas duas para que o visual não divirja (RF39).
- O service worker da PWA não deve guardar em cache as páginas da área pública nem interferir nelas; o escopo da PWA fica restrito aos caminhos da área restrita.
- No modelo C4, a área pública e a API ficam no mesmo contêiner (a aplicação Django), e a PWA é um contêiner separado, executado no navegador.
- Se no futuro a área pública precisar de muita interatividade, componentes Vue isolados podem ser embutidos nos templates, sem trocar esta decisão.
