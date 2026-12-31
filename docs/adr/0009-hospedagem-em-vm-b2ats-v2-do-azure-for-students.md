# ADR 0009 — Hospedagem numa VM B2ats_v2 do Azure for Students com Docker Compose

- **Status:** aceita
- **Data:** 31/12/2026
- **Substitui:** [ADR 0004](0004-hospedagem-em-vm-oracle-com-docker-compose.md)

## Contexto

A ADR 0004 escolheu uma VM Always Free da Oracle, com a e2-micro do Google Cloud como plano B. Na hora de pedir a VM (BD-03), os dois caminhos travaram:

- **Oracle:** o cadastro no Brasil exigiu um **CNPJ**, sem opção de pessoa física. O desenvolvedor não tem CNPJ. Usar o da paróquia faria dela a cliente da Oracle e exigiria a autorização de quem responde por ela.
- **Google Cloud:** o cadastro pediu um **pagamento de R$ 200** para começar, que continuou aparecendo depois da troca do Pix pelo cartão de crédito.

A meta continua sendo o custo zero (Visão 4.4), e a arquitetura da ADR 0004 continua valendo: uma VM com Docker Compose, Caddy, Gunicorn e o PostgreSQL num container. O que muda é só onde a VM roda.

O tráfego esperado é pequeno: algumas dezenas de pessoas da pastoral, com um pico quando a Escala é publicada, e os leitores da área pública.

As alternativas consideradas foram:

- **Oracle com o CNPJ da paróquia:** mantém a VM mais folgada (Arm, até 2 OCPU e 12 GB), mas a conta passa a ser da paróquia, depende da autorização dela e de um cartão que bata com o CNPJ.
- **Google Cloud e2-micro:** 1 GB de RAM, só em regiões dos EUA, e o cadastro travou no pagamento inicial.
- **VPS paga (Hostinger, Contabo, Hetzner, Locaweb):** de R$ 16 a R$ 45 por mês, com 1 a 8 GB de RAM. Quebra o custo zero, e os preços promocionais costumam dobrar na renovação.
- **Plataformas sem VM (por exemplo, Site no Ar):** não rodam Docker Compose nem PostgreSQL. Exigiriam reescrever o backend.
- **Azure for Students:** **US$ 100 de crédito** para usar em 12 meses, **sem cartão de crédito**, renovável todo ano enquanto o desenvolvedor for estudante. A conta gratuita do Azure lista 750 horas por mês das VMs B1s, B2ats_v2 e B2pts_v2 (1 GB de RAM) por 12 meses. VMs maiores saem do crédito e o consomem em poucos meses.

Na criação da VM, em 31/12/2026, o Azure recusou a **B1s** em todas as regiões testadas, com o motivo `NotAvailableForSubscription`: a série B original está sendo desativada. A **B2ats_v2** só estava liberada para a assinatura em **North Central US** e em **Sweden Central**. A consulta foi feita com `az vm list-skus`, no Cloud Shell, em 15 regiões, entre elas Brazil South e East US. A **B2pts_v2** foi descartada por ser Arm.

## Decisão

- **Servidor:** uma VM **Standard_B2ats_v2** (x86-64, AMD, 2 vCPU com créditos de CPU, 1 GB de RAM) na assinatura **Azure for Students** do desenvolvedor, com Ubuntu Server LTS. A região é **North Central US** (Illinois), a mais próxima do Brasil entre as liberadas, com cerca de 150 a 170 ms de latência. Sweden Central fica como segunda opção.
- **Assinatura:** a do desenvolvedor, em que ele é Proprietário, renomeada para **Azure for Students - Pastoral**. Ela fica no diretório da UnB, ao lado de outra assinatura Azure for Students de que o desenvolvedor só tem acesso a recursos, e que não é usada aqui.
- **Disco:** um disco do sistema **SSD Premium P6 (64 GB)**, o tamanho coberto pela oferta gratuita, apagado junto com a VM.
- **IP público estático** (SKU Standard): o registro A do domínio aponta para ele, que não muda quando a VM reinicia ou muda de tamanho. O IP fica fora do repositório.
- **Desligados para não gerar custo:** desligamento automático, Azure Backup, diagnóstico de inicialização e monitoramento de integridade.
- **Custo:** se a franquia gratuita de 750 horas e dos discos P6 valer para a assinatura de estudante, só o IP sai do crédito, cerca de US$ 3,65 por mês, e o crédito chega ao fim dos 12 meses. Se não valer, a VM, o disco e o IP somam cerca de **US$ 15 a 16 por mês**, e o crédito dura **6 a 7 meses**, até por volta de julho de 2027. A **Análise de custo** do portal mostra qual dos dois casos vale, 1 ou 2 dias depois da criação.
- **Serviços, volumes, rede e tarefas diárias:** os mesmos da ADR 0004:
  - um `docker-compose.yml` com **Caddy** (HTTPS do Let's Encrypt, arquivos estáticos e imagens de capa), a **Aplicação Django** com Gunicorn, o **PostgreSQL** sem porta publicada e a **Rotina de Backup** (ADR 0005);
  - volumes nomeados `pgdata`, `media` e `caddy_data`;
  - a internet só alcança as portas **443** e **80**, e a 80 só redireciona para o HTTPS. A porta **22** aceita só chave, e o login como root está bloqueado. As regras ficam no **grupo de segurança de rede (NSG)** do Azure e no `ufw` da VM;
  - o cron da VM roda o backup às 03:00 e os comandos diários do Django.
- **Ajustes para 1 GB de RAM:** a VM tem **841 MiB** utilizáveis, com cerca de 600 MiB livres com o sistema ocioso.
  - **swap de 2 GB** na VM, com `vm.swappiness=10`;
  - um **limite de memória** para cada serviço no Compose;
  - `restart: unless-stopped` em todos os serviços, para que um serviço morto pelo sistema volte sozinho;
  - **Gunicorn com 2 workers**; o WeasyPrint é importado só no `GeradorPdfEscala` (Escala, Nível 4);
  - **PostgreSQL** com `shared_buffers` baixo (64 MB) e `max_connections` baixo (20);
  - **logs do Docker** limitados a 3 arquivos de 10 MB por container;
  - **nenhum build na VM**: as imagens chegam prontas do CI.
- **Tráfego de saída:** o Caddy comprime as respostas (`encode zstd gzip`), os estáticos com hash no nome têm cache longo (`immutable`), a PWA guarda o pacote no service worker e as imagens de capa são WebP com largura máxima.
- **Imagens:** o CI gera só a imagem **`linux/amd64`**, publicada no GitHub Container Registry. A imagem `arm64` deixa de ser necessária. A CD continua entrando na VM por SSH, baixando as imagens e reiniciando o Compose (Visão 9.2).
- **Reavaliação:** a hospedagem é revista **no planejamento da R3**, com os números reais da R1 e da R2. Ela também é revista antes, se acontecer uma destas coisas:
  - a memória da VM fica acima de **85%** na maior parte do tempo (`docker stats`), ou o site cai por falta de memória;
  - o saldo do crédito não chega ao fim dos 12 meses;
  - a renovação anual do Azure for Students falha, ou o desenvolvedor deixa de ser estudante.

  O primeiro caminho é **aumentar a VM** para um tamanho maior que esteja liberado para a assinatura, conferido antes com `az vm list-skus`, por exemplo a B2als_v2 (4 GB). A troca é feita no próprio portal, com uma reinicialização de poucos minutos. O segundo é **migrar** para uma VPS paga, com o backup e a troca do DNS. Qualquer um dos dois que saia do crédito ou do custo zero pede uma nova ADR e uma revisão da Visão 4.4.

## Consequências

- O custo continua zero enquanto durarem o crédito e a condição de estudante. O Azure for Students **não cobra sozinho**: quando o crédito acaba, a assinatura é **desativada** e o site sai do ar. O Admin acompanha o saldo no portal todo mês, junto com o teste de restore (RF40).
- A assinatura é **pessoal do desenvolvedor**, porque depende da verificação de estudante, e fica no diretório da UnB. Ela não pode ficar na conta do projeto, ao contrário do Google Drive do backup e das contas de monitoramento (ADRs 0005 e 0007). Se o desenvolvedor sair ou se formar, a hospedagem precisa migrar. Por isso o deploy continua reproduzível do zero pelo README técnico.
- **A VM fica apertada.** Com os ajustes acima, a soma dos serviços fica em cerca de 550 a 750 MB, perto dos 841 MiB da VM. Num pico, o site tende a ficar **lento** antes de cair: a CPU sustenta só uma fração dos 2 vCPU e usa créditos acumulados nos picos. O momento de maior carga é o **deploy** (download das imagens e migrações), que deve ser feito em horário de pouco uso. O teste de desempenho do RNF01 é feito na própria VM depois do primeiro deploy.
- **A VM fica nos EUA.** Cada requisição leva cerca de 150 a 170 ms a mais do que levaria em São Paulo. Para o app, isso não muda a experiência, e o cache dos estáticos no navegador e no service worker reduz o efeito.
- O risco da ADR 0004 de a Oracle recuperar uma VM ociosa deixa de existir. Em troca, entram o fim do crédito e o fim da condição de estudante.
- O Azure bloqueia a saída pela porta 25, como a Oracle. O e-mail segue pela porta 587 do Brevo, sem mudança (ADR 0006).
- **O domínio continua precisando estar comprado antes da R1 entrar em produção**, pelos mesmos motivos da ADR 0004: o certificado do HTTPS e o remetente do e-mail.
- Gerar só a imagem `amd64` deixa o CI mais rápido. Voltar a uma VM Arm exige gerar a `arm64` de novo.
- A migração para outra hospedagem é a mesma de um restore: subir o Compose numa VM nova, restaurar o último backup (banco e mídia), apontar o DNS e a CD para o novo IP. O teste mensal de restore (RF40) é o ensaio dessa migração.
- O [diagrama C4 de implantação](../arquitetura/c4-implantacao.md), a Visão 1.4 (4.4), o Documento de Requisitos 1.2 (1.6 e L10), os Níveis 1 e 2, o backlog (BD-03, BD-06 e BD-07) e o README da raiz foram atualizados para esta ADR em 31/12/2026.
