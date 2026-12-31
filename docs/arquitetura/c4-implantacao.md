# Arquitetura C4 — Diagrama de Implantação — App da Pastoral da Música

> Este documento traz o diagrama de implantação (Deployment) do modelo C4 do
> App da Pastoral da Música. Ele mostra onde rodam, **em produção**, os
> containers do [Nível 2](c4-nivel-2-containers.md): a VM, os serviços do
> Docker Compose, os volumes, as portas abertas, o agendador e os serviços
> externos. Os ambientes de desenvolvimento e de CI usam o mesmo
> `docker-compose.yml` e não têm diagrama próprio.
>
> Decisões de arquitetura referenciadas aqui:
> [`docs/adr/0003-area-publica-renderizada-no-servidor.md`](../adr/0003-area-publica-renderizada-no-servidor.md),
> [`docs/adr/0009-hospedagem-em-vm-b2ats-v2-do-azure-for-students.md`](../adr/0009-hospedagem-em-vm-b2ats-v2-do-azure-for-students.md),
> [`docs/adr/0005-backup-com-pg-dump-age-e-rclone.md`](../adr/0005-backup-com-pg-dump-age-e-rclone.md),
> [`docs/adr/0006-e-mail-pelo-smtp-do-brevo.md`](../adr/0006-e-mail-pelo-smtp-do-brevo.md),
> [`docs/adr/0007-monitoramento-com-uptimerobot-e-healthchecks.md`](../adr/0007-monitoramento-com-uptimerobot-e-healthchecks.md).
>
> Os pontos que este diagrama propõe e que nenhuma ADR fixou estão marcados
> como *(proposta deste diagrama)*. O formato exato fica para a implementação.
>
> Como nos outros níveis, o diagrama usa `flowchart` em vez do tipo
> `C4Deployment` nativo do Mermaid, para dar uma forma diferente a cada tipo
> de elemento. Os nós de implantação (a nuvem, a VM e o Docker Compose) são
> as caixas que contêm os outros elementos. Cada elemento traz o nome, o
> tipo com a tecnologia e uma descrição curta; cada seta traz uma ação e o
> protocolo, entre colchetes. O diagrama tem 16 elementos, abaixo do limite
> de 20 recomendado pela skill `c4-architecture`.

### Legenda de formas

| Forma | Tipo de elemento | Exemplo |
|---|---|---|
| ⬭ Oval (estádio) | Pessoa | Admin |
| ▭ Caixa com título | Nó de implantação | Microsoft Azure, VM, Docker Compose, celular |
| ▤ Retângulo de barras duplas | Container do sistema | Caddy, Aplicação Django, Rotina de Backup, PWA |
| ⛁ Cilindro | Banco de dados | PostgreSQL |
| ▱ Paralelogramo | Volume Docker nomeado | `pgdata`, `media`, `caddy_data` |
| ▢ Retângulo de cantos arredondados | Infraestrutura da VM | cron, acesso SSH |
| ⬡ Hexágono | Sistema externo | Google Drive, Brevo, UptimeRobot |

---

## Diagrama de Implantação — Produção

```mermaid
---
title: Implantação — Produção (Microsoft Azure, North Central US)
---
flowchart TB
  admin(["👤 Admin
Pessoa
Opera a VM e faz o teste
mensal de restore."])

  subgraph aparelho["📱 Celular ou computador do usuário — Navegador"]
    pwa[["PWA — Área restrita
Container: Vue 3, service worker
Telas da Escala e, depois,
da Biblioteca."]]
    publica[["Área pública
Container: HTML dos templates do Django
Artigos e Documentos,
com o mínimo de JavaScript."]]
  end

  github{{"🌐 GitHub
Sistema Externo: Actions e Container Registry
Gera as imagens amd64
e dispara o deploy."}}

  subgraph azure["☁️ Microsoft Azure — Azure for Students — North Central US"]
    subgraph vm["🖥️ VM B2ats_v2 — x86-64, 1 GB de RAM + 2 GB de swap, Ubuntu LTS — portas abertas: 443, 80 e 22"]
      ssh("Acesso SSH
Infraestrutura: OpenSSH, porta 22
Só login por chave; usado
pela CD e pelo Admin.")
      cron("Agendador
Infraestrutura: cron da VM
Chama o backup às 03:00 e,
depois, as tarefas diárias.")
      subgraph compose["🐳 Docker Compose — rede interna"]
        caddy[["Caddy
Container: Caddy 2
Termina o HTTPS, serve a PWA,
os estáticos e as capas."]]
        django[["Aplicação Django
Container: Django + Gunicorn
Área pública, API REST e
Django Admin; porta 8000 interna."]]
        db[("PostgreSQL
Banco de dados: PostgreSQL
Porta 5432 só na rede interna,
sem porta publicada (RNF05).")]
        backup[["Rotina de Backup
Container: imagem do PostgreSQL + age, rclone, msmtp
Exporta, cifra e envia o backup;
roda só quando o cron chama."]]
      end
      pgdata[/"pgdata
Volume Docker nomeado
Dados do banco."/]
      media[/"media
Volume Docker nomeado
Imagens de capa dos Artigos."/]
    end
  end

  drive{{"🌐 Google Drive
Sistema Externo
Guarda 30 dias de backups
cifrados (escopo drive.file)."}}
  brevo{{"🌐 Brevo
Sistema Externo
Entrega os e-mails
(300 por dia, plano gratuito)."}}
  uptime{{"🌐 UptimeRobot
Sistema Externo
Checa o site a cada 5 minutos."}}
  hc{{"🌐 Healthchecks.io
Sistema Externo
Espera os avisos diários do
backup e das tarefas."}}

  pwa -->|"Chama a API e baixa o
PDF da Escala [JSON/HTTPS 443]"| caddy
  publica -->|"Pede as páginas, o Link de
prévia e as capas [HTTPS 443]"| caddy
  caddy -->|"Encaminha o que não é
arquivo [HTTP 8000, rede interna]"| django
  caddy -.->|"Lê as capas
[montagem somente leitura]"| media
  django -->|"Lê e grava os dados
[SQL, TCP 5432, rede interna]"| db
  db -.->|"Grava os arquivos do banco
[montagem do volume]"| pgdata
  django -.->|"Grava as capas enviadas
no Admin [montagem do volume]"| media
  backup -->|"Exporta o banco
[pg_dump, TCP 5432]"| db
  backup -.->|"Empacota as capas
[montagem somente leitura]"| media
  cron -->|"Chama o backup às 03:00
[docker compose run]"| backup
  cron -->|"Roda as tarefas diárias
[docker compose exec]"| django
  backup -->|"Envia os arquivos cifrados e apaga
os de mais de 30 dias [rclone, HTTPS]"| drive
  backup -->|"Manda o e-mail de falha
[msmtp, SMTP 587, STARTTLS]"| brevo
  django -->|"Manda os e-mails de conta e de
erro 500 [SMTP 587, STARTTLS]"| brevo
  backup -->|"Avisa o início, o sucesso
e a falha [HTTPS]"| hc
  cron -->|"Avisa o fim das
tarefas diárias [HTTPS]"| hc
  uptime -->|"Checa se o site
responde [HTTPS 443]"| caddy
  github -->|"Entra na VM e manda baixar
as imagens novas [SSH 22, chave de deploy]"| ssh
  ssh -->|"Sobe os serviços e roda migrate
e createcachetable [docker compose]"| django
  admin -->|"Opera a VM e faz o restore
[SSH 22, chave]"| ssh
  uptime -->|"Avisa que o site
caiu [E-mail]"| admin
  hc -->|"Avisa o aviso que não chegou
ou a falha [E-mail]"| admin
  brevo -->|"Entrega os alertas de erro
e de backup [E-mail]"| admin

  classDef person fill:#08427b,stroke:#052e56,color:#fff,font-size:12px
  classDef container fill:#438dd5,stroke:#2e6295,color:#fff,font-size:12px
  classDef database fill:#438dd5,stroke:#2e6295,color:#fff,font-size:12px
  classDef volume fill:#dbe8f5,stroke:#2e6295,color:#0b2e4f,font-size:12px
  classDef infra fill:#f2f2f2,stroke:#5c5c5c,color:#222,font-size:12px
  classDef external fill:#8b8b8b,stroke:#5c5c5c,color:#fff,font-size:12px
  classDef deploynode fill:#ffffff,stroke:#1168bd,stroke-width:2px,color:#1168bd

  class admin person
  class pwa,publica,caddy,django,backup container
  class db database
  class pgdata,media volume
  class cron,ssh infra
  class github,drive,brevo,uptime,hc external
  class aparelho,azure,vm,compose deploynode
```

### Notas do diagrama

- **Uma VM só, com tudo dentro** (ADR 0009). A Aplicação Django, o
  PostgreSQL, a Rotina de Backup e o Caddy rodam na mesma VM B2ats_v2, na
  assinatura Azure for Students do desenvolvedor, na região North Central
  US, a mais próxima do Brasil entre as liberadas para a assinatura. O Caddy aparece
  aqui como container, e não só como infraestrutura, porque no deploy ele é
  um serviço do Compose com imagem, volume e portas próprios. No Nível 2 ele
  fica de fora porque não tem regra de negócio.
- **Só o Caddy publica portas.** Ele escuta a 443 e a 80, que só redireciona
  ao HTTPS. O Gunicorn (8000) e o PostgreSQL (5432) existem só na rede
  interna do Compose, sem porta publicada na VM (RNF05). A porta 22 aceita só
  login por chave. As regras ficam duplicadas, no grupo de segurança de rede
  (NSG) do Azure e no firewall da própria VM. O IP público é estático.
- **Os arquivos estáticos ficam dentro da imagem do Caddy.** O CI gera a
  imagem do Caddy com o build da PWA e com o resultado do `collectstatic` do
  Django. Assim, nenhum volume de estáticos precisa ser compartilhado, e
  cada deploy troca tudo de uma vez. *(proposta deste diagrama)*
- **Volumes nomeados.** `pgdata` guarda o banco e `media` guarda as imagens
  de capa dos Artigos (R2). Os dois entram no backup diário (ADR 0005). Há um
  terceiro volume, o `caddy_data`, com os certificados do HTTPS. Ele não foi
  desenhado e não entra no backup, porque o Caddy emite os certificados de
  novo sozinho.
- **O Caddy só lê o volume de mídia.** Quem grava as capas é a Aplicação
  Django, no upload pelo Django Admin. A Rotina de Backup também só lê esse
  volume.
- **O cron é o único agendador** (ADRs 0005, 0007 e 0009). Às 03:00
  (`America/Sao_Paulo`), ele chama a Rotina de Backup. Depois, roda os
  comandos diários do Django (`ExpirarPendentesCommand`,
  `LimparMarcasCommand` e `clearsessions`) e avisa o Healthchecks.io. Os
  horários das tarefas diárias, depois do backup, são *(proposta deste
  diagrama)*.
- **O deploy sai do GitHub** (Visão 9.2). O GitHub aparece como um sistema
  externo só, uma caixa-preta, embora sejam dois serviços: o GitHub Actions
  (CI e CD) e o GitHub Container Registry. A CD publica as imagens `amd64`
  no Registry e entra na VM por SSH com uma chave só de deploy. Na
  VM, o `docker compose pull` baixa as imagens do Registry por HTTPS e o
  Compose sobe os serviços. Depois rodam o `migrate` e o
  `createcachetable`, nesta ordem (Nível 4 do banco, nota 8).
- **Os segredos ficam só na VM.** A chave SMTP do Brevo, o token do `rclone`,
  as URLs do Healthchecks.io e a `SECRET_KEY` do Django ficam num arquivo de
  ambiente na VM, fora do repositório e das imagens. A chave **privada** do
  `age` nunca entra na VM (ADR 0005).
- **O restore é feito pelo Admin, por SSH** (RF40). Ele baixa o backup com o
  `rclone`, decifra com a chave privada do `age`, restaura com `pg_restore`
  num banco limpo e extrai as capas no volume de mídia. Os passos estão na
  ADR 0005 e vão para o README técnico.
- **O domínio aponta para o IP público da VM.** O registro DNS do domínio
  `.com.br` não foi desenhado. Ele precisa existir antes de a R1 entrar em
  produção, para o Caddy emitir o certificado e para o Brevo autenticar o
  remetente (ADRs 0006 e 0009).
- **Memória apertada** (ADR 0009). Com 1 GB de RAM, a VM tem 2 GB de swap,
  cada serviço do Compose tem um limite de memória e `restart:
  unless-stopped`, o Gunicorn roda com 2 workers e o PostgreSQL usa
  `shared_buffers` e `max_connections` baixos. Nenhuma imagem é gerada na
  VM.
- **Aumento ou migração** (ADR 0009). Se a VM ficar sem memória, ela sobe
  para B1ms (2 GB) ou B2s (4 GB) no próprio portal, e o desenho não muda. Se
  a hospedagem mudar de lugar, o mesmo `docker-compose.yml` sobe na VM nova
  com o último backup, e muda só o nó da nuvem. A hospedagem é reavaliada no
  planejamento da R3.
