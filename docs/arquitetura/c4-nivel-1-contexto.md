# Arquitetura C4 — Nível 1 (Contexto) — App da Pastoral da Música

> Este documento traz o Nível 1 do modelo C4 (Contexto do Sistema) do App da
> Pastoral da Música, a partir do [Documento de Visão](../requisitos/documento-de-visao-pastoral.md) (versão 1.1)
> e do [Documento de Requisitos](../requisitos/documento-de-requisitos-pastoral.md)
> (versão 1.0). O Nível 2 (Containers) está em
> [c4-nivel-2-containers.md](c4-nivel-2-containers.md), e o Nível 3 (Componentes do
> backend), em [c4-nivel-3-backend.md](backend/c4-nivel-3-backend.md). Os diagramas do
> Nível 4 (Code) do backend estão na mesma pasta do Nível 3. O Nível 3 do
> frontend está em [c4-nivel-3-frontend.md](frontend/c4-nivel-3-frontend.md).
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
> O diagrama usa `flowchart` em vez do tipo `C4Context` nativo do Mermaid —
> que, por design do próprio C4 Model, renderiza todo elemento como um
> retângulo, variando apenas cor/ícone —, o que permite dar uma **forma
> geométrica diferente a cada tipo de elemento**. A leitura continua sendo
> C4 (Contexto); só o desenho ficou mais fácil de distinguir à primeira vista.

### Legenda de formas

| Forma | Tipo de elemento | Exemplo |
|---|---|---|
| ⬭ Oval (estádio) | Pessoa | Visitante, Membro, Coordenador, Admin |
| ▤ Retângulo de barras duplas | Sistema em foco | App da Pastoral da Música |
| ⬡ Hexágono | Sistema externo | Serviço de E-mail, Google Drive, WhatsApp |

---

## Nível 1 — Diagrama de Contexto do Sistema

```mermaid
flowchart TB
  visitante(["👤 Visitante
Pessoa
Qualquer pessoa da comunidade paroquial,
sem login. Lê os Artigos da Música na
Liturgia, quase sempre a partir de um
link compartilhado no WhatsApp (R2)."])
  revisor(["👤 Revisor dos Artigos
Pessoa
Alguém da pastoral, um padre ou um diácono.
Lê o Artigo Em revisão pelo Link de prévia,
sem conta, e confere cada Citação (R2)."])
  membro(["👤 Membro
Pessoa
Músico da pastoral com conta aprovada.
Usa a Biblioteca e vê a Escala publicada (R3);
como Responsável da Equipe, vê as suas
missas e avisa faltas (R4)."])
  coordenador(["👤 Coordenador
Pessoa
Coordenador 1 e Coordenador 2. Monta e
publica a Escala, aprova e desativa contas,
modera a Biblioteca e vê as visitas."])
  admin(["👤 Admin
Pessoa
O desenvolvedor, com acesso total. Dá e
retira o papel de Coordenador, escreve e
publica os Artigos e opera o sistema."])

  app[["🖥️ App da Pastoral da Música
Sistema de Software
PWA da Pastoral da Música da Paróquia
São Sebastião: Escala mensal com PDF (R1),
Música na Liturgia pública (R2), Biblioteca
de músicas (R3) e Visão do músico (R4)."]]

  email_svc{{"🌐 Serviço de E-mail
Sistema Externo
Brevo, no plano gratuito. Entrega os
e-mails de conta e os alertas ao Admin."}}
  drive{{"🌐 Google Drive
Sistema Externo
Conta própria do projeto (não pessoal).
Guarda os backups criptografados."}}
  cifras{{"🌐 Sites de cifras
Sistema Externo
Cifra Club, Cifras, Banana Cifras,
Cifras Católicas e outros (R3)."}}
  whatsapp{{"🌐 WhatsApp
Sistema Externo
Canal onde circulam os links dos Artigos
e o PDF da Escala; monta a prévia dos links."}}
  monitor{{"🌐 Monitor de disponibilidade
Sistema Externo
UptimeRobot, no plano gratuito.
Vigia se o site está no ar."}}
  healthchecks{{"🌐 Healthchecks.io
Sistema Externo
Plano gratuito. Avisa quando o backup
ou as tarefas diárias não rodam."}}

  visitante -->|"Lê os Artigos e os Documentos,
sem login (R2) [HTTPS]"| app
  revisor -->|"Lê o Artigo Em revisão pelo
Link de prévia, sem conta (R2) [HTTPS]"| app
  membro -->|"Cadastra-se; consulta e alimenta a
Biblioteca, vê a Escala (R3) e as suas
missas (R4) [HTTPS]"| app
  coordenador -->|"Monta e publica a Escala, aprova
contas, modera e vê as visitas [HTTPS]"| app
  admin -->|"Mantém papéis e Datas especiais móveis;
escreve e publica os Artigos [HTTPS]"| app
  app -->|"Envia e-mails de conta e alertas
de erro e de falha de backup [SMTP]"| email_svc
  app -->|"Guarda o backup diário
criptografado [HTTPS]"| drive
  app -->|"Busca a página da Cifra pelo
link informado (R3) [HTTPS]"| cifras
  whatsapp -->|"Lê título, resumo e imagem para
a prévia do link (R2) [HTTPS / Open Graph]"| app
  app -->|"Abre a conversa com a mensagem
de falta pronta (R4) [link wa.me]"| whatsapp
  monitor -->|"Verifica se o site
está no ar [HTTPS]"| app
  email_svc -->|"Avisa cada novo
cadastro pendente [E-mail]"| coordenador
  email_svc -->|"Avisa aprovação ou recusa e
envia o link de redefinição de senha [E-mail]"| membro
  email_svc -->|"Entrega os alertas de erro e de
falha de backup e os avisos de cadastro [E-mail]"| admin
  monitor -->|"Avisa quando o
site cai [E-mail]"| admin
  app -->|"Avisa o início, o sucesso e a falha
do backup e das tarefas diárias [HTTPS]"| healthchecks
  healthchecks -->|"Avisa quando o aviso não chega
no prazo ou chega uma falha [E-mail]"| admin

  classDef person fill:#08427b,stroke:#052e56,color:#fff,font-size:12px
  classDef system fill:#1168bd,stroke:#0b4884,color:#fff,font-size:12px
  classDef external fill:#8b8b8b,stroke:#5c5c5c,color:#fff,font-size:12px

  class visitante,revisor,membro,coordenador,admin person
  class app system
  class email_svc,drive,cifras,whatsapp,monitor,healthchecks external
```

### Notas do diagrama

- **Cinco pessoas, separadas pelo que fazem no app.** Pelo glossário
  ([CONTEXT.md](../../CONTEXT.md)), todo Coordenador também é Membro, e o
  Admin tem acesso total; mesmo assim, os três aparecem separados porque usam
  o sistema de formas diferentes: o Coordenador é o usuário principal da R1
  (Escala), o Membro só passa a usar o app de fato na R3 (Visão 3.3), e o
  Admin é quem escreve os Artigos e opera o sistema. O Revisor dos Artigos
  aparece à parte do Visitante porque lê um conteúdo que o Visitante não vê
  (o Artigo Em revisão), por um link próprio, ainda sem conta (ADR 0001).
- **Conta pendente não é uma pessoa no diagrama.** É um estado da conta de
  quem se cadastrou e aguarda aprovação. Quem se cadastra está representado
  pelo Membro, e é ele quem recebe o e-mail de aprovação ou de recusa (RF02).
- **O Serviço de E-mail entrega mensagens a três pessoas.** Os Coordenadores e
  o Admin recebem o aviso de cadastro pendente (RF02.1); a pessoa cadastrada
  recebe a aprovação, a recusa e o link de redefinição de senha (RF02, RF04);
  e o Admin recebe os alertas de erro interno e de falha de backup (RF40,
  RF42). São os quatro e-mails do sistema (Anexo A) mais os alertas.
- **O WhatsApp aparece por dois motivos, e nenhum deles é uma API.** Na R2, o
  WhatsApp lê as marcações Open Graph do HTML da área pública para montar a
  prévia do link (RF25, ADR 0003) — é ele quem chama o app. Na R4, o botão
  "Avisar falta" abre o WhatsApp do próprio aparelho com uma mensagem pronta
  (RF38): o app não envia nada, e a falta não é registrada (RI08). O PDF da
  Escala também circula no grupo de WhatsApp da pastoral, mas quem o envia é
  o Coordenador, fora do app.
- **Sites de cifras: só por iniciativa de um Membro, uma Cifra por vez.** O
  app busca a página do link informado e extrai a cifra (RF28.1). Quando o
  site bloqueia, o caminho é copiar e colar a página (RF28.2); o sistema não
  contorna bloqueios nem verificações anti-robô (RI13, L02).
- **O Monitor de disponibilidade é de terceiros e avisa o Admin por conta
  própria** (RF42). Por isso há uma seta direta do Monitor para o Admin, que
  não passa pelo app: se o app cai, ele não consegue avisar a própria queda.
  O serviço é o UptimeRobot (ADR 0007).
- **O Healthchecks.io avisa o que não aconteceu** (ADR 0007). O backup e as
  tarefas diárias avisam o Healthchecks.io a cada execução. Se o aviso não
  chega no prazo, porque o agendador ou a VM pararam, é ele quem manda o
  e-mail ao Admin. O e-mail que o próprio backup manda quando falha só cobre
  as falhas que acontecem com o script rodando (RF40).
- **Ausências deliberadas.**
  - **YouTube e Spotify não são sistemas externos.** A Biblioteca só guarda os
    links de gravação (RF27.1, RI02); quem abre o link é o Membro, no
    navegador. O app não consulta nenhuma API desses serviços.
  - **As fontes oficiais dos Documentos (vatican.va, CNBB) também não são.**
    Os Artigos só mostram o link de cada Citação (RF23.1).
  - **O agente de IA usado na escrita dos Artigos fica fora do sistema.** O
    Admin escreve com auxílio do agente fora do app, edita o texto e cola o
    Markdown no Django Admin (ADR 0001).
    O app não usa IA generativa em nenhuma função (RI01).
  - **Nenhuma ferramenta de análise de terceiros.** O contador de visitas é
    próprio, sem guardar o IP (RF26, RI12).
  - **Buscadores** leem a área pública da mesma forma que o WhatsApp (HTML
    renderizado no servidor, ADR 0003), mas não foram desenhados, porque não
    há requisito que dependa deles.
