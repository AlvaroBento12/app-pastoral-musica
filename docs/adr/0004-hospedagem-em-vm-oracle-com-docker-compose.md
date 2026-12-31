# ADR 0004 — Hospedagem numa VM Oracle Always Free com Docker Compose

- **Status:** substituída pela [ADR 0009](0009-hospedagem-em-vm-b2ats-v2-do-azure-for-students.md) em 31/12/2026
- **Data:** 29/12/2026

## Contexto

O app precisa de hospedagem com **custo zero** (Visão 4.4). A única despesa aceita é o domínio `.com.br`. Ele roda a Aplicação Django (área pública, API e Django Admin), o PostgreSQL, o backup diário e os arquivos estáticos da PWA, e guarda as imagens de capa dos Artigos (R2). O desenvolvedor quer aprender a operar o banco, e não usar um serviço que esconda isso.

As alternativas consideradas foram:

- **Plataformas de deploy (Vercel, Render, Koyeb, PythonAnywhere):** não rodam Docker Compose com PostgreSQL de graça. Os planos gratuitos dormem, apagam o banco depois de um prazo ou não deixam rodar processos agendados.
- **Banco gerenciado gratuito (Neon, Supabase) com a aplicação numa plataforma:** tira o banco da mão do desenvolvedor e junta dois planos gratuitos, cada um com os seus limites e as suas mudanças de regra.
- **VM gratuita da Oracle Cloud (Always Free):** uma máquina inteira, sem prazo de validade, onde tudo roda com Docker Compose. A forma Ampere A1 (Arm) gratuita tem hoje até 2 OCPU e 12 GB de RAM, de sobra para o app. A criação da VM costuma falhar com "out of capacity".
- **VM e2-micro gratuita do Google Cloud:** também é uma máquina inteira, mas tem só 1 GB de RAM, fica só em regiões dos EUA e exige cartão de crédito.

## Decisão

- **Servidor:** uma VM **Ampere A1.Flex (Arm64)** da Oracle Cloud, no plano **Always Free**, com Ubuntu LTS. A **região de origem é São Paulo** (`sa-saopaulo-1`), pela menor latência para os usuários. A região de origem não muda depois da criação da conta, e os recursos Always Free só existem nela.
- **Serviços, num `docker-compose.yml`:**
  - **Caddy:** termina o HTTPS com certificado automático do Let's Encrypt, serve os arquivos estáticos da PWA e do Django e as imagens de capa, e encaminha o resto ao Gunicorn;
  - **Aplicação Django:** com Gunicorn;
  - **PostgreSQL:** sem porta publicada, alcançável só pela rede interna do Compose (RNF05);
  - **Rotina de Backup:** roda só quando é chamada (ADR 0005).
- **Volumes nomeados:** o banco (`pgdata`), a mídia (`media`, com as imagens de capa) e os certificados do Caddy (`caddy_data`). Só a área de mídia das versões publicadas é servida ao público. O Django decide o que é público, e o Caddy só entrega arquivos (Nível 4 de Música na Liturgia).
- **Rede:** a internet só alcança as portas **443** (HTTPS) e **80**. A porta 80 só redireciona para o HTTPS. A porta **22** (SSH) aceita só chave, sem senha. As regras ficam na lista de segurança da Oracle e no firewall da VM.
- **Imagens:** o CI gera as imagens para `linux/arm64` e `linux/amd64` e as publica no GitHub Container Registry, gratuito para repositório público. A CD entra na VM por SSH, baixa as imagens e reinicia o Compose (Visão 9.2).
- **Tarefas diárias:** o cron da VM roda o backup (ADR 0005) e os comandos diários do Django (`ExpirarPendentesCommand`, `LimparMarcasCommand` e `clearsessions`), com `docker compose run` ou `exec`.
- **Plano B:** uma VM **e2-micro** do Google Cloud, com o mesmo `docker-compose.yml` e as imagens `amd64`, com **swap de 2 GB** e um limite de memória para cada serviço. O plano B entra se a Oracle não liberar a VM até a semana do deploy da R1, ou se a VM for perdida.

## Consequências

- O custo continua zero. A conta da Oracle fica no plano Always Free, sem passar para o pagamento por uso, para que nunca haja cobrança.
- **A VM deve ser pedida já**, bem antes da R1, por causa do "out of capacity". Enquanto ela não sai, o desenvolvimento segue no Docker local, que é o mesmo Compose.
- **A Oracle pode recuperar uma VM Always Free ociosa.** O app vai usar pouca CPU, então esse risco existe. A recuperação depende de o backup diário estar fora da VM (ADR 0005), de o restore ser testado todo mês (RF40) e de o deploy ser reproduzível do zero pelo README técnico. Assim, subir o app de novo, na Oracle ou no plano B, é questão de horas.
- **O domínio precisa estar comprado antes da R1 entrar em produção**, e não só antes da divulgação da área pública. Sem domínio, o Caddy não emite o certificado do HTTPS (RNF05), e o remetente do e-mail não pode ser autenticado (ADR 0006).
- Duas arquiteturas de imagem (Arm e x86) custam um pouco mais de tempo no CI. Em troca, o plano B não exige mudança no código nem no Compose.
- O banco não tem porta exposta. O Admin chega a ele só de dentro da VM, por SSH, inclusive no teste mensal de restore (RF40).
- O [diagrama C4 de implantação](../arquitetura/c4-implantacao.md) mostra esta VM, os serviços do Compose, os volumes, as portas e o cron.
