# Arquitetura C4 — Nível 3 (Componentes do backend) — App da Pastoral da Música

> Este documento traz o Nível 3 do modelo C4 (Componentes) do App da Pastoral
> da Música, a partir do [Documento de Visão](../../requisitos/documento-de-visao-pastoral.md) (versão 1.1)
> e do [Documento de Requisitos](../../requisitos/documento-de-requisitos-pastoral.md)
> (versão 1.0). Ele abre o container **Aplicação Django** do Nível 2
> ([c4-nivel-2-containers.md](../c4-nivel-2-containers.md)) e mostra os apps
> Django e os módulos que o formam. O Nível 1 (Contexto) está em
> [c4-nivel-1-contexto.md](../c4-nivel-1-contexto.md). As pessoas, os sistemas
> externos e os outros containers são os mesmos dos níveis anteriores, e só
> aparecem aqui os que falam direto com algum componente.
>
> O Nível 4 (Code) detalha cada app em diagramas de classes, um arquivo por
> app, nesta mesma pasta:
>
> - [c4-nivel-4-contas.md](c4-nivel-4-contas.md) — Contas e Permissões e
>   Registro de Ações;
> - [c4-nivel-4-escala.md](c4-nivel-4-escala.md) — Escala e Gerador de PDF;
> - [c4-nivel-4-calendario.md](c4-nivel-4-calendario.md) — Calendário
>   Litúrgico;
> - [c4-nivel-4-musica-na-liturgia.md](c4-nivel-4-musica-na-liturgia.md) —
>   Artigos e Documentos e Contador de Visitas;
> - [c4-nivel-4-biblioteca.md](c4-nivel-4-biblioteca.md) — Biblioteca e
>   Importador de Cifras.
>
> Este é um documento único para todo o backend. A PWA, a Rotina de Backup e
> o Banco de Dados não são abertos neste nível.
>
> Decisões de arquitetura referenciadas aqui:
> [`docs/adr/0001-artigos-em-markdown-com-revisao-por-link-de-previa.md`](../../adr/0001-artigos-em-markdown-com-revisao-por-link-de-previa.md),
> [`docs/adr/0003-area-publica-renderizada-no-servidor.md`](../../adr/0003-area-publica-renderizada-no-servidor.md).
>
> A divisão em cinco apps Django vem do RNF07 (contas, escala, calendário,
> música na liturgia e biblioteca). Onde cada módulo menor fica dentro desses
> apps, e quais chamadas existem entre eles, ainda não está em nenhuma ADR:
> isso é uma **proposta deste diagrama**, marcada assim nas notas, e pode
> mudar na implementação.
>
> O diagrama abrange as quatro releases. Quando um componente ou uma relação
> só passa a existir numa release posterior à R1, a release aparece entre
> parênteses — por exemplo, *(R3)*.
>
> O diagrama usa `flowchart` em vez do tipo `C4Component` nativo do Mermaid,
> pelo mesmo motivo dos Níveis 1 e 2: dar uma **forma geométrica diferente a
> cada tipo de elemento**. A leitura continua sendo C4 (Componentes).

### Legenda de formas (Nível 3)

Mesma legenda dos Níveis 1 e 2, com um acréscimo: o retângulo simples, que é
o componente.

| Forma | Tipo de elemento | Exemplo |
|---|---|---|
| ⬭ Oval (estádio) | Pessoa | Visitante, Revisor dos Artigos, Admin |
| ▤ Retângulo de barras duplas | Container (fora do foco, mostrado como vizinho) | PWA — Área restrita |
| ⬡ Hexágono | Sistema externo | Serviço de E-mail, Sites de cifras, WhatsApp |
| ⛁ Cilindro | Banco de dados | Banco de Dados |
| ▭ Retângulo simples | Componente | App Escala, Gerador de PDF, Importador de Cifras |

---

## Nível 3 — Diagrama de Componentes da Aplicação Django

```mermaid
---
title: Nível 3 — Componentes da Aplicação Django do App da Pastoral da Música
---
flowchart TB
  visitante(["👤 Visitante
Pessoa
Lê a Música na Liturgia,
sem login (R2)."])
  revisor(["👤 Revisor dos Artigos
Pessoa
Lê o Artigo Em revisão pelo
Link de prévia, sem conta (R2)."])
  admin(["👤 Admin
Pessoa
Acesso total; escreve os Artigos
e opera o sistema."])

  pwa[["📱 PWA — Área restrita
Container — Vue 3
Usada pelos Membros, pelos Coordenadores
e pelo Admin no navegador e no celular."]]

  email_svc{{"🌐 Serviço de E-mail
Sistema Externo
Brevo, plano gratuito."}}
  cifras{{"🌐 Sites de cifras
Sistema Externo
Páginas informadas
pelos Membros (R3)."}}
  whatsapp{{"🌐 WhatsApp
Sistema Externo
Monta a prévia dos links."}}

  db[("🗄️ Banco de Dados
Container — PostgreSQL
Uma base só, com as tabelas
de todos os apps.")]

  subgraph django["⚙️ Aplicação Django — Python, Django, Django REST Framework"]
    direction TB

    djadmin["🛠️ Django Admin
Componente — django.contrib.admin
Painel do Admin: papéis e troca de e-mail
(RF05.2, RF06), Datas especiais móveis
(RF13.2) e editor dos Artigos (ADR 0001)."]

    subgraph contas_boundary["👥 App Contas"]
      direction TB
      contas["Contas e Permissões
Componente — Django app
Model, Serializer, View, URL
Cadastro, aprovação e expiração da Conta
pendente, login com bloqueio, sessão,
redefinição de senha, papéis, desativação
e exclusão da conta (RF01–RF08, RN12).
Classes de permissão usadas por todos os apps."]
      registro["Registro de Ações
Componente — módulo do app Contas
Model, View
Guarda quem fez, quando e o quê nas ações
sobre contas e Escalas; só o Admin vê (RF41)."]
    end

    subgraph escala_boundary["📅 App Escala"]
      direction TB
      escala["Escala
Componente — Django app
Model, Serializer, View, URL
Equipes, Nova escala com cópia por posição,
Células, Missas especiais, Rodapé, edição
simultânea, publicação e histórico
(RF09–RF18, RN01–RN04, RN08–RN10);
consulta pelos Membros (R3); Responsável
da Equipe e Minhas missas (R4)."]
      pdf["Gerador de PDF
Componente — módulo do app Escala
WeasyPrint, template HTML/CSS do Django
Prévia com marca d'água e PDF oficial
no layout atual, gerados sob demanda,
sem guardar o arquivo (RF17, RN11)."]
    end

    calendario["Calendário Litúrgico
Componente — Django app
dateutil.easter, Model, Serializer, View
Páscoa, Datas especiais (fixas, avulsas
e móveis), Nome litúrgico do sábado e do
domingo, Datas de aviso e Tempo litúrgico
do dia com a cor (RF12, RF13, RN05–RN07, RN14)."]

    subgraph musica_boundary["📖 App Música na Liturgia"]
      direction TB
      artigos["Artigos e Documentos
Componente — Django app
Model, View, templates do Django
Área pública em HTML: página inicial, lista
e filtros, Artigo com Citações, Documentos,
Link de prévia, Open Graph e aviso de
privacidade; ciclo de vida do Artigo e
Markdown com sanitização (RF21–RF25, RN13) (R2)."]
      visitas["Contador de Visitas
Componente — módulo do app Música na Liturgia
Model, View, Serializer
Banner de cookies, contagem por Artigo,
dia e origem, sem IP, e relatório
de visitas (RF26, RN21) (R2)."]
    end

    subgraph biblioteca_boundary["🎵 App Biblioteca"]
      direction TB
      biblioteca["Biblioteca
Componente — Django app
Model, Serializer, View, URL
Músicas e Cifras em ChordPro, busca com
full-text search, títulos parecidos, moderação,
Histórico de publicações, Favoritas e acervo
para leitura offline (RF27–RF35, RN20, RN22) (R3);
Sugestões para a missa (RF36, RN18) (R4)."]
      importador["Importador de Cifras
Componente — módulo do app Biblioteca
Cliente HTTP com proteção contra SSRF
Busca a página pelo link ou recebe o texto
colado, extrai a cifra, o tom e o título e
converte para ChordPro (RF28, RN15) (R3)."]
    end
  end

  visitante -->|"Lê Artigos e Documentos e escolhe
o cookie de visitas (R2) [HTTPS/HTML]"| artigos
  revisor -->|"Abre o Link de prévia
(R2) [HTTPS/HTML]"| artigos
  whatsapp -->|"Lê as marcações Open Graph
dos Artigos (R2) [HTTPS]"| artigos
  admin -->|"Escreve e publica Artigos; mantém
papéis e Datas móveis [HTTPS]"| djadmin
  pwa -->|"Cadastro, login, aprovação e
gestão de contas [HTTPS/JSON]"| contas
  pwa -->|"Monta, publica e consulta a Escala;
baixa o PDF; Minhas missas (R4) [HTTPS/JSON]"| escala
  pwa -->|"Mantém as Datas especiais fixas
e avulsas (RF13.1) [HTTPS/JSON]"| calendario
  pwa -->|"Busca, cadastra e modera Músicas
e Cifras; sincroniza o acervo (R3) [HTTPS/JSON]"| biblioteca
  pwa -->|"Pede o relatório de
visitas (R2) [HTTPS/JSON]"| visitas
  djadmin -->|"Muda papéis e
e-mails [Django ORM]"| contas
  djadmin -->|"Mantém as Datas especiais
móveis [Django ORM]"| calendario
  djadmin -->|"Edita o Markdown, os estados
e as Citações dos Artigos [Django ORM]"| artigos
  contas -->|"Lê e grava contas,
papéis e sessões [Django ORM]"| db
  registro -->|"Grava o registro
de ações [Django ORM]"| db
  escala -->|"Lê e grava Equipes,
Escalas e Células [Django ORM]"| db
  calendario -->|"Lê e grava as
Datas especiais [Django ORM]"| db
  artigos -->|"Lê e grava Artigos,
Documentos e Citações [Django ORM]"| db
  visitas -->|"Grava as contagens
agregadas [Django ORM]"| db
  biblioteca -->|"Lê e grava o acervo; busca
em português [Django ORM/full-text search]"| db
  contas -->|"Envia os quatro
e-mails de conta [SMTP]"| email_svc
  importador -->|"Busca a página da Cifra
pelo link (R3) [HTTPS]"| cifras
  admin -.->|"Restaura o backup no teste mensal
(RF40) — caminho de operação,
fora da aplicação [SSH na VM]"| db
  contas -->|"Registra aprovação, recusa, desativação,
reativação, papel e e-mail [chamada Python]"| registro
  escala -->|"Registra publicação, edição de Escala
publicada e desativação de Equipe [chamada Python]"| registro
  escala -->|"Pede a prévia e o PDF
oficial [chamada Python]"| pdf
  escala -->|"Pede os Nomes litúrgicos e as Datas
de aviso do Período [chamada Python]"| calendario
  artigos -->|"Conta a leitura ao abrir
o Artigo (R2) [chamada Python]"| visitas
  artigos -->|"Pede o Tempo litúrgico do dia
(R2) [chamada Python]"| calendario
  biblioteca -->|"Pede o Tempo litúrgico da data
das Sugestões (R4) [chamada Python]"| calendario
  biblioteca -->|"Busca os Artigos Publicados da
mesma Parte da missa (R3) [chamada Python]"| artigos
  biblioteca -->|"Pede a extração do link
ou do texto colado (R3) [chamada Python]"| importador

  classDef person fill:#08427b,stroke:#052e56,color:#fff,font-size:12px
  classDef container fill:#438dd5,stroke:#2e6295,color:#fff,font-size:12px
  classDef database fill:#438dd5,stroke:#2e6295,color:#fff,font-size:12px
  classDef external fill:#8b8b8b,stroke:#5c5c5c,color:#fff,font-size:12px
  classDef component fill:#85bbf0,stroke:#5d82a8,color:#000,font-size:12px
  classDef boundary fill:#ffffff,stroke:#1168bd,stroke-width:2px,color:#1168bd
  classDef innerboundary fill:#ffffff,stroke:#438dd5,stroke-width:1.5px,color:#2e6295

  class visitante,revisor,admin person
  class pwa container
  class db database
  class email_svc,cifras,whatsapp external
  class djadmin,contas,registro,escala,pdf,calendario,artigos,visitas,biblioteca,importador component
  class django boundary
  class contas_boundary,escala_boundary,musica_boundary,biblioteca_boundary innerboundary

  linkStyle 21 stroke:#b33636,stroke-width:2px
  linkStyle 22,23,24,25,26,27,28,29,30 stroke:#1168bd,stroke-width:2px
```

### Notas do diagrama

- **Um componente por app Django, como pede o RNF07.** Os cinco apps são
  Contas, Escala, Calendário, Música na Liturgia e Biblioteca. Cada fronteira
  interna (👥, 📅, 📖, 🎵) é um app e agrupa o componente principal e o
  módulo que só ele usa. O Calendário não tem fronteira porque não tem
  módulo próprio. Cada app tem os seus Models, Serializers, Views e URLs, e
  os testes de cada módulo crítico ficam no app dele (RNF07).
- **O Visão do músico (R4) não é um app à parte.** As Sugestões para a missa
  (RF36) consultam o acervo e ficam na Biblioteca; Minhas missas (RF37) e o
  Responsável da Equipe (RF20) leem a Escala e ficam no app Escala. O "Avisar
  falta" (RF38) não chega ao backend: a PWA monta o link `wa.me` com os dados
  que já recebeu.
- **Os componentes não se chamam por HTTP.** É um monólito com uma base só:
  as setas azuis são chamadas Python diretas entre apps, dentro da mesma
  requisição. Só elas cruzam a fronteira de um app. Nenhuma seta sai do
  Calendário: ele é a base de que a Escala, a Música na Liturgia e a
  Biblioteca dependem, e não depende de nenhum deles. Isso garante o que o
  RNF07 pede: uma mudança na regra do calendário mexe só no app Calendário.
  *(proposta deste diagrama)*
- **As dependências têm um sentido só.** Escala → Calendário,
  Música na Liturgia → Calendário, Biblioteca → Calendário e Biblioteca →
  Música na Liturgia. A Música na Liturgia nunca chama a Biblioteca, e a
  Escala nunca chama a Biblioteca nem a Música na Liturgia. Assim, a R1
  (Escala) e a R2 (Música na Liturgia) funcionam sem o código da R3.
  *(proposta deste diagrama)*
- **Setas não desenhadas para não poluir o diagrama.**
  - **Permissões e usuário.** Todo app usa as classes de permissão e o
    modelo de conta do app Contas para conferir o papel no servidor, em toda
    requisição (RN12, RNF05). O Responsável da Equipe (R4) e o autor de
    Músicas e Cifras (R3) também apontam para a conta. É a dependência
    natural de um projeto Django; desenhá-la ligaria todos os componentes ao
    Contas.
  - **Classificação litúrgica.** As Partes da missa e os Tempos litúrgicos
    são listas fixas (Anexo A) usadas pelos Artigos e pelas Músicas. Ficam no
    app Calendário, ao lado do cálculo do Tempo litúrgico, e são importadas
    pelos outros dois. Os Eventos, que os Coordenadores mantêm, ficam na
    Biblioteca. *(proposta deste diagrama)*
  - **O Admin também usa a PWA**, como no Nível 2; as setas da PWA cobrem os
    Membros, os Coordenadores e o Admin.
- **Duas portas de entrada no mesmo container (ADR 0003).** O app Música na
  Liturgia responde em **HTML**, com templates do Django e o mínimo de
  JavaScript: é por ele que entram o Visitante, o Revisor e o WhatsApp. Os
  outros apps respondem em **JSON**, pelo Django REST Framework, só para a
  PWA. A exceção é o Contador de Visitas, que tem as duas faces: grava a
  contagem na área pública e entrega o relatório à PWA (RF26.3).
- **Django Admin como componente.** É o painel pronto do Django, registrado
  nos apps Contas, Calendário e Música na Liturgia. Só o Admin entra nele, e
  é por ele que passa o que só o Admin faz: escrever e publicar Artigos,
  mudar papéis e e-mails e manter as Datas especiais móveis (RF05.2, RF06,
  RF13.2, RF21, ADR 0001). As ações feitas ali sobre contas também passam
  pelo Registro de Ações (RF41).
- **Registro de Ações dentro do app Contas.** O RF41 registra ações sobre
  contas e sobre Escalas, mas quem pode ver o registro é uma regra de
  permissão (só o Admin), por isso o módulo fica no app Contas. A Escala
  chama o registro; o registro não conhece a Escala. *(proposta deste
  diagrama)*
- **Gerador de PDF dentro do app Escala.** O PDF não é guardado: é gerado
  sob demanda a partir dos dados da Escala, a cada prévia ou download (RF17).
  Por isso o Gerador de PDF não tem seta para o Banco de Dados. O WeasyPrint
  é o componente que mais usa memória na VM (Visão 4.4).
- **Importador de Cifras dentro do app Biblioteca.** É a única saída do
  servidor para endereços informados por usuários, por isso fica isolado
  num módulo, com a proteção contra SSRF do RNF05 e do Anexo A. O texto
  colado quando o site bloqueia (RF28.2) passa pela mesma extração. O
  importador não grava nada: devolve a prévia, e quem salva a Cifra depois
  da conferência (RF28.3) é a Biblioteca. O importador não contorna
  bloqueios nem verificações anti-robô (RI13).
- **Biblioteca → Música na Liturgia (RF33).** A página da Música mostra os
  links para os Artigos Publicados da mesma Parte da missa. A Biblioteca só
  pede a lista; quem decide o que está Publicado é o app Música na Liturgia
  (RN13). O link abre na área pública, fora da PWA (ADR 0003).
- **O Serviço de E-mail só é chamado pelo app Contas** (os quatro e-mails do
  Anexo A). O alerta de erro 500 ao Admin (RF42) não é de nenhum componente:
  é o tratamento de erros do próprio Django, configurado no projeto, e por
  isso não foi desenhado. O e-mail de falha de backup sai da Rotina de
  Backup, que é outro container (Nível 2).
- **A relação Admin → Banco de Dados continua tracejada e vermelha.** É o
  caminho de operação do teste mensal de restore, fora da aplicação, como
  no Nível 2 (RF40, RNF02).
- **Tarefas periódicas.** A exclusão da Conta pendente depois de 30 dias
  (RF02.4) e a limpeza das sessões expiradas são comandos do app Contas
  (`manage.py`), chamados pelo agendador da VM. O agendador é infraestrutura
  e não aparece no diagrama.
- **Elementos do Nível 2 que não aparecem aqui.** O Membro e o Coordenador
  só chegam ao backend pela PWA. O Google Drive e a Rotina de Backup não
  falam com nenhum componente. O Monitor de disponibilidade só verifica se o
  site responde, sem depender de um componente específico.

## Parâmetros configuráveis — Anexo A

Os parâmetros do Anexo A não são um componente. Cada um fica no app que o
usa, para que a mudança de um valor não exija mexer em outro app. Os que o
Coordenador ou o Admin mudam pela interface ficam no banco; os demais ficam
nas configurações do projeto (`settings`). *(proposta deste diagrama; o
formato exato fica para a implementação)*

| App | Parâmetros | Onde ficam |
|---|---|---|
| Contas | Prazo da Conta pendente, tamanho mínimo da senha, bloqueio de login, duração da sessão, validade e limite da redefinição de senha, limites por IP | `settings` |
| Escala | Horários padrão de sábado, domingo e da Escala fixa da semana; frase do Rodapé; 1 a 3 contatos do Rodapé; janela de Minhas missas | `settings` (os contatos do Rodapé, no banco, por Escala — RF16) |
| Calendário | Datas especiais iniciais (aviso e nome), cores dos Tempos litúrgicos, Partes da missa | Banco (Datas especiais, carga inicial); `settings` (cores e Partes da missa) |
| Música na Liturgia | Resumo do Artigo, imagem de capa, licença dos Artigos, validade do cookie de visitas e da escolha do banner | `settings` |
| Biblioteca | Eventos, domínios aceitos nos links de gravação, limites do Importador de Cifras, sites citados no tutorial | Banco (Eventos, mantidos pelos Coordenadores); `settings` (os demais) |

Os parâmetros de operação — retenção dos backups e periodicidade do teste de
restore — ficam na Rotina de Backup, fora da Aplicação Django, e dependem da
ADR do backup (**a definir**).
