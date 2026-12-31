# Arquitetura C4 — Nível 2 (Containers) — App da Pastoral da Música

> Este documento traz o Nível 2 do modelo C4 (Containers) do App da Pastoral
> da Música, a partir do [Documento de Visão](../requisitos/documento-de-visao-pastoral.md) (versão 1.1)
> e do [Documento de Requisitos](../requisitos/documento-de-requisitos-pastoral.md)
> (versão 1.0). Ele detalha o sistema mostrado no Nível 1
> (Contexto), que está em [c4-nivel-1-contexto.md](c4-nivel-1-contexto.md); as pessoas e os
> sistemas externos são os mesmos dos dois níveis. O Nível 3 (Componentes do
> backend) abre a Aplicação Django e está em [c4-nivel-3-backend.md](backend/c4-nivel-3-backend.md).
> Os diagramas do Nível 4 (Code) do backend estão na mesma pasta do Nível 3.
> O Nível 3 do frontend abre a PWA e está em [c4-nivel-3-frontend.md](frontend/c4-nivel-3-frontend.md).
> O diagrama de implantação mostra onde estes containers rodam em produção e
> está em [c4-implantacao.md](c4-implantacao.md).
>
> Decisões de arquitetura referenciadas aqui:
> [`docs/adr/0001-artigos-em-markdown-com-revisao-por-link-de-previa.md`](../adr/0001-artigos-em-markdown-com-revisao-por-link-de-previa.md),
> [`docs/adr/0003-area-publica-renderizada-no-servidor.md`](../adr/0003-area-publica-renderizada-no-servidor.md),
> [`docs/adr/0005-backup-com-pg-dump-age-e-rclone.md`](../adr/0005-backup-com-pg-dump-age-e-rclone.md),
> [`docs/adr/0006-e-mail-pelo-smtp-do-brevo.md`](../adr/0006-e-mail-pelo-smtp-do-brevo.md),
> [`docs/adr/0007-monitoramento-com-uptimerobot-e-healthchecks.md`](../adr/0007-monitoramento-com-uptimerobot-e-healthchecks.md),
> [`docs/adr/0009-hospedagem-em-vm-b2ats-v2-do-azure-for-students.md`](../adr/0009-hospedagem-em-vm-b2ats-v2-do-azure-for-students.md).
>
> O backup, o serviço de e-mail e o monitoramento estão decididos nas ADRs
> 0005 a 0007 (29/12/2026). A hospedagem está na ADR 0009 (31/12/2026), que
> substituiu a ADR 0004.
>
> O diagrama abrange as quatro releases. Quando um elemento ou uma relação
> só passa a existir numa release posterior à R1, a release aparece entre
> parênteses — por exemplo, *(R3)*.
>
> O diagrama usa `flowchart` em vez do tipo `C4Container` nativo do Mermaid —
> que, por design do próprio C4 Model, renderiza todo elemento como um
> retângulo, variando apenas cor/ícone —, o que permite dar uma **forma
> geométrica diferente a cada tipo de elemento**. A leitura continua sendo
> C4 (Containers); só o desenho ficou mais fácil de distinguir à primeira vista.

### Legenda de formas

| Forma | Tipo de elemento | Exemplo |
|---|---|---|
| ⬭ Oval (estádio) | Pessoa | Visitante, Membro, Coordenador, Admin |
| ▤ Retângulo de barras duplas | Container do sistema em foco | PWA, Aplicação Django, Rotina de Backup |
| ⬡ Hexágono | Sistema externo | Serviço de E-mail, Google Drive, WhatsApp |
| ⛁ Cilindro | Banco de dados | Banco de Dados |

---

## Nível 2 — Diagrama de Containers

```mermaid
flowchart TB
  visitante(["👤 Visitante
Pessoa
Lê a Música na Liturgia,
sem login (R2)."])
  revisor(["👤 Revisor dos Artigos
Pessoa
Lê o Artigo Em revisão pelo
Link de prévia, sem conta (R2)."])
  membro(["👤 Membro
Pessoa
Usa a Biblioteca e vê a Escala (R3);
vê as suas missas e avisa faltas (R4)."])
  coordenador(["👤 Coordenador
Pessoa
Monta e publica a Escala,
aprova contas e modera."])
  admin(["👤 Admin
Pessoa
Acesso total; escreve os Artigos
e opera o sistema."])

  email_svc{{"🌐 Serviço de E-mail
Sistema Externo
Brevo, plano gratuito,
pelo SMTP na porta 587."}}
  drive{{"🌐 Google Drive
Sistema Externo
Conta do projeto; backups
dos últimos 30 dias."}}
  cifras{{"🌐 Sites de cifras
Sistema Externo
Páginas de cifras
informadas pelos Membros (R3)."}}
  whatsapp{{"🌐 WhatsApp
Sistema Externo
Monta a prévia dos links e
recebe o aviso de falta (R4)."}}
  monitor{{"🌐 Monitor de disponibilidade
Sistema Externo
UptimeRobot, plano gratuito."}}
  healthchecks{{"🌐 Healthchecks.io
Sistema Externo
Plano gratuito. Espera os avisos
diários do backup e das tarefas."}}

  subgraph app["🖥️ App da Pastoral da Música"]
    direction TB
    pwa[["📱 PWA — Área restrita
Vue 3, Vite, Pinia, vite-plugin-pwa, ChordSheetJS
Executada no navegador e instalável no celular.
Montagem da Escala com prévia do PDF, aprovação
de contas, relatório de visitas; Biblioteca com
importação, transposição e simplificação de
Cifras, Favoritas e acervo offline (R3);
Sugestões, Minhas missas e Avisar falta (R4)."]]
    django[["⚙️ Aplicação Django
Python, Django, Django REST Framework, Gunicorn
Área pública em templates (Artigos, Documentos,
Link de prévia, Open Graph, banner de cookies);
API REST da área restrita; Django Admin (painel
do Admin e editor dos Artigos). Inclui o calendário
litúrgico, o PDF com WeasyPrint, o importador de
Cifras e o contador de visitas."]]
    db[("🗄️ Banco de Dados
PostgreSQL, em container Docker
Contas e papéis, Equipes, Escalas e Células,
Datas especiais, Artigos, Documentos e Citações,
contagens de visitas, Músicas, Cifras em ChordPro
e Favoritas, histórico de publicações e registro
de ações administrativas. Busca textual em
português com o full-text search.")]
    backup[["🔐 Rotina de Backup
pg_dump, age, rclone e msmtp, num container
chamado pelo cron da VM às 03:00
Exporta o banco e as imagens de capa uma vez
por dia, criptografa com a chave pública do
projeto antes de sair do servidor, envia ao
Google Drive e apaga os backups com mais
de 30 dias."]]
  end

  visitante -->|"Lê Artigos e Documentos e escolhe
o cookie de visitas (R2) [HTTPS/HTML]"| django
  revisor -->|"Abre o Link de prévia
(R2) [HTTPS/HTML]"| django
  membro -->|"Cadastra-se, usa a Biblioteca (R3)
e Minhas missas (R4) [HTTPS]"| pwa
  coordenador -->|"Monta e publica a Escala, aprova
contas, modera e vê as visitas [HTTPS]"| pwa
  admin -->|"Escreve e publica Artigos; mantém
papéis e Datas móveis (Django Admin) [HTTPS]"| django
  pwa -->|"Chama a API REST; baixa o PDF
da Escala [HTTPS/JSON]"| django
  django -->|"Lê e grava todos os dados
do sistema [Django ORM/SQL]"| db
  backup -->|"Exporta o banco
uma vez por dia [pg_dump]"| db
  backup -->|"Envia o dump criptografado e
apaga os de mais de 30 dias [HTTPS]"| drive
  django -->|"Envia e-mails de conta e
alertas de erro 500 [SMTP]"| email_svc
  backup -->|"Avisa o Admin quando o
backup falha [SMTP]"| email_svc
  django -->|"Busca a página da Cifra pelo link,
com proteção contra SSRF (R3) [HTTPS]"| cifras
  whatsapp -->|"Lê as marcações Open Graph
dos Artigos (R2) [HTTPS]"| django
  pwa -->|"Abre a conversa com a mensagem
de falta pronta (R4) [link wa.me]"| whatsapp
  monitor -->|"Verifica se o site
está no ar [HTTPS]"| django
  monitor -->|"Avisa quando o
site cai [E-mail]"| admin
  email_svc -->|"Aviso de cadastro
pendente [E-mail]"| coordenador
  email_svc -->|"Aprovação, recusa e redefinição
de senha [E-mail]"| membro
  email_svc -->|"Alertas de erro e de backup e
avisos de cadastro [E-mail]"| admin
  admin -.->|"Restaura o backup num banco limpo
no teste mensal (RF40) — caminho de operação,
fora da aplicação [SSH na VM]"| db

  classDef person fill:#08427b,stroke:#052e56,color:#fff,font-size:12px
  classDef container fill:#438dd5,stroke:#2e6295,color:#fff,font-size:12px
  classDef database fill:#438dd5,stroke:#2e6295,color:#fff,font-size:12px
  classDef external fill:#8b8b8b,stroke:#5c5c5c,color:#fff,font-size:12px
  classDef boundary fill:#ffffff,stroke:#1168bd,stroke-width:2px,color:#1168bd

  class visitante,revisor,membro,coordenador,admin person
  class pwa,django,backup container
  class db database
  class email_svc,drive,cifras,whatsapp,monitor,healthchecks external
  class app boundary

  backup -->|"Avisa o início, o sucesso
e a falha [HTTPS]"| healthchecks
  django -->|"O cron avisa depois das
tarefas diárias [HTTPS]"| healthchecks
  healthchecks -->|"Avisa quando o aviso não
chega ou chega uma falha [E-mail]"| admin

  linkStyle 19 stroke:#b33636,stroke-width:2px
```

### Notas do diagrama

- **Duas interfaces, um backend (ADR 0003).** A área pública (página
  inicial, lista e filtros de Artigos, página do Artigo, Documentos, Link de
  prévia, aviso de privacidade e banner de cookies) é renderizada pela
  **Aplicação Django** em templates, com o mínimo de JavaScript; por isso o
  Visitante, o Revisor e o WhatsApp falam direto com ela, e não com a PWA. A
  área restrita é a **PWA em Vue**, que consome a API REST. Como a ADR 0003
  já prevê, a área pública, a API e o Django Admin ficam no **mesmo
  container**, e a PWA é um container separado, executado no navegador.
- **O Admin também usa a PWA.** Ele tem todas as permissões do Coordenador e
  digita a Escala de partida na mesma tela de montagem (RF10). A seta não foi
  desenhada para não poluir o diagrama; a seta do Admin vai para a Aplicação
  Django porque o que só ele faz — escrever, revisar e publicar Artigos,
  mudar papéis, manter as Datas especiais móveis — passa pelo Django Admin
  (RF06, RF13.2, RF21).
- **A Música na Liturgia também é lida pelos Membros.** Na R3, cada Música
  da Biblioteca tem um link para o Artigo da sua Parte da missa (RF33), que
  sai da PWA e abre na área pública. Isso não é uma chamada entre containers:
  é a navegação do próprio Membro, que nessa hora age como Visitante.
- **A relação Admin → Banco de Dados é tracejada e vermelha**, porque é um
  **caminho de operação**, paralelo ao fluxo normal (PWA → Aplicação Django →
  Banco de Dados) e fora da API. É por ele que o Admin faz o teste mensal de
  restore num banco limpo, com o resultado anotado no checklist de operação
  (RF40, RNF02). O banco não tem porta aberta para a internet (RNF05): o
  acesso é feito de dentro da VM, por SSH. O restore decifra o backup com a
  chave privada do `age`, que fica fora da VM, e restaura com `pg_restore`
  (ADR 0005).
- **O Banco de Dados é o único cilindro do diagrama** — é o único
  armazenamento persistente no servidor. As regras do domínio viram
  constraints no banco sempre que possível (ex.: uma Equipe por missa), e a
  busca da Biblioteca usa o full-text search do PostgreSQL em português (Visão
  9.2). O PDF da Escala **não é guardado**: é gerado sob demanda a partir dos
  dados (RF17).
- **O acervo offline não é um container à parte.** Na R3, a PWA guarda no
  aparelho do Membro logado as Músicas, as Cifras e as Favoritas em texto,
  para leitura sem internet, e apaga tudo ao sair da conta (RF35, RF03.4).
  Esse armazenamento faz parte da PWA e vive no navegador; a fonte da verdade
  continua sendo o Banco de Dados. O tom, a simplificação e o tamanho da letra
  escolhidos em cada Cifra também ficam só no aparelho (RF29.3). O service
  worker atende só os caminhos da área restrita e não guarda em cache a área
  pública (ADR 0003).
- **Módulos da Aplicação Django.** O backend é dividido em apps Django
  distintos — contas, escala, calendário, música na liturgia e biblioteca
  (RNF07) — para que uma mudança na regra do calendário exija alteração só no
  módulo do calendário. Calendário litúrgico (`dateutil.easter` e a tabela de
  Datas especiais), geração do PDF (WeasyPrint), importador de Cifras e
  contador de visitas são módulos dentro desse container, e não containers
  próprios. Esse detalhamento está no
  [Nível 3](backend/c4-nivel-3-backend.md).
- **O importador de Cifras é a única saída do servidor para endereços
  informados por usuários**, e por isso é protegido contra SSRF: só `http` e
  `https`, sem endereços internos, de loopback ou de rede privada, com tempo
  limite de 15 s, resposta de até 2 MB e até 3 redirecionamentos (RF28.1,
  RNF05, Anexo A). A extração do conteúdo colado, quando o site bloqueia
  (RF28.2), segue a mesma regra e também roda na Aplicação Django.
- **A falha de um serviço externo não derruba o app** (RNF02). Se o Serviço de
  E-mail ou um site de cifras falhar, só a função que depende dele é afetada.
- **Rotina de Backup como container** (ADR 0005). O backup diário roda à
  parte da Aplicação Django, num container construído sobre a mesma imagem do
  PostgreSQL e chamado pelo cron da VM às 03:00. Ele exporta o banco com
  `pg_dump` e empacota o volume de mídia (as imagens de capa), cifra os dois
  com o `age` e a **chave pública** do projeto **antes** de saírem do servidor,
  e envia ao Google Drive da conta do projeto com o `rclone`, no escopo
  `drive.file`, que só alcança os arquivos criados pelo próprio backup. Depois
  apaga os backups com mais de 30 dias. Quando falha, avisa o Admin por e-mail
  com o motivo, pelo `msmtp`, e avisa o Healthchecks.io (RF40, RNF02,
  RNF08.3). A chave privada, a única que decifra, nunca entra na VM.
- **Tarefas periódicas da Aplicação Django.** A exclusão da Conta pendente
  sem decisão depois de 30 dias (RF02.4) e a limpeza das sessões expiradas
  são tarefas agendadas que rodam dentro da Aplicação Django. O agendador
  (o cron da VM, ADR 0009) é infraestrutura de deploy e não aparece como
  elemento. Depois das tarefas, o cron avisa o Healthchecks.io (ADR 0007).
- **Serviço de E-mail: Brevo, no plano gratuito** (Visão 4.4, ADR 0006),
  pelo backend SMTP do próprio Django, na porta 587 com STARTTLS. Trocar de
  provedor é só mudar a configuração. O remetente é um endereço do domínio
  do projeto, autenticado com SPF, DKIM e DMARC. Os e-mails não contêm senhas nem dados de formulário, e
  estão todos em português (RF42, RNF09).
- **Hospedagem: VM B2ats_v2 do Azure for Students** (1 GB de RAM, x86-64),
  na região North Central US (EUA), coberta pelos serviços gratuitos e pelo crédito de
  estudante (Visão 4.4, L10, ADR 0009). A Aplicação Django,
  o Banco de Dados e a Rotina de Backup rodam na mesma VM, com Docker Compose,
  e o banco guarda os dados num volume Docker nomeado (L16). O servidor web
  (**Caddy**), que termina o HTTPS, serve os arquivos estáticos da PWA e
  serve as imagens de capa do volume de mídia e encaminha as demais
  requisições ao Gunicorn, é infraestrutura de deploy,
  assim como o agendador, e por isso não aparece como container (ADR 0003).
  Não há servidor Node.js em produção. O deploy é feito na VM via SSH pela
  pipeline de CD (Visão 9.2), com imagens `amd64` publicadas no
  GitHub Container Registry. Da internet, só as portas 443 e 80 (que só
  redireciona ao HTTPS) e o SSH com chave estão abertos.
- **Monitoramento** (ADR 0007). O UptimeRobot checa o site a cada 5 minutos.
  O Healthchecks.io espera um aviso por dia do backup e das tarefas diárias,
  e avisa o Admin quando ele não chega, o que cobre também o agendador ou a VM
  parados.
