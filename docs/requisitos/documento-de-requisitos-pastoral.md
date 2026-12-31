# Documento de Requisitos de Software — App da Pastoral da Música

**Pastoral da Música — Paróquia São Sebastião (Gama, Brasília-DF)**
**Projeto pessoal** · **Autor:** Álvaro Bento
**Versão 1.2 · 31/12/2026** (1.0 em 16/12/2026; a 1.1, em 25/12/2026, muda a página inicial na RF24 e a cor do Tríduo Pascal na RN14 e no Anexo A, a partir do protótipo da área pública; a 1.2 troca a hospedagem pela VM B2ats_v2 do Azure for Students, na Seção 1.6 e na L10, conforme a ADR 0009)

> Este documento tem como base o [Documento de Visão](documento-de-visao-pastoral.md) do App da Pastoral da Música e detalha, a partir dele, os requisitos funcionais, não funcionais e inversos do sistema, organizados por épico e com rastreabilidade até as necessidades das partes interessadas. Ele é a referência para o backlog, para a arquitetura (modelo C4) e para a implementação, inclusive a feita com agentes de IA.

---

## 1. Introdução

### 1.1 Propósito

Este documento especifica, de forma detalhada e verificável, os requisitos funcionais (RF), não funcionais (RNF) e inversos (RI) do App da Pastoral da Música, servindo como referência para o desenvolvimento, o teste e a avaliação do produto ao longo do projeto.

### 1.2 Escopo

O documento cobre todas as funcionalidades do produto, independentemente da release em que estão alocadas — R1, R2, R3, R4 ou Backlog —, permitindo o planejamento e a rastreabilidade completa do sistema desde a primeira entrega até a visão de longo prazo do produto.

- **R1 — Contas e Escala mensal** (compromisso para 12/02/2027): cadastro com aprovação, papéis, Escala mensal com cópia por posição, calendário litúrgico, Missas especiais e PDF no layout usado hoje.
- **R2 — Música na Liturgia** (compromisso para 12/02/2027): área pública com Artigos revisados, Documentos e Citações, prévia de links no WhatsApp e contador de visitas.
- **R3 — Biblioteca de músicas** (desejável para 12/02/2027): acervo de Músicas e Cifras alimentado pelos Membros, com importação de Cifra por link, transposição, simplificação, busca, Favoritas, moderação e leitura offline. Os Membros passam a ver a Escala publicada.
- **R4 — Visão do músico** (desejável para 12/02/2027): Sugestões para a missa, "Minhas missas", aviso de falta pelo WhatsApp e Responsável obrigatório nas Equipes escaladas.
- **Backlog:** o que fica sem release agendada.

O escopo restringe-se à Pastoral da Música da Paróquia São Sebastião. Eventos da paróquia e da pastoral, arquivos de áudio e de vídeo, o registro do que cada Equipe vai tocar (repertório) e qualquer uso de IA generativa no app estão fora do escopo (Seção 4).

### 1.3 Convenções deste documento

| Elemento | Convenção |
|---|---|
| ID de requisito funcional | `RF` + dois dígitos sequenciais, únicos em todo o documento (ex.: RF01, RF02, ...) |
| ID de subrequisito | `RFxx.y`: parte verificável de um RF (ex.: RF01.2). `RFxx.y` corresponde à história `US-xx.y` do backlog. O RF que cobre um único comportamento não tem subrequisitos e corresponde à história `US-xx` |
| ID de requisito não funcional | `RNF` + dois dígitos sequenciais (ex.: RNF01). Alguns têm itens `RNFxx.y` |
| ID de requisito inverso | `RI` + dois dígitos sequenciais (ex.: RI01) |
| ID de regra de negócio | `RN` + dois dígitos sequenciais (ex.: RN01). As regras estão no Anexo B, e os requisitos as citam em vez de repeti-las |
| ID de limitação ou risco | `L` + dois dígitos sequenciais (ex.: L01) |
| Critério de aceite | Escrito em Dado/Quando/Então. Cada subrequisito tem um cenário (no máximo dois); o RF sem subrequisitos tem no máximo três. Os cenários citam os valores iniciais do Anexo A; se um valor mudar, o cenário acompanha |
| Release | R1, R2, R3, R4 ou Backlog. O subrequisito herda a release do RF; quando difere, ela vem indicada no próprio subrequisito (ex.: *(R3)*) |
| Prioridade | Derivada da release: **Alta** (R1 e R2, compromisso), **Média** (R3 e R4, desejáveis), **Baixa** (Backlog) |
| Origem | Épico, item da Visão (Seção 5) e necessidade da parte interessada (Visão 3.7) que o requisito atende. Quando o requisito resulta de uma decisão tomada no refinamento, consta "decisão de projeto". A origem está na Matriz de Rastreabilidade (Seção 6), e não nos blocos de requisito |
| Parâmetros configuráveis | Valores ajustáveis sem alterar o requisito (horários, prazos, limites, listas) estão no Anexo A |
| Termos do domínio | Grafados com inicial maiúscula (ex.: Escala, Célula, Equipe) e definidos no glossário [CONTEXT.md](../../CONTEXT.md) |
| Numeração e posição | Os IDs são únicos, seguem a ordem de criação e não mudam. Requisitos acrescentados depois desta versão recebem o próximo número livre e aparecem dentro do épico a que pertencem |

### 1.4 Documentos de referência

- [Documento de Visão — App da Pastoral da Música](documento-de-visao-pastoral.md), versão 1.0, 14/12/2026.
- [Glossário do domínio (CONTEXT.md)](../../CONTEXT.md).
- [ADR 0001 — Artigos em Markdown, com revisão por link de prévia](../adr/0001-artigos-em-markdown-com-revisao-por-link-de-previa.md).
- [ADR 0002 — Workflow de branches e uso de agentes de IA](../adr/0002-workflow-de-branches-e-revisao-por-agente.md).
- [ADR 0003 — Área pública renderizada no servidor e área restrita em PWA](../adr/0003-area-publica-renderizada-no-servidor.md).
- Escalas reais da pastoral de janeiro/2025 a agosto/2026 (10 arquivos PDF), usadas como modelo do layout e das regras da Escala. Por conterem nomes e telefones, não fazem parte do repositório.
- Documento de Requisitos do Bandejão (UnB/MDS, 2026), usado como referência de estrutura.
- Fontes da Música na Liturgia: *Sacrosanctum Concilium*, *Musicam Sacram*, Instrução Geral do Missal Romano, Estudos 79 da CNBB, Hinário Litúrgico e Diretório da Liturgia (Visão 1.4).

### 1.5 Termos e siglas

Os termos do domínio (Admin, Coordenador, Membro, Visitante, Escala, Célula, Equipe, Missa especial, Artigo, Música, Cifra e os demais) estão definidos **somente** no glossário [CONTEXT.md](../../CONTEXT.md), que é a fonte única. Este documento não os repete, para que os dois arquivos não divirjam.

| Sigla | Significado |
|---|---|
| PWA | *Progressive Web App*: site instalável na tela inicial, com funcionamento offline parcial |
| LGPD | Lei Geral de Proteção de Dados (Lei nº 13.709/2018) |
| CNBB | Conferência Nacional dos Bispos do Brasil |
| IGMR | Instrução Geral do Missal Romano |
| SC | Constituição *Sacrosanctum Concilium* |
| ChordPro | Formato de texto para cifras, com os acordes entre colchetes na letra |
| OG | *Open Graph*: marcações que definem o título, o resumo e a imagem da prévia de um link |
| SSRF | *Server-Side Request Forgery*: ataque que faz o servidor buscar um endereço interno |
| ADR | *Architecture Decision Record*: registro numerado de uma decisão de arquitetura |
| RF / RNF / RI / RN | Requisito funcional / não funcional / inverso / regra de negócio |
| p95 | 95º percentil: o tempo que 95% das requisições não ultrapassam |
| RPO | *Recovery Point Objective*: a perda máxima de dados aceitável, medida em tempo |
| WCAG | *Web Content Accessibility Guidelines* |
| VM | Máquina virtual |

### 1.6 Stack tecnológica

- **Backend:** Python, Django e Django REST Framework. O Django Admin é o painel do Admin e o editor dos Artigos (ADR 0001).
- **Área pública:** templates do Django renderizados no servidor (ADR 0003).
- **Área restrita:** PWA em Vue 3, Vite e Pinia, com vite-plugin-pwa; ChordSheetJS para ler, exibir, transpor e simplificar as Cifras.
- **Banco de dados:** PostgreSQL em desenvolvimento, CI e produção, via Docker; busca textual em português com o *full-text search* do PostgreSQL.
- **PDF:** WeasyPrint, a partir de um template HTML/CSS do Django.
- **Calendário litúrgico:** `dateutil.easter` e uma tabela de Datas especiais.
- **Infraestrutura:** Docker Compose, Caddy e Gunicorn numa VM B2ats_v2 do Azure for Students, em North Central US (ADR 0009); e-mail pelo Brevo; backup no Google Drive de uma conta do projeto.

---

## 2. Requisitos Funcionais

Cada requisito funcional tem um identificador único, uma descrição curta, a release e a prioridade. Os critérios de aceite são escritos em Dado/Quando/Então. O RF que cobre mais de um comportamento independente é dividido em subrequisitos (`RFxx.y`), cada um com uma frase e um cenário de aceite. Regras detalhadas estão no Anexo B (RN01 a RN22) e valores ajustáveis, no Anexo A.

### Épico 1 — Contas e acesso

#### RF01 — Cadastro de conta

**Descrição:** O sistema deve permitir que uma pessoa da pastoral crie uma conta, que fica como Conta pendente até ser aprovada por um Coordenador ou pelo Admin (RF02). Não há confirmação de e-mail: a aprovação é o único passo.
**Release:** R1 · **Prioridade:** Alta

**RF01.1 — Formulário de cadastro.** O sistema deve pedir nome, e-mail, senha e a ciência do aviso de privacidade (RNF08.1), e criar a conta como Conta pendente.
- Dado que preencho nome, e-mail, uma senha com pelo menos 8 caracteres e marco a ciência do aviso de privacidade, quando envio, então a conta é criada como pendente e vejo a mensagem "Cadastro recebido. Você poderá entrar assim que a coordenação aprovar a sua conta."
- Dado que deixo de marcar a ciência do aviso, informo uma senha com menos de 8 caracteres ou um e-mail em formato inválido, quando envio, então o cadastro é rejeitado com mensagem específica para cada campo.

**RF01.2 — E-mail único.** O sistema deve garantir que cada e-mail pertença a uma única conta, pendente, ativa ou desativada, sem diferenciar maiúsculas e minúsculas nem espaços nas pontas.
- Dado que o e-mail ` Maria@Exemplo.com ` já pertence a uma conta em qualquer estado, quando envio o cadastro com `maria@exemplo.com`, então o cadastro é rejeitado com a mensagem "Já existe uma conta com este e-mail. Se ela foi desativada, fale com a coordenação."

---

#### RF02 — Aprovação de contas

**Descrição:** O sistema deve permitir que um Coordenador ou o Admin aprove ou recuse as Contas pendentes, avisando por e-mail os aprovadores e a pessoa cadastrada.
**Release:** R1 · **Prioridade:** Alta

**RF02.1 — Aviso de cadastro pendente.** O sistema deve enviar um e-mail aos Coordenadores e ao Admin a cada novo cadastro e listar as Contas pendentes numa tela própria, com nome, e-mail e data do cadastro.
- Dado um novo cadastro, quando ele é criado, então os Coordenadores e o Admin recebem um e-mail com o nome da pessoa e o link para a tela "Contas pendentes", onde ela aparece com nome, e-mail e data.

**RF02.2 — Aprovar.** O sistema deve tornar a conta aprovada uma conta de Membro e avisar a pessoa por e-mail.
- Dado uma Conta pendente, quando um Coordenador ou o Admin a aprova, então ela passa a ser de Membro, a pessoa recebe o e-mail "Sua conta foi aprovada" com o link de entrada, e a ação fica registrada (RF41).

**RF02.3 — Recusar.** O sistema deve excluir a conta recusada, liberando o e-mail, e enviar à pessoa um e-mail neutro.
- Dado uma Conta pendente, quando um Coordenador ou o Admin a recusa, então a conta é excluída, o e-mail fica livre para novo cadastro e a pessoa recebe um e-mail informando que o cadastro não foi aprovado e que pode procurar a coordenação, sem motivo detalhado.

**RF02.4 — Expiração.** O sistema deve excluir a Conta pendente sem decisão depois do prazo do Anexo A.
- Dado uma Conta pendente há mais de 30 dias sem aprovação nem recusa, quando o prazo vence, então a conta é excluída e o e-mail fica livre, sem envio de e-mail.

---

#### RF03 — Entrada e saída da conta

**Descrição:** O sistema deve permitir que a pessoa com conta ativa entre com e-mail e senha e saia da conta, protegendo o login contra tentativas repetidas.
**Release:** R1 · **Prioridade:** Alta

**RF03.1 — Entrar.** O sistema deve iniciar a sessão com e-mail e senha corretos de conta ativa, sem revelar se o e-mail existe quando a senha estiver errada.
- Dado e-mail e senha corretos de uma conta ativa, quando entro, então a sessão é iniciada (com a duração do Anexo A) e vou para a página inicial da área restrita; o e-mail é aceito com maiúsculas ou espaços nas pontas.
- Dado um e-mail inexistente ou uma senha errada, quando envio, então vejo a mensagem genérica "E-mail ou senha incorretos".

**RF03.2 — Conta pendente ou desativada.** O sistema deve informar o estado da conta, sem iniciar a sessão, apenas quando a senha estiver correta.
- Dado a senha correta de uma Conta pendente, quando entro, então vejo "Sua conta ainda aguarda aprovação da coordenação"; dado a senha correta de uma Conta desativada, então vejo "Conta desativada. Fale com a coordenação."; em nenhum dos casos a sessão é iniciada.

**RF03.3 — Bloqueio após tentativas malsucedidas.** O sistema deve bloquear novas tentativas na mesma conta após falhas consecutivas (Anexo A).
- Dado 5 tentativas malsucedidas consecutivas na mesma conta em 10 minutos, quando faço a 6ª, então as tentativas ficam bloqueadas por 10 minutos, mesmo com a senha correta.

**RF03.4 — Sair.** O sistema deve permitir encerrar a sessão e, a partir da R3, apagar o acervo offline do aparelho (RF35).
- Dado que estou logado, quando toco em "Sair", então a sessão termina, volto para a tela de entrada e, a partir da R3, o acervo guardado no aparelho é apagado.

---

#### RF04 — Recuperação de senha

**Descrição:** O sistema deve permitir que quem perdeu a senha defina uma nova por um link enviado ao e-mail da conta. Como o e-mail não é confirmado no cadastro, um e-mail digitado errado só é corrigido pelo Admin (RF05.2, L12).
**Release:** R1 · **Prioridade:** Alta

**RF04.1 — Solicitar.** O sistema deve enviar o link de redefinição ao e-mail informado, se houver conta ativa com ele, sem revelar se a conta existe, e limitar as solicitações (Anexo A).
- Dado que informo um e-mail, quando peço a redefinição, então a resposta é sempre "Se houver uma conta com este e-mail, enviaremos as instruções", exista ou não a conta.
- Dado 3 solicitações na última hora para o mesmo e-mail, quando peço a 4ª, então nenhum e-mail é enviado e a resposta é a mesma.

**RF04.2 — Redefinir pelo link.** O sistema deve permitir definir a nova senha por um link de uso único, válido por 1 hora, e encerrar as sessões ativas da conta.
- Dado um link válido, quando defino uma nova senha com pelo menos 8 caracteres, então a senha anterior deixa de valer e todas as sessões da conta são encerradas.
- Dado um link expirado ou já usado, quando tento redefinir, então a redefinição é recusada e posso pedir outro link.

---

#### RF05 — Dados da própria conta

**Descrição:** O sistema deve permitir que a pessoa altere o próprio nome e a própria senha. A troca de e-mail é feita pelo Admin.
**Release:** R1 · **Prioridade:** Alta

**RF05.1 — Alterar nome e senha.** O sistema deve permitir alterar o nome e, com a senha atual, a senha.
- Dado que estou logado, quando altero o meu nome, então o novo nome passa a valer no app; quando altero a senha informando a senha atual correta e uma nova com pelo menos 8 caracteres, então a nova senha vale e as minhas outras sessões são encerradas.

**RF05.2 — Troca de e-mail pelo Admin.** O sistema deve permitir que o Admin altere o e-mail de qualquer conta, respeitando a unicidade (RF01.2).
- Dado uma conta com e-mail digitado errado, quando o Admin corrige o e-mail, então a pessoa passa a entrar e a recuperar a senha com o novo e-mail, e a ação fica registrada (RF41).

---

#### RF06 — Papéis

**Descrição:** O sistema deve ter três papéis hierárquicos — Membro, Coordenador e Admin (RN12) — e permitir que só o Admin dê e retire o papel de Coordenador. O Admin é único e criado por comando na instalação.
**Release:** R1 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado uma conta de Membro ativa, quando o Admin lhe dá o papel de Coordenador, então ela passa a ter as permissões de Coordenador na próxima requisição; quando o Admin retira o papel, então ela volta a ser Membro, e a ação fica registrada (RF41).
- Dado que sou Coordenador, quando tento alterar o papel de qualquer conta, então a ação não está disponível e o servidor a recusa.
- Dado a instalação do sistema, quando o Admin é criado pelo comando de instalação, então não existe outro caminho no app para criar um segundo Admin.

---

#### RF07 — Desativação e reativação de contas

**Descrição:** O sistema deve permitir desativar a conta de quem saiu da pastoral, encerrando o acesso na hora, e reativá-la se a pessoa voltar. O e-mail continua preso à conta desativada.
**Release:** R1 · **Prioridade:** Alta

**RF07.1 — Desativar.** O sistema deve permitir que o Coordenador desative Membros e que o Admin desative Membros e Coordenadores, encerrando todas as sessões da conta.
- Dado uma conta de Membro ativa, quando um Coordenador a desativa, então todas as sessões dela terminam na hora e ela não consegue mais entrar (RF03.2).
- Dado que sou Coordenador, quando tento desativar outro Coordenador ou o Admin, então a ação não está disponível; o Admin não pode ser desativado por ninguém.

**RF07.2 — Reativar.** O sistema deve permitir reativar uma Conta desativada, com as mesmas regras de quem pode desativá-la.
- Dado uma Conta desativada de Membro, quando um Coordenador a reativa, então a pessoa volta a entrar com o mesmo e-mail e a mesma senha, sem novo cadastro.

---

#### RF08 — Exclusão da própria conta

**Descrição:** O sistema deve permitir que a pessoa exclua a própria conta, de forma imediata e definitiva, confirmando com a senha (LGPD). O nome de quem incluiu Músicas e Cifras continua no acervo e no histórico (RNF08.4).
**Release:** R1 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado que sou Membro ou Coordenador, quando confirmo a exclusão com a senha correta, então a conta é apagada na hora (nome, e-mail e senha), as sessões terminam, o e-mail fica livre para novo cadastro e os vínculos de Responsável da Equipe são desfeitos, sem excluir as Equipes.
- Dado Músicas ou Cifras incluídas por mim, quando a minha conta é excluída, então elas continuam no acervo e no Histórico de publicações com o meu nome como texto (RNF08.4).
- Dado que sou o Admin, quando procuro a exclusão da própria conta, então a opção não está disponível.

---

### Épico 2 — Escala mensal

#### RF09 — Cadastro de Equipes

**Descrição:** O sistema deve permitir que o Coordenador e o Admin mantenham a lista de Equipes — Ministérios, Duplas e Solistas — usada nas Células da Escala, evitando nomes duplicados (RN09).
**Release:** R1 · **Prioridade:** Alta

**RF09.1 — Ministério.** O sistema deve cadastrar o Ministério só pelo nome, único na lista, sem integrantes.
- Dado o nome "Estrela da Manhã", quando o cadastro, então ele passa a aparecer na escolha das Células; dado o nome "estrela da manha", quando tento cadastrá-lo de novo, então o sistema recusa e aponta o Ministério existente (RN09).

**RF09.2 — Dupla e Solista.** O sistema deve cadastrar a Dupla com dois Nomes de pessoa e o Solista com um, reaproveitando os nomes já usados e tratando a Dupla com os nomes em outra ordem como a mesma (RN09).
- Dado a Dupla "Lucas e Marina" cadastrada, quando informo "Marina" e "Lucas" numa Célula, então o sistema usa a Dupla existente, exibida como "Lucas e Marina", sem criar outra.
- Dado que digito "Lucas" e já existem os nomes "Lucas" e "Lucas Prado", quando o sistema sugere os nomes, então mostra os dois e, ao cadastrar um terceiro nome com o mesmo primeiro nome, pede o nome completo (RN09).

**RF09.3 — Renomear.** O sistema deve permitir renomear um Ministério, valendo o novo nome em todas as Escalas, inclusive as antigas.
- Dado o Ministério "Min. Renascer" escalado em meses anteriores, quando o renomeio para "Ministério Renascer", então o novo nome aparece em todas as Escalas e nos PDFs baixados daí em diante; Duplas e Solistas não são renomeados (com outros nomes, é outra Equipe).

**RF09.4 — Desativar e excluir.** O sistema deve permitir desativar uma Equipe, que deixa de aparecer na escolha das Células e continua nas Escalas antigas, e excluir só a Equipe que nunca foi escalada (RN10).
- Dado uma Equipe desativada, quando escolho a Equipe de uma Célula, então ela não aparece na lista, mas continua visível nas Escalas em que já foi escalada; quando a reativo, então volta a aparecer.
- Dado uma Equipe já escalada em alguma Escala, quando tento excluí-la, então a exclusão é recusada e o sistema oferece a desativação.

---

#### RF10 — Escala de partida

**Descrição:** O sistema deve permitir que o Admin digite, uma única vez, a Escala de partida (fevereiro/2027), na mesma tela de montagem, partindo de todas as Células vazias. Ela é a base da primeira Escala montada no app (março/2027) e não gera PDF.
**Release:** R1 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado que não há nenhuma Escala no sistema, quando o Admin cria a Escala de partida de fevereiro/2027, então a tela de montagem abre com os 4 fins de semana do mês (06–07/02, 13–14/02, 20–21/02 e 27–28/02) e a Escala fixa da semana com todas as Células vazias.
- Dado a Escala de partida preenchida, quando o Admin a confirma, então ela passa a ser a última Escala publicada, sem PDF, e a opção "Escala de partida" deixa de existir.

---

#### RF11 — Nova escala

**Descrição:** O sistema deve criar a Escala do mês seguinte à última Escala publicada como Escala em montagem, com as datas calculadas e as Células copiadas do mês anterior por posição do Fim de semana do mês (RN01 a RN03).
**Release:** R1 · **Prioridade:** Alta

**RF11.1 — Mês permitido.** O sistema deve oferecer "Nova escala" só para o mês seguinte ao da última Escala publicada, com no máximo uma Escala em montagem por vez (RN03).
- Dado que a última Escala publicada é a de março/2027 e não há Escala em montagem, quando toco em "Nova escala", então é criada a Escala de abril/2027; dado que já existe uma Escala em montagem, então "Nova escala" não está disponível e o sistema leva à Escala em montagem.

**RF11.2 — Datas dos fins de semana.** O sistema deve montar os Fins de semana do mês pela regra do domingo (RN01), com as datas e os horários padrão (Anexo A).
- Dado o mês de agosto/2027, quando a Escala é criada, então o 1º fim de semana é sábado 31/07 e domingo 01/08, e o mês tem 5 fins de semana.
- Dado qualquer mês, quando a Escala é criada, então cada sábado tem as Células de 07:30 e 18:30 e cada domingo, as de 08h, 10h, 18h e 20h.

**RF11.3 — Cópia por posição.** O sistema deve preencher as Células dos fins de semana 1 a 4 e a Escala fixa da semana com as Equipes da última Escala publicada, pela posição (RN02).
- Dado que na Escala de março/2027 o 2º sábado às 18:30 tem "Paulo e Sara", quando crio a Escala de abril/2027, então o 2º sábado às 18:30 de abril vem com "Paulo e Sara", e as 10 Células da Escala fixa da semana vêm iguais às de março.

**RF11.4 — 5º fim de semana e Células vazias.** O sistema deve deixar vazio e destacado o 5º fim de semana e as Células cuja Equipe copiada está desativada (RN02, RN04).
- Dado um mês com 5 fins de semana, quando a Escala é criada, então as 6 Células do 5º fim de semana ficam vazias e destacadas como "montagem livre".
- Dado que a Equipe copiada para uma Célula foi desativada, quando a Escala é criada, então a Célula fica vazia, com a indicação "Equipe desativada".

---

#### RF12 — Calendário litúrgico na Escala

**Descrição:** O sistema deve calcular, a partir da data da Páscoa e da tabela de Datas especiais, o Nome litúrgico de cada sábado e de cada domingo da Escala e avisar o Coordenador das Datas especiais do Período da Escala, perguntando se ele quer acrescentar Missas especiais (RN05 a RN07).
**Release:** R1 · **Prioridade:** Alta

**RF12.1 — Nome do domingo.** O sistema deve calcular o Nome litúrgico de cada domingo, em algarismos romanos e com os nomes próprios das solenidades, conforme a RN05.
- Dado a Escala de março/2027, quando ela é criada, então os domingos recebem "IV Domingo da Quaresma" (07/03), "V Domingo da Quaresma" (14/03), "Domingo de Ramos" (21/03) e "Domingo de Páscoa" (28/03).
- Dado o domingo 14/11/2027, quando o nome é calculado, então ele é "XXXIII Domingo do Tempo Comum"; dado o domingo 07/11/2027, então é "Todos os Santos" (transferida para o domingo, RN05).

**RF12.2 — Nome do sábado.** O sistema deve dar ao sábado o nome do domingo seguinte, salvo quando o próprio sábado é uma Data especial que dá nome (RN06).
- Dado o sábado 27/03/2027, quando o nome é calculado, então ele é "Sábado de Aleluia", e o domingo 28/03 é "Domingo de Páscoa"; dado o sábado 06/03/2027, então ele recebe "IV Domingo da Quaresma", o mesmo nome do domingo 07/03.

**RF12.3 — Edição do nome.** O sistema deve permitir que o Coordenador edite o nome de cada sábado e de cada domingo da Escala, separadamente, valendo só para aquela Escala.
- Dado o domingo 22/08/2027, quando o Coordenador troca o nome calculado por "Virgem Santa Maria, Rainha", então o novo nome aparece na Escala e no PDF, o sábado 21/08 não muda, e as Escalas dos anos seguintes continuam com o nome calculado.

**RF12.4 — Aviso de Datas especiais.** O sistema deve listar, ao criar a Escala, as Datas especiais de aviso que caem no Período da Escala (RN07) e perguntar, para cada uma, se o Coordenador quer acrescentar Missas especiais.
- Dado a Escala de março/2027, quando ela é criada, então o sistema avisa Quinta-feira Santa (25/03), Sexta-feira Santa (26/03), Vigília Pascal (27/03) e Domingo de Páscoa (28/03); ao responder "Sim", abre o cadastro de Missa especial com a data e a descrição preenchidas (RF15); ao responder "Não", nada é registrado.

---

#### RF13 — Datas especiais

**Descrição:** O sistema deve manter a tabela de Datas especiais usada pelo calendário (RF12): as móveis, ligadas à Páscoa, mantidas pelo Admin, e as fixas e avulsas, que também podem ser incluídas pelo Coordenador. Cada Data especial dá nome ao dia, dispara o aviso, ou as duas coisas (RN07). A tabela começa com a lista do Anexo A.
**Release:** R1 · **Prioridade:** Alta

**RF13.1 — Data fixa ou avulsa pelo Coordenador.** O sistema deve permitir que o Coordenador inclua, edite e exclua Datas especiais fixas (dia e mês, todo ano) e avulsas (uma data de um ano só), escolhendo se cada uma dá nome, dispara aviso ou as duas coisas.
- Dado que o Coordenador inclui a Data especial fixa "Virgem Santa Maria, Rainha", em 22/08, marcada só como "dá nome", quando a Escala de agosto de qualquer ano é criada e 22/08 cai num sábado ou domingo, então esse dia recebe o nome; quando 22/08 cai num dia útil, então nada muda.
- Dado uma Data especial avulsa em 14/03/2027 marcada como "aviso", quando a Escala de março/2027 é criada, então ela entra na lista do aviso (RF12.4); na Escala de março/2028, não aparece.

**RF13.2 — Datas móveis pelo Admin.** O sistema deve permitir que só o Admin mantenha as Datas especiais móveis, definidas pelo número de dias antes ou depois da Páscoa.
- Dado a Data especial móvel "Corpus Christi", definida como Páscoa + 60 dias, quando o ano é 2027, então ela cai em 27/05/2027; dado que sou Coordenador, quando abro a tabela, então vejo as datas móveis, mas não posso alterá-las.

---

#### RF14 — Montagem e trocas

**Descrição:** O sistema deve permitir que o Coordenador e o Admin escolham a Equipe de cada Célula da Escala, com sugestões de Equipes já cadastradas, mostrando o que mudou em relação ao mês anterior e protegendo contra a edição simultânea.
**Release:** R1 · **Prioridade:** Alta

**RF14.1 — Escolher a Equipe de uma Célula.** O sistema deve permitir trocar a Equipe de qualquer Célula escolhendo uma Equipe ativa da lista, com busca por parte do nome, ou cadastrando uma nova Dupla ou Solista na hora (RF09.2, RN09).
- Dado uma Célula copiada com "Pedro", quando digito "auro" e escolho "Aurora", então a Célula passa a "Aurora" e fica marcada como "trocada em relação ao mês anterior".
- Dado uma Célula, quando informo os nomes de uma Dupla que ainda não existe, então a Dupla é cadastrada e escolhida na mesma ação.

**RF14.2 — Edição simultânea.** O sistema deve recusar o salvamento feito sobre uma versão desatualizada da Escala e avisar quem salvou por último.
- Dado que os dois Coordenadores abriram a mesma Escala e o primeiro salvou uma troca, quando o segundo tenta salvar a sua, então o salvamento é recusado com "Esta Escala foi alterada por outra pessoa. Recarregue para ver a versão atual.", sem perder a troca do primeiro.

---

#### RF15 — Missas especiais

**Descrição:** O sistema deve permitir que o Coordenador e o Admin registrem Missas especiais no bloco próprio da Escala e substituam um horário de sábado ou domingo por um horário especial na própria Célula (RN08).
**Release:** R1 · **Prioridade:** Alta

**RF15.1 — Bloco de Missas especiais.** O sistema deve registrar cada Missa especial com descrição, data dentro do Período da Escala e um ou mais horários, cada um com a sua Equipe; o horário pode faltar (RN08).
- Dado a Escala de fevereiro/2028, quando registro "Quarta-feira de Cinzas" em 01/03/2028 com 08:00 – Lucas e Marina e 19:00 – Esperança, então ela é aceita, porque 01/03 está no Período da Escala de fevereiro (RN01), e o bloco mostra "01/03 – Quarta-feira de Cinzas: 08:00h – Lucas e Marina · 19:00h – Esperança".
- Dado a Escala de dezembro/2028, quando registro "Santa Maria, Mãe de Deus" em 01/01/2029, então ela é aceita (a data está no Período da Escala, RN01); dado "Sexta-feira Santa" sem horário, com a Equipe "Pedro e banda", então o bloco mostra "dd/mm – Sexta-feira Santa: Pedro e banda".

**RF15.2 — Substituição de horário no fim de semana.** O sistema deve permitir trocar o horário de uma Célula de sábado ou domingo por um horário especial, que passa a aparecer na própria Célula.
- Dado o sábado 27/03/2027, quando troco o horário da Célula das 18:30 por 20:00, com a Equipe "Aurora", então a Célula mostra "20:00h – Aurora" na tabela de sábados, e a Escala fixa da semana não muda.

---

#### RF16 — Rodapé da Escala

**Descrição:** O sistema deve manter o Rodapé da Escala — a frase fixa do Anexo A seguida de 1 a 3 contatos com nome e telefone —, definido pelo Coordenador na primeira Escala montada no app e mantido até ele mudá-lo. Cada Escala guarda o rodapé que valia quando foi publicada.
**Release:** R1 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado a primeira Escala montada no app, quando o Coordenador informa os contatos "Pedro (61) 9xxxx-xxxx" e "Carla (61) 9xxxx-xxxx", então o PDF mostra "Caso não possam comparecer à missa, por favor avisar: Pedro (61) 9xxxx-xxxx / Carla (61) 9xxxx-xxxx", e as Escalas seguintes já vêm com esses contatos.
- Dado uma Escala publicada, quando o Coordenador muda os contatos numa Escala posterior, então a Escala anterior continua com o rodapé antigo, inclusive nos PDFs baixados depois.
- Dado um telefone em formato inválido ou mais de 3 contatos, quando salvo, então o rodapé é recusado com mensagem específica.

---

#### RF17 — Publicação e PDF

**Descrição:** O sistema deve gerar, sob demanda e a partir dos dados da Escala, o PDF no layout usado hoje (RN11): uma prévia durante a montagem e o PDF oficial depois da publicação, que só é possível sem Célula vazia (RN04). Nenhum arquivo de PDF é guardado.
**Release:** R1 · **Prioridade:** Alta

**RF17.1 — Prévia do PDF.** O sistema deve gerar, para a Escala em montagem, uma prévia no layout final, com as Células vazias marcadas com "—" e a marca d'água "PRÉVIA".
- Dado uma Escala em montagem com Células vazias, quando peço a prévia, então recebo o PDF com "—" nas Células vazias e a marca d'água "PRÉVIA" em diagonal.

**RF17.2 — Publicar e baixar.** O sistema deve habilitar "Publicar e baixar PDF" só quando não houver Célula vazia, e então tornar a Escala publicada e entregar o PDF oficial.
- Dado uma Escala em montagem com ao menos uma Célula vazia, quando a abro, então "Publicar e baixar PDF" está desabilitado e o sistema aponta as Células vazias.
- Dado uma Escala sem Célula vazia, quando toco em "Publicar e baixar PDF", então ela passa a Escala publicada, o rodapé vigente é congelado nela (RF16) e o PDF é baixado.

**RF17.3 — Baixar e editar depois de publicada.** O sistema deve permitir baixar o PDF da Escala publicada a qualquer momento e editá-la, valendo sempre a versão atual.
- Dado uma Escala publicada, quando um Coordenador troca a Equipe de uma Célula e salva, então o próximo "Baixar PDF" já traz a troca; a edição continua sujeita à regra das Células vazias e fica registrada (RF41).

---

#### RF18 — Histórico de Escalas

**Descrição:** O sistema deve listar as Escalas do sistema, da mais recente para a mais antiga, com o estado de cada uma, e permitir abrir e baixar o PDF de qualquer Escala publicada. Só a Escala em montagem pode ser excluída.
**Release:** R1 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado que sou Coordenador ou Admin, quando abro "Escalas", então vejo a Escala em montagem (se houver) e as Escalas publicadas, com mês e estado, e posso baixar o PDF de qualquer Escala publicada.
- Dado a Escala em montagem, quando a excluo e confirmo, então ela some e "Nova escala" volta a estar disponível; dado uma Escala publicada, então a exclusão não está disponível.

---

#### RF19 — Consulta da Escala pelos Membros

**Descrição:** O sistema deve permitir que todo Membro veja as Escalas publicadas do mês atual e do mês seguinte e baixe o PDF delas. A Escala em montagem não é visível aos Membros.
**Release:** R3 · **Prioridade:** Média

**Critérios de aceite:**
- Dado que sou Membro, quando abro "Escala", então vejo a Escala publicada do mês atual, com as tabelas de sábados, domingos, a Escala fixa da semana e as Missas especiais, adaptadas ao celular, e posso baixar o PDF.
- Dado que a Escala do mês seguinte ainda está em montagem, quando procuro por ela, então ela não aparece.

---

#### RF20 — Responsável da Equipe

**Descrição:** O sistema deve permitir vincular uma ou mais contas de Membro como Responsáveis de cada Equipe, apontar ao Admin e aos Coordenadores as Equipes escaladas sem Responsável ativo, sem impedir a publicação, e permitir que o Responsável peça a desativação da sua Equipe (RN19).
**Release:** R4 · **Prioridade:** Média

**RF20.1 — Vincular o Responsável.** O sistema deve permitir que o Coordenador e o Admin vinculem e desvinculem contas de Membro ativas como Responsáveis de uma Equipe; no Solista e na Dupla, o vínculo é feito a partir do Nome de pessoa.
- Dado a Dupla "Paulo e Sara", quando o Coordenador vincula a conta da Sara ao nome "Sara", então a Sara passa a ser Responsável da Dupla e a ver as missas dela (RF37); o nome "Paulo" continua sem conta.

**RF20.2 — Aviso de Equipes sem Responsável.** O sistema deve mostrar ao Admin e aos Coordenadores um painel "Equipes sem Responsável" com as Equipes escaladas sem nenhum Responsável ativo, destacando-as nas Células, sem bloquear a publicação (RN19).
- Dado uma Escala em que a Dupla "Paulo e Sara" não tem nenhum Responsável, quando o Coordenador a abre, então vê o aviso "1 Equipe sem Responsável", a Célula destacada e o painel com a orientação "Peça a uma das duas pessoas que crie a conta"; "Publicar e baixar PDF" continua habilitado.
- Dado que o único Responsável de uma Equipe é desativado ou exclui a conta, quando o painel é aberto, então a Equipe passa a aparecer nele.

**RF20.3 — Pedido de desativação da Equipe.** O sistema deve permitir que o Responsável peça a desativação da sua Equipe e que o Coordenador ou o Admin aprove ou recuse o pedido.
- Dado que sou Responsável do Ministério "Caminhar", quando peço a sua desativação, então o pedido aparece para os Coordenadores e o Admin; se aprovado, o Ministério é desativado (RF09.4) e a aprovação fica registrada (RF41); se recusado, nada muda.

---

### Épico 3 — Música na Liturgia

Os requisitos deste épico pertencem à R2. A área pública é renderizada no servidor (ADR 0003) e pode ser lida sem conta. Os Artigos são escritos pelo Admin com auxílio de um agente de IA, editados no Django Admin e publicados só depois da revisão humana (ADR 0001); só o Admin cria, edita e muda o estado dos Artigos.

#### RF21 — Ciclo de vida do Artigo

**Descrição:** O sistema deve manter cada Artigo num dos estados Rascunho, Em revisão ou Publicado (RN13), publicar só com a revisão registrada e permitir correções e novas versões sem deixar texto não revisado na área pública.
**Release:** R2 · **Prioridade:** Alta

**RF21.1 — Enviar para revisão e Link de prévia.** O sistema deve gerar, na passagem de Rascunho para Em revisão, um Link de prévia difícil de adivinhar, que mostra o Artigo exatamente como ficará publicado e abre sem conta.
- Dado um Artigo em Rascunho, quando o Admin o envia para revisão, então é gerado um Link de prévia que qualquer pessoa com o link abre sem login, com o layout da área pública e a faixa "Prévia — texto em revisão".
- Dado um Link de prévia, quando o Artigo volta a Rascunho ou é publicado, então o link deixa de funcionar e mostra "Esta prévia não está mais disponível".

**RF21.2 — Publicar com revisão registrada.** O sistema deve publicar um Artigo Em revisão só com o nome do Revisor e a data da revisão preenchidos.
- Dado um Artigo Em revisão, quando o Admin tenta publicá-lo sem o nome do Revisor ou a data, então a publicação é recusada; com os dois preenchidos, o Artigo passa a Publicado, aparece na área pública com a nota "Texto revisado pela Pastoral da Música" e o nome do Revisor não é exibido.

**RF21.3 — Correção pequena.** O sistema deve permitir que o Admin corrija direto um Artigo Publicado, mostrando a data da atualização.
- Dado um Artigo Publicado com um erro de digitação, quando o Admin o corrige e salva como "correção pequena", então a página pública mostra o texto corrigido com "Atualizado em dd/mm/aaaa".

**RF21.4 — Nova versão em revisão.** O sistema deve permitir abrir uma nova versão de um Artigo Publicado, que passa por revisão com Link de prévia próprio enquanto a versão publicada continua no ar.
- Dado um Artigo Publicado, quando o Admin abre uma nova versão com mudança de conteúdo ou de Citação, então a área pública continua mostrando a versão publicada, o Link de prévia mostra a nova versão, e, ao publicar a nova versão com a revisão registrada, ela substitui a anterior com "Atualizado em dd/mm/aaaa".

**RF21.5 — Tirar do ar.** O sistema deve permitir que o Admin tire do ar um Artigo Publicado em que a revisão apontou erro grave, levando-o de volta a Rascunho.
- Dado um Artigo Publicado, quando o Admin o tira do ar, então ele volta a Rascunho, sai da lista e dos filtros, e o seu endereço passa a mostrar "Este texto não está disponível no momento", sem o conteúdo.

---

#### RF22 — Conteúdo e página do Artigo

**Descrição:** O sistema deve guardar em cada Artigo os campos do Anexo A e exibi-lo numa página pública própria, com endereço fixo, corpo em Markdown convertido para HTML com sanitização, imagem de capa e licença.
**Release:** R2 · **Prioridade:** Alta

**RF22.1 — Campos do Artigo.** O sistema deve exigir título, endereço (slug), resumo de até 200 caracteres e corpo, e aceitar imagem de capa, Partes da missa e Tempos litúrgicos (zero ou mais de cada).
- Dado um Artigo sem título, sem endereço, sem corpo ou com resumo maior que 200 caracteres, quando o Admin salva, então o Artigo é recusado com mensagem específica; dado um endereço já usado, então é recusado.
- Dado um Artigo Publicado, quando abro a sua página, então vejo título, data de publicação (e de atualização, se houver), autoria "Pastoral da Música – Paróquia São Sebastião", imagem de capa (ou a imagem padrão da paróquia), corpo, Partes da missa e Tempos litúrgicos como etiquetas, Referências e a licença CC BY-NC-SA 4.0.

**RF22.2 — Markdown seguro.** O sistema deve converter o corpo em Markdown para HTML, removendo qualquer HTML ou script que não seja permitido.
- Dado um corpo com `<script>alert(1)</script>` ou `<img onerror=...>`, quando o Artigo é exibido, então o script e o atributo não chegam à página.

**RF22.3 — Imagem de capa.** O sistema deve aceitar imagem de capa em JPEG, PNG ou WebP de até 2 MB, com texto alternativo obrigatório.
- Dado um arquivo de outro tipo, maior que 2 MB ou sem texto alternativo, quando o Admin o envia, então o envio é recusado com mensagem específica.

---

#### RF23 — Documentos e Citações

**Descrição:** O sistema deve manter os Documentos citados pelos Artigos e as Citações de cada Artigo, com o link para a fonte oficial, e uma página pública de Documentos.
**Release:** R2 · **Prioridade:** Alta

**RF23.1 — Citações e Referências.** O sistema deve registrar cada Citação com o Documento, o trecho e o link (o da página exata ou, na falta dele, o do Documento), exibindo uma marca numerada no texto e a seção "Referências" no fim do Artigo.
- Dado um Artigo com a Citação "IGMR 47–48", quando a página é exibida, então o texto mostra a marca [1] no ponto da citação e a seção "Referências" mostra "1. Instrução Geral do Missal Romano, 47–48", com link para a fonte oficial, que abre em nova aba.

**RF23.2 — Página de Documentos.** O sistema deve exibir uma página pública com os Documentos (nome, autor e link oficial) e, para cada um, os Artigos Publicados que o citam.
- Dado o Documento IGMR citado por dois Artigos Publicados e por um em Rascunho, quando abro a página de Documentos, então vejo a IGMR com o link oficial e só os dois Artigos Publicados.

---

#### RF24 — Navegação pública

**Descrição:** O sistema deve oferecer uma página inicial pública com o Tempo litúrgico atual e o Artigo Publicado mais recente, a lista de Artigos e os filtros por Parte da missa e por Tempo litúrgico. Não há busca textual na R2.
**Release:** R2 · **Prioridade:** Alta

**RF24.1 — Página inicial e Tempo litúrgico atual.** O sistema deve mostrar, em toda página pública, o Tempo litúrgico do dia, com o nome e a cor (RN14), e, na página inicial, o Artigo Publicado mais recente, inteiro, qualquer que seja o tempo dele.
- Dado o dia 15/03/2027 e o Artigo Publicado mais recente classificado como Natal, quando abro a página inicial, então vejo "Quaresma" em roxo e, abaixo, esse Artigo inteiro.
- Dado o dia 25/03/2027 (Quinta-feira Santa), quando abro a página inicial, então vejo "Tríduo Pascal" em branco; no dia 26/03/2027 (Sexta-feira da Paixão), em vermelho (RN14).

**RF24.2 — Lista e filtros.** O sistema deve listar os Artigos Publicados, do mais recente para o mais antigo, com filtros combináveis por Parte da missa e por Tempo litúrgico.
- Dado os filtros "Comunhão" e "Páscoa", quando os aplico, então vejo só os Artigos Publicados com as duas classificações; sem resultado, vejo "Nenhum texto com esses filtros ainda".

---

#### RF25 — Prévia de links no WhatsApp

**Descrição:** O sistema deve entregar, no HTML de cada página pública, as marcações Open Graph para que o link compartilhado mostre título, resumo e imagem.
**Release:** R2 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado o link de um Artigo Publicado, quando ele é colado no WhatsApp, então a prévia mostra o título, o resumo e a imagem de capa (ou a imagem padrão), sem execução de JavaScript.
- Dado um Link de prévia (RF21.1), quando ele é compartilhado, então as marcações impedem a indexação por buscadores e a prévia não mostra a imagem de capa.

---

#### RF26 — Contador de visitas e consentimento

**Descrição:** O sistema deve contar as leituras de cada Artigo e, para quem aceitar o cookie de visitas, os visitantes únicos, sem guardar o IP e sem ferramentas de terceiros, e mostrar os números ao Admin e aos Coordenadores (RN21).
**Release:** R2 · **Prioridade:** Alta

**RF26.1 — Banner de consentimento.** O sistema deve mostrar na área pública, na primeira visita, um banner com "Aceitar" e "Recusar" do mesmo tamanho e destaque, e só gravar o cookie de visitas depois de "Aceitar".
- Dado a primeira visita, quando escolho "Recusar", então nenhum cookie de visitas é gravado, a escolha é lembrada e o banner não volta; o link "Privacidade e cookies", no rodapé de toda página pública, permite mudar a escolha.

**RF26.2 — Contagem.** O sistema deve contar cada leitura de Artigo e, com o cookie aceito, o visitante único e a origem do acesso (RN21).
- Dado que abro um Artigo com o cookie recusado, quando a página carrega, então a leitura é contada, sem visitante único; dado o cookie aceito, então a leitura e o visitante único do dia são contados, e a origem é registrada pelo domínio de referência ou, sem ele, como "direto".

**RF26.3 — Relatório de visitas.** O sistema deve mostrar ao Admin e aos Coordenadores, na área restrita, as leituras e os visitantes únicos por Artigo e por mês, e as origens mais frequentes.
- Dado que sou Coordenador, quando abro "Visitas", então vejo, para o mês escolhido, cada Artigo com leituras e visitantes únicos, em ordem decrescente de leituras, e as origens; dado que sou Membro, então a tela não está disponível.

---

### Épico 4 — Biblioteca de músicas

Os requisitos deste épico pertencem à R3. A Biblioteca é restrita aos Membros (inclusive Coordenadores e Admin). A publicação é imediata e a moderação é feita depois, com apoio do Histórico de publicações.

#### RF27 — Cadastro de Música

**Descrição:** O sistema deve permitir que qualquer Membro cadastre uma Música com os campos do Anexo A, com ou sem Cifra (RN22), avisando quando já existir uma Música de título parecido.
**Release:** R3 · **Prioridade:** Média

**RF27.1 — Campos da Música.** O sistema deve exigir título, ao menos uma Parte da missa e a letra (quando a Música for cadastrada sem Cifra), e aceitar autor, Tempos litúrgicos, Eventos e links de gravação do YouTube e do Spotify.
- Dado título, Parte da missa "Entrada" e a letra, sem Cifra, quando envio, então a Música é publicada na hora, com "incluída por <meu nome>" e a data; nenhum Tempo litúrgico marcado significa "qualquer tempo".
- Dado um link de gravação que não seja do YouTube ou do Spotify, ou uma Música sem Parte da missa, quando envio, então o cadastro é recusado com mensagem específica.

**RF27.2 — Aviso de título parecido.** O sistema deve mostrar, enquanto o título é digitado, as Músicas com título parecido (RN20) e oferecer "adicionar uma Cifra a esta Música", sem bloquear o cadastro.
- Dado a Música "Segura na Mão de Deus" no acervo, quando digito "segura na mao de deus", então vejo a Música existente com o botão "Adicionar uma Cifra a esta Música"; se eu continuar o cadastro, a nova Música é criada.

**RF27.3 — Música sem Cifra.** O sistema deve mostrar, no lugar da Cifra de uma Música sem Cifra, a letra, a mensagem "Esta música ainda não tem nenhuma cifra. Deseja enviar a cifra?" e o botão que abre o cadastro de Cifra daquela Música (RF28).
- Dado uma Música sem Cifra, quando a abro, então vejo a letra, a mensagem e o botão "Enviar cifra"; ao tocá-lo, abre o cadastro de Cifra já ligado a essa Música.

---

#### RF28 — Cadastro de Cifra

**Descrição:** O sistema deve permitir que qualquer Membro acrescente uma Cifra a uma Música, de preferência importando-a por um link de site de cifras, com um importador único para todos os sites (RN15). Quando o site bloquear a importação, a pessoa copia a página e cola no app, que extrai só a cifra. A Cifra é convertida para ChordPro e conferida numa prévia antes de salvar.
**Release:** R3 · **Prioridade:** Média

**RF28.1 — Importação por link.** O sistema deve buscar a página do link informado, extrair o bloco da cifra, o tom e o título, convertê-los para ChordPro e mostrar a prévia (RN15).
- Dado o link de uma cifra num site que permite o acesso, quando o envio, então em até 15 segundos vejo a prévia com os acordes sobre a letra, o tom detectado e o link guardado como fonte da Cifra.
- Dado um link que não é `http` ou `https`, que aponta para endereço interno ou que não contém nenhum bloco de cifra, quando o envio, então a importação é recusada com mensagem específica, sem acessar endereços internos (RNF05).

**RF28.2 — Copiar e colar quando o site bloquear.** O sistema deve, quando o site recusar o acesso, explicar o motivo e oferecer o campo para colar o conteúdo da página inteira, de onde extrai só a cifra pela mesma regra (RN15).
- Dado um site que responde com bloqueio (por exemplo, erro 403 ou verificação anti-robô), quando envio o link, então vejo "Este site não permite importação automática. Copie o conteúdo da página e cole aqui.", com o passo a passo (RF28.4); ao colar a página inteira, com menus e anúncios, vejo a prévia só com a cifra.

**RF28.3 — Prévia, correção e salvamento.** O sistema deve permitir conferir e corrigir na prévia o texto da cifra, o tom e o rótulo da versão (opcional) antes de salvar.
- Dado a prévia com um acorde desalinhado da letra, quando corrijo o alinhamento no texto e salvo, então a Cifra é guardada em ChordPro, ligada à Música, com o tom, o rótulo, o link de origem e "enviada por <meu nome>".

**RF28.4 — Tutorial de envio.** O sistema deve exibir, na tela de nova Cifra, um passo a passo das duas formas de envio (pelo link e copiando a página), com instruções separadas para computador e para celular, e um aviso de que o app do Cifra Club não permite copiar o texto.
- Dado a tela de nova Cifra, quando toco em "Como enviar uma cifra?", então vejo os passos: (1) pelo link: copiar o endereço da cifra no navegador e colar; (2) copiando a página no computador: Ctrl+A, Ctrl+C e Ctrl+V no campo do app; (3) no celular: segurar o dedo sobre o texto, "Selecionar tudo" (no iPhone, arrastar as alças até o fim da cifra), copiar e colar; (4) conferir a prévia antes de salvar.

---

#### RF29 — Leitura da Cifra

**Descrição:** O sistema deve exibir a Cifra com os acordes sobre a letra, legível no celular durante o ensaio e a missa, com transposição, simplificação e ajuste do tamanho da letra, sem alterar a Cifra guardada. O aparelho lembra o tom, a simplificação e o tamanho escolhidos em cada Cifra.
**Release:** R3 · **Prioridade:** Média

**RF29.1 — Transposição.** O sistema deve transpor a Cifra com os botões +½ e −½ tom e com a escolha direta do tom, usando sustenidos ou bemóis conforme o tom de destino (RN17).
- Dado uma Cifra em G, quando toco duas vezes em −½, então todos os acordes descem um tom (G vira F) e a grafia passa a usar bemóis (Bb, não A#); quando escolho "D" na lista de tons, então a Cifra é exibida em D.

**RF29.2 — Simplificação.** O sistema deve oferecer um botão de ligar e desligar que simplifica os acordes no mesmo tom, conforme a RN16, combinável com a transposição.
- Dado os acordes "C7M  Am7  D7(9)  G/B  Bm7(b5)  B°", quando ligo "Simplificar", então vejo "C  Am  D  G  Bm  B°"; quando desligo, então volto aos acordes originais.

**RF29.3 — Tamanho da letra e preferências no aparelho.** O sistema deve permitir aumentar e diminuir o tamanho da letra e lembrar, por Cifra e no aparelho, o tom, a simplificação e o tamanho escolhidos.
- Dado que deixei uma Cifra em D, simplificada e com letra maior, quando a reabro no mesmo aparelho, então ela abre em D, simplificada e com o mesmo tamanho; em outro aparelho, abre no tom original.

---

#### RF30 — Busca e filtros da Biblioteca

**Descrição:** O sistema deve permitir buscar Músicas por título, letra e autor, ignorando acentos, maiúsculas e plurais (RN20), e filtrar por Parte da missa, Tempo litúrgico e Evento, de forma combinável com a busca.
**Release:** R3 · **Prioridade:** Média

**Critérios de aceite:**
- Dado a Música "Os Cristãos Tinham Tudo em Comum", quando busco "cristao", então ela aparece; dado um trecho da letra, então as Músicas que o contêm aparecem.
- Dado os filtros "Comunhão" e "Páscoa", quando os aplico com a busca "pão", então vejo só as Músicas que atendem aos três, incluindo as de "qualquer tempo"; sem resultado, vejo "Nenhuma música encontrada" e o botão "Cadastrar música".

---

#### RF31 — Edição e moderação do acervo

**Descrição:** O sistema deve permitir a edição e a moderação das Músicas e Cifras conforme os papéis: quem incluiu edita o que incluiu; o Coordenador e o Admin editam, ocultam e restauram qualquer item; só o Admin apaga de vez.
**Release:** R3 · **Prioridade:** Média

**RF31.1 — Edição.** O sistema deve permitir que os dados de uma Música sejam editados por quem a incluiu, pelos Coordenadores e pelo Admin, e uma Cifra, pelo seu autor, pelos Coordenadores e pelo Admin.
- Dado uma Cifra enviada por outro Membro, quando tento editá-la sendo Membro, então a edição não está disponível e o servidor a recusa; sendo Coordenador, então consigo editá-la e a alteração entra no Histórico de publicações.

**RF31.2 — Ocultar e restaurar.** O sistema deve permitir que os Coordenadores e o Admin ocultem uma Música ou Cifra, que deixa de aparecer no acervo, na busca, nas Favoritas e nas Sugestões, e a restaurem depois.
- Dado uma Cifra errada, quando um Coordenador a oculta, então ela some do acervo para os Membros e aparece na lista "Itens ocultos" dos Coordenadores e do Admin; quando restaurada, volta como estava.

**RF31.3 — Apagar de vez.** O sistema deve permitir que só o Admin apague de vez uma Música ou Cifra oculta.
- Dado uma Música oculta, quando o Admin a apaga de vez e confirma, então ela e as suas Cifras deixam de existir, e o Histórico de publicações registra a exclusão.

---

#### RF32 — Histórico de publicações

**Descrição:** O sistema deve registrar quem incluiu, alterou, ocultou, restaurou ou apagou cada Música e cada Cifra, e quando, e mostrar o histórico aos Coordenadores e ao Admin, com filtro por pessoa e por período.
**Release:** R3 · **Prioridade:** Média

**Critérios de aceite:**
- Dado que um Membro alterou a letra de uma Música, quando um Coordenador abre o Histórico de publicações, então vê a Música, a ação "alterou", o nome do Membro, a data e a hora.
- Dado que sou Membro, quando procuro o Histórico de publicações, então a tela não está disponível.

---

#### RF33 — Link da Música para o Artigo

**Descrição:** O sistema deve mostrar, na página de cada Música, links para os Artigos Publicados da Música na Liturgia classificados com as mesmas Partes da missa.
**Release:** R3 · **Prioridade:** Média

**Critérios de aceite:**
- Dado uma Música classificada como "Ofertório" e um Artigo Publicado sobre o ofertório, quando abro a Música, então vejo "Entenda o canto do ofertório" com o link para o Artigo, que abre na área pública; sem Artigo da Parte, o link não aparece.

---

#### RF34 — Favoritas

**Descrição:** O sistema deve permitir que cada Membro marque e desmarque Músicas como Favoritas e as veja numa aba própria. A Favorita marca a Música, não uma Cifra, e só a própria pessoa vê as suas.
**Release:** R3 · **Prioridade:** Média

**Critérios de aceite:**
- Dado uma Música, quando toco no coração, então ela entra na aba "Favoritas", em ordem alfabética; quando toco de novo, então ela sai.
- Dado uma Favorita ocultada pela moderação (RF31.2), quando abro a aba, então ela não aparece; se for restaurada, então volta a aparecer.
- Dado que estou sem internet, quando abro a aba "Favoritas", então ela funciona com o acervo offline (RF35).

---

#### RF35 — Leitura offline

**Descrição:** O sistema deve guardar no aparelho do Membro logado o acervo inteiro em texto (Músicas, Cifras e Favoritas), atualizado sempre que houver conexão, para leitura sem internet. Os links de gravação não funcionam offline. O acervo é apagado ao sair da conta.
**Release:** R3 · **Prioridade:** Média

**Critérios de aceite:**
- Dado que abri o app com internet ao menos uma vez depois do login, quando fico sem conexão, então consigo buscar, abrir, transpor e simplificar qualquer Cifra do acervo, e vejo a indicação "Sem conexão — acervo atualizado em dd/mm às hh:mm".
- Dado que estou offline, quando tento cadastrar ou editar Música ou Cifra, então a ação fica indisponível com a mensagem "Disponível só com internet".
- Dado que saio da conta (RF03.4), quando reabro o app sem login, então nenhuma Música ou Cifra fica acessível no aparelho.

---

### Épico 5 — Visão do músico

Os requisitos deste épico pertencem à R4.

#### RF36 — Sugestões para a missa

**Descrição:** O sistema deve sugerir, para uma data escolhida, as Músicas da Biblioteca por Parte da missa, filtradas pelo Tempo litúrgico da data (RN18). É só uma consulta: não registra o que a Equipe vai tocar.
**Release:** R4 · **Prioridade:** Média

**Critérios de aceite:**
- Dado que abro "Sugestões para a missa", quando a tela carrega, então a data já vem com o próximo domingo e vejo o Tempo litúrgico dessa data com a sua cor.
- Dado a data 21/03/2027 (Quaresma), quando consulto, então vejo, para cada Parte da missa, primeiro as Músicas classificadas como Quaresma e depois as de "qualquer tempo", em ordem alfabética, sem as Músicas ocultas; uma Parte sem Músicas mostra "Nenhuma música para esta parte ainda".

---

#### RF37 — Minhas missas

**Descrição:** O sistema deve mostrar ao Responsável da Equipe as próximas missas das suas Equipes nas Escalas publicadas do mês atual e do mês seguinte, incluindo as Missas especiais, em ordem de data.
**Release:** R4 · **Prioridade:** Média

**Critérios de aceite:**
- Dado que sou Responsável de "Aurora" e de "Pedro", quando abro "Minhas missas", então vejo as missas futuras das duas Equipes, com data, dia da semana, horário, Equipe e, quando houver, o Nome litúrgico ou a descrição da Missa especial; as missas que já passaram não aparecem.
- Dado que a Equipe está na Escala fixa da semana (por exemplo, segunda-feira às 19:00), quando abro a lista, então vejo cada segunda-feira futura do Período da Escala às 19:00.
- Dado que não sou Responsável de nenhuma Equipe, quando abro "Minhas missas", então vejo "Você ainda não é Responsável de nenhuma Equipe. Fale com a coordenação."

---

#### RF38 — Avisar falta

**Descrição:** O sistema deve oferecer, em cada missa futura de "Minhas missas", o botão "Avisar falta", que abre o WhatsApp com uma mensagem pronta para um contato do Rodapé da Escala daquela missa. Nada é registrado no app.
**Release:** R4 · **Prioridade:** Média

**Critérios de aceite:**
- Dado a missa de sábado 06/03 às 18:30 da Equipe "Aurora" e um rodapé com um contato, quando toco em "Avisar falta", então o WhatsApp abre para esse contato com a mensagem "Olá, Pedro! A Equipe Aurora não poderá tocar na missa de sábado, 06/03, às 18:30. — <meu nome>".
- Dado um rodapé com dois ou três contatos, quando toco em "Avisar falta", então escolho o contato antes de o WhatsApp abrir.
- Dado que avisei a falta, quando volto ao app, então a Escala continua igual: a falta não é registrada (RI08).

---

### Transversal

#### RF39 — PWA e identidade visual

**Descrição:** O sistema deve ser uma PWA instalável no Android e no iOS, com layout para celular a partir de 360 px, só tema claro e identidade visual coesa, com cores tiradas do logo da paróquia (vermelho, laranja e verde). O nome do produto e o ícone são definidos antes da R3.
**Release:** R1 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado o app aberto no Chrome do Android ou no Safari do iOS, quando escolho instalar (ou "Adicionar à Tela de Início"), então ele aparece na tela inicial com ícone e nome e abre sem a barra do navegador.
- Dado o guia de estilo do projeto, quando comparo todas as telas da área pública e da área restrita, então elas usam a mesma paleta, tipografia e espaçamento, e todas funcionam em 360 px sem rolagem horizontal (exceto as tabelas da Escala, que rolam dentro do próprio quadro).

---

#### RF40 — Backup diário

**Descrição:** O sistema deve fazer um backup diário do banco, criptografado antes de sair do servidor, guardado no Google Drive da conta do projeto pelo prazo do Anexo A, e avisar o Admin quando o backup falhar.
**Release:** R1 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado um dia de operação, quando o horário do backup chega, então um `pg_dump` criptografado é enviado ao Google Drive do projeto, e os backups com mais de 30 dias são apagados.
- Dado que o backup falhou (sem espaço, sem rede ou credencial inválida), quando a falha ocorre, então o Admin recebe um e-mail com o motivo (RF42).
- Dado o teste mensal de restore (RNF02), quando o backup mais recente é restaurado num banco limpo, então o sistema sobe com as Escalas, as contas e o acervo, e o resultado é anotado no checklist de operação.

---

#### RF41 — Registro de ações administrativas

**Descrição:** O sistema deve registrar quem fez, quando e o quê nas ações sobre contas e Escalas — aprovação, recusa, desativação, reativação, troca de papel, troca de e-mail, publicação e edição de Escala publicada e aprovação de pedido de desativação de Equipe — e mostrar o registro só ao Admin.
**Release:** R1 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado que um Coordenador trocou a Equipe de uma Célula numa Escala publicada, quando o Admin abre o registro, então vê o Coordenador, a data e a hora, a Escala, a Célula e as Equipes antes e depois.
- Dado que sou Coordenador, quando procuro o registro de ações, então ele não está disponível.

---

#### RF42 — Monitoramento e alertas

**Descrição:** O sistema deve avisar o Admin por e-mail a cada erro interno do servidor e a cada falha de backup, e ser vigiado por um monitor externo gratuito de disponibilidade.
**Release:** R1 · **Prioridade:** Alta

**Critérios de aceite:**
- Dado um erro 500 em produção, quando ele ocorre, então o Admin recebe um e-mail com a página e o erro, sem senhas nem dados de formulário.
- Dado que o site fica fora do ar, quando o monitor externo detecta, então o Admin recebe o aviso do monitor.

---

### Backlog

#### RF43 — Falta registrada no app

**Descrição:** O sistema deve permitir que o Responsável registre a falta da sua Equipe no app, avisando os Coordenadores e marcando a Célula como "a substituir".
**Release:** Backlog · **Prioridade:** Baixa

**Critérios de aceite:**
- Dado uma missa futura da minha Equipe, quando registro a falta, então os Coordenadores são avisados e a Célula fica marcada como "a substituir" até receber outra Equipe.

---

#### RF44 — Compartilhar a cifra para o app no Android

**Descrição:** O sistema deve aparecer no menu "Compartilhar" do Android quando a PWA estiver instalada, abrindo "Nova cifra" com o link compartilhado já preenchido (RF28.1). O iOS não oferece esse recurso a PWAs.
**Release:** Backlog · **Prioridade:** Baixa

**Critérios de aceite:**
- Dado a PWA instalada no Android e uma cifra aberta no navegador, quando toco em "Compartilhar" e escolho o app, então "Nova cifra" abre com o link preenchido, pedindo a escolha da Música.

---

#### RF45 — Rolagem automática da Cifra

**Descrição:** O sistema deve rolar a Cifra automaticamente, com velocidade ajustável, para leitura durante a execução.
**Release:** Backlog · **Prioridade:** Baixa

**Critérios de aceite:**
- Dado uma Cifra aberta, quando ligo a rolagem automática, então a tela rola na velocidade escolhida e para ao toque.

---

#### RF46 — Listas pessoais de Músicas

**Descrição:** O sistema deve permitir que cada Membro organize Músicas em listas pessoais nomeadas, além das Favoritas. Fica no Backlog para não virar um repertório disfarçado.
**Release:** Backlog · **Prioridade:** Baixa

**Critérios de aceite:**
- Dado que crio a lista "Ensaio de sábado", quando adiciono Músicas a ela, então só eu vejo a lista e as Músicas nela.

---

## 3. Requisitos Não Funcionais

Os requisitos não funcionais detalham as faixas de qualidade do Documento de Visão (Seção 7). Os valores foram calibrados para serem verificáveis e alcançáveis por uma pessoa só, no prazo de 12/02/2027.

#### RNF01 — Desempenho

Páginas e API devem responder em até **2 segundos** em pelo menos 95% das requisições (p95), com até **100 usuários simultâneos**, medido do lado do servidor. O PDF da Escala deve ser gerado em até **10 segundos**, e a importação de Cifra por link deve terminar (com sucesso ou com a mensagem de bloqueio) em até **15 segundos**.

**Justificativa:** o público é local (cerca de 60 pessoas no grupo da pastoral e a comunidade da paróquia), e a VM gratuita tem poucos recursos; 100 usuários dão folga sobre o uso real.

---

#### RNF02 — Disponibilidade e recuperação

O sistema deve estar disponível pelo menos **95% do tempo**, no melhor esforço. O backup é diário (**RPO de 24 horas**), guardado por **30 dias**, e o restore é testado **uma vez por mês** num banco limpo, com o resultado anotado no checklist de operação (RF40). A falha de um serviço externo (e-mail, site de cifras) não pode derrubar o restante do app.

**Justificativa:** perder o histórico de Escalas quebra a cópia do mês seguinte (Visão 11.4); um sistema mantido por uma pessoa só precisa de recuperação testada, não só de backup.

---

#### RNF03 — Usabilidade

- **RNF03.1 Escala (meta principal):** do toque em "Nova escala" ao PDF publicado em até **3 minutos** num mês com até 5 trocas, e em até **5 minutos** num mês com 5º fim de semana, medido cronometrando um Coordenador numa sessão de teste.
- **RNF03.2 Celular:** toda tela funciona a partir de **360 px** de largura.
- **RNF03.3 Área pública:** um Artigo abre direto do link do WhatsApp, sem login e sem passos intermediários além do banner de cookies na primeira visita.

**Justificativa:** se a montagem não for mais rápida que no Word ou no Excel, a Coordenação não adota o app (Visão 11.4).

---

#### RNF04 — Acessibilidade

O sistema deve cumprir o contraste do **WCAG 2.1 nível AA**, usar texto de no mínimo **16 px** no corpo, áreas de toque de no mínimo **44 × 44 px**, texto alternativo em todas as imagens e continuar funcional com o zoom do navegador em **200%**. Toda ação deve ser possível pelo teclado no computador.

**Justificativa:** os leitores da área pública são de todas as idades e têm pouca familiaridade com tecnologia; os músicos leem Cifras no celular durante a missa.

---

#### RNF05 — Segurança

- Senhas guardadas só como hash (algoritmo padrão do Django), nunca em texto plano.
- Toda comunicação por **HTTPS**; sessão em cookie **HttpOnly**, `Secure` e `SameSite`, com proteção contra CSRF.
- Limites de requisição por IP no cadastro, no login e na recuperação de senha (Anexo A).
- Corpo dos Artigos convertido de Markdown com sanitização (RF22.2); entradas tratadas contra XSS e injeção de SQL (ORM ou consultas parametrizadas).
- Link de prévia e links de redefinição de senha com token aleatório imprevisível; os de redefinição, de uso único e com validade.
- Importação de Cifra (RF28.1) protegida contra **SSRF**: só `http` e `https`, sem endereços internos, de loopback ou de rede privada, com tempo limite, limite de tamanho da resposta e de redirecionamentos (Anexo A).
- Porta do banco fechada para a internet; nenhum arquivo restrito acessível por link público; as permissões são conferidas no servidor em toda requisição, não só escondidas na interface.
- Nenhum achado crítico ou alto em aberto no bandit, no pip-audit, no Semgrep e na auditoria de dependências do frontend.
- Nenhum dado pessoal (nomes, e-mails, telefones, escalas reais) no repositório público.

**Justificativa:** o repositório é público e o app guarda dados pessoais; esse é o conjunto mínimo de boas práticas viável para um projeto solo.

---

#### RNF06 — Portabilidade e compatibilidade

O sistema deve funcionar nas **duas versões mais recentes** do Chrome (Android e computador), do Safari (iOS e Mac), do Firefox e do Edge, e ser instalável como PWA no Android e no iOS (manifest válido e service worker registrado). A área pública deve funcionar mesmo com o JavaScript desativado, com exceção do banner de cookies.

**Justificativa:** decorre da entrega como PWA (Visão 9.2) e da renderização da área pública no servidor (ADR 0003).

---

#### RNF07 — Manutenibilidade

O código deve cumprir as metas abaixo, conferidas no pipeline de integração contínua, que recusa a mudança que não as cumprir:

| Métrica | Meta | Release |
|---|---|---|
| Cobertura de linhas do backend | **≥ 70%** | R1 |
| Cobertura de linhas do frontend | **≥ 70%** | R1 |
| Teste de ponta a ponta do fluxo "Nova escala → Publicar e baixar PDF" | **passando** | R1 |
| Testes de propriedade do calendário litúrgico (Páscoa, Datas especiais móveis e Nomes litúrgicos), comparados com tabelas conhecidas de vários anos | **passando** | R1 |
| Achados críticos ou altos de segurança (RNF05) | **0 em aberto** | R1 |
| Escore de mutação nos módulos críticos | **≥ 50%** | Backlog (depois do lançamento) |
| Teste de sabotagem (um defeito proposital em cada módulo crítico faz a suíte falhar) | **100% dos módulos críticos** | Backlog (depois do lançamento) |

Os módulos críticos são: contas e permissões, montagem da Escala (cópia por posição, Células e Missas especiais), calendário litúrgico, geração do PDF, ciclo de vida do Artigo, importação de Cifra, transposição e simplificação. O código é escrito com TDD. O backend separa esses módulos em apps Django distintos (contas, escala, calendário, música na liturgia, biblioteca), de modo que uma mudança na regra do calendário exija alteração só no módulo do calendário.

**Justificativa:** a mutação e a sabotagem medem se os testes realmente detectam defeitos, mas competiriam com a R1 e a R2 no prazo de 8 semanas; entram depois do lançamento.

---

#### RNF08 — Privacidade e proteção de dados pessoais

O sistema deve tratar como dados pessoais, conforme a LGPD: o nome e o e-mail das contas; os Nomes de pessoa das Duplas e dos Solistas; os telefones do Rodapé da Escala; o nome de quem incluiu Músicas e Cifras; e o identificador do cookie de visitas.

- **RNF08.1 Aviso de privacidade:** mostrado no cadastro, com ciência obrigatória, e publicado numa página própria. Informa as finalidades (organização da pastoral, Escala, Biblioteca e contagem de visitas), a base legal de legítimo interesse para os nomes e telefones da Escala, que o nome de quem incluiu Músicas e Cifras continua no acervo depois da exclusão da conta (RNF08.4), o uso do cookie de visitas e o e-mail de contato do projeto. O responsável indicado é o desenvolvedor.
- **RNF08.2 Dados de terceiros:** os Nomes de pessoa e os telefones do rodapé só aparecem na área restrita e no PDF da Escala, nunca na área pública. Quem pedir a remoção, pelo e-mail de contato, é atendido pelo Admin.
- **RNF08.3 Retenção:** a Conta pendente sem decisão é excluída em 30 dias (RF02.4); os backups ficam guardados por 30 dias (RF40); os registros de visitas guardam só contagens agregadas por Artigo, dia e origem, sem IP; a marca temporária do visitante único (RN21) é apagada no dia seguinte.
- **RNF08.4 Exclusão:** a conta excluída (RF08) tem o e-mail e a senha apagados na hora; o nome continua como texto nas Músicas, nas Cifras e no Histórico de publicações, como informado no aviso; a pedido da pessoa, o Admin troca esse nome por "Membro da pastoral". Os dados da conta excluída somem dos backups no prazo de retenção.
- **RNF08.5 Cookies:** a área pública só grava o cookie de visitas depois do consentimento (RF26.1); os cookies de sessão da área restrita são essenciais e dispensam consentimento.

**Justificativa:** o PDF da Escala já circula no grupo da pastoral, mas o sistema passa a guardar esses dados de forma estruturada; o tratamento precisa ser transparente e minimizado.

---

#### RNF09 — Idioma e fuso horário

Toda a interface, os e-mails e o PDF devem estar em **português do Brasil**, e todas as datas e horários devem usar o fuso de Brasília (`America/Sao_Paulo`), no formato dd/mm/aaaa e 24 horas.

**Justificativa:** o público é local; o fuso fixo evita erro de data nos cálculos do calendário e das missas.

---

## 4. Requisitos Inversos

Requisitos inversos definem explicitamente o que o sistema **não deve** fazer, delimitando o escopo e prevenindo interpretações equivocadas durante o desenvolvimento.

| ID | Descrição |
|---|---|
| **RI01** | O sistema não deve usar IA generativa na montagem da Escala nem em nenhuma função do app. A Escala é determinística: cópia por posição e regras. Os Artigos são escritos com auxílio de IA fora do app e revisados por uma pessoa antes da publicação (ADR 0001). |
| **RI02** | O sistema não deve receber nem guardar arquivos de áudio ou de vídeo. As gravações são só links do YouTube e do Spotify. |
| **RI03** | O sistema não deve guardar os integrantes de um Ministério nem tentar detectar uma mesma pessoa escalada em duas Equipes no mesmo horário. |
| **RI04** | O sistema não deve mostrar a Escala, a Biblioteca nem qualquer conteúdo restrito a Visitantes, a Contas pendentes ou a Contas desativadas. |
| **RI05** | O sistema não deve publicar um Artigo, nem uma nova versão dele, sem o nome do Revisor e a data da revisão registrados (RF21.2). |
| **RI06** | O sistema não deve publicar a Escala nem gerar o PDF oficial com Célula vazia (RN04). |
| **RI07** | O sistema não deve tratar eventos da paróquia ou da pastoral (agenda, mural, inscrições). |
| **RI08** | O sistema não deve registrar o que uma Equipe vai tocar (repertório) nem registrar faltas (o registro de faltas é o RF43, no Backlog). |
| **RI09** | O sistema não deve expor arquivos ou dados restritos por link público. |
| **RI10** | O sistema não deve permitir que um Coordenador altere papéis, desative outro Coordenador ou desative o Admin. |
| **RI11** | O sistema não deve mostrar na área pública o nome, o e-mail ou o telefone de qualquer conta, nem os Nomes de pessoa da Escala, nem o nome do Revisor. |
| **RI12** | O sistema não deve guardar o IP dos visitantes nem usar ferramentas de análise de terceiros na contagem de visitas. |
| **RI13** | O sistema não deve contornar bloqueios, verificações anti-robô ou limites de acesso de sites de cifras na importação por link. Quando o site bloquear, o caminho é copiar e colar (RF28.2). |

---

## 5. Limitações e Riscos Conhecidos

| ID | Limitação ou risco | Mitigação |
|---|---|---|
| **L01** | **Escala de partida dependente de terceiros.** A primeira Escala do app (março/2027) depende de a Escala de fevereiro/2027 estar disponível antes de 12/02/2027. | Se ela atrasar, a Escala de janeiro/2027 serve de partida, com mais trocas na montagem de março (RF10). |
| **L02** | **Sites de cifras bloqueiam ou mudam.** O Cifra Club respondeu com erro 403 e o cifras.com.br com verificação anti-robô a um acesso automático feito em dezembro/2026, a partir de um computador doméstico; a partir da VM na nuvem, o bloqueio tende a ser maior. Os sites também podem mudar o layout sem aviso. | Importador único, sem código por site (RN15); copiar e colar a página como alternativa, com extração automática (RF28.2); prévia antes de salvar (RF28.3); tutorial (RF28.4). O sistema não contorna bloqueios (RI13). |
| **L03** | **Direito autoral das Cifras.** As Cifras são de terceiros e os termos de uso dos sites costumam proibir a cópia automática. | Biblioteca restrita aos Membros aprovados, sem fins lucrativos; importação só por iniciativa de um Membro, uma Cifra por vez, com o link de origem guardado como crédito; gravações só por link. Abrir a Biblioteca a outras paróquias exige consulta a um advogado (Visão 6). |
| **L04** | **Cópia do celular desalinha os acordes.** Alguns sites montam a cifra com os acordes em elementos separados, e o texto copiado pode perder o alinhamento; no Safari do iPhone, "Selecionar tudo" nem sempre aparece para o texto da página. | Prévia com correção antes de salvar (RF28.3); importação por link como caminho principal; tutorial com os passos do celular (RF28.4). |
| **L05** | **Erro no calendário litúrgico.** Datas móveis, transferências para o domingo no Brasil e precedências podem gerar nomes ou avisos errados. | Testes de propriedade com tabelas conhecidas de vários anos (RNF07); Nome litúrgico editável (RF12.3); Datas especiais editáveis (RF13). |
| **L06** | **Grafias diferentes e homônimos nos Nomes de pessoa.** O mesmo nome digitado de formas diferentes, ou dois "Lucas", podem criar Duplas e Solistas duplicados. | Comparação que ignora maiúsculas, acentos e espaços; sugestão de nomes já usados; pedido de nome completo quando o primeiro nome já existe (RN09); unificação das grafias na carga inicial pelo Admin. |
| **L07** | **Ministério sem integrantes.** O sistema não sabe quem pertence a cada Ministério e não detecta uma pessoa escalada em duas Equipes no mesmo horário (RI03). | Conferência pelo Coordenador, como hoje. |
| **L08** | **Conteúdo incorreto na Biblioteca.** A publicação é imediata; uma Cifra errada fica visível até a moderação. | Histórico de publicações (RF32); ocultação e restauração pelos Coordenadores e pelo Admin (RF31). |
| **L09** | **Citações erradas ou inventadas pela IA.** O agente de IA usado na escrita dos Artigos pode errar o número do parágrafo ou atribuir a um Documento algo que ele não diz. | Revisão obrigatória registrada (RF21.2); cada Citação com link para a fonte oficial, conferida pelo Revisor (ADR 0001); nova versão em revisão e tirada do ar em erro grave (RF21.4, RF21.5). |
| **L10** | **Hospedagem gratuita apertada ou com prazo.** A VM B2ats_v2 tem só 1 GB de RAM, apertado para PostgreSQL, Django e WeasyPrint. O crédito do Azure for Students dura no máximo 12 meses, ou de 6 a 7 se a franquia gratuita não cobrir a VM, e depende de o desenvolvedor continuar estudante. | Swap e limite de memória por serviço; metas de desempenho modestas (RNF01); saldo do crédito conferido todo mês; aumento da VM ou migração com o backup; reavaliação no planejamento da R3 (ADR 0009). |
| **L11** | **Dependência do desenvolvedor.** Só uma pessoa conhece e opera o sistema, e o Admin é único e permanente. | README, ADRs e checklist de operação; backup numa conta do projeto, não pessoal; monitoramento (RF42). |
| **L12** | **E-mail sem confirmação.** Como não há confirmação de e-mail, um e-mail digitado errado deixa a pessoa sem recuperação de senha, e alguém pode se cadastrar com o e-mail de outra pessoa. | Aprovação por quem conhece a pessoa (RF02); correção do e-mail pelo Admin (RF05.2); limite de cadastros por IP (Anexo A). |
| **L13** | **Troca da coordenação.** A coordenação muda a cada dois ou três anos; se o Admin não atualizar os papéis, um ex-Coordenador continua com acesso de Coordenador. | Só o Admin troca papéis (RF06); registro de ações (RF41); a troca de papéis entra no Guia do coordenador e no checklist de operação. |
| **L14** | **Equipes sem Responsável na R4.** Enquanto as pessoas não criam conta, "Minhas missas" e "Avisar falta" não chegam a todas as Equipes. | Aviso ao Admin e aos Coordenadores, sem bloquear a publicação (RF20.2). |
| **L15** | **Adoção pela Coordenação.** Se a montagem não for mais rápida que no Word ou no Excel, o app não substitui o processo atual. | Meta de 3 minutos medida com um Coordenador (RNF03.1); PDF no layout que a pastoral já conhece (RN11). |
| **L16** | **Perda de dados.** Perder o histórico de Escalas quebra a cópia do mês seguinte. | Backup diário criptografado fora da VM, retenção de 30 dias, restore mensal testado (RF40, RNF02); volume Docker nomeado. |
| **L17** | **Contagem de visitas incompleta.** Quem recusa o cookie é contado só como leitura, não como visitante único, e o WhatsApp nem sempre informa a origem do acesso. | Os números são indicativos; o relatório mostra leituras e visitantes únicos separados (RF26.3). |

---

## 6. Matriz de Rastreabilidade

Necessidades das partes interessadas conforme o Documento de Visão (3.7) e itens da Visão (Seção 5). A origem de cada requisito funcional consta aqui, e não nos blocos da Seção 2.

| ID | Subrequisitos | Épico | Necessidade da parte interessada / origem | Release |
|---|---|---|---|---|
| RF01 | RF01.1, RF01.2 | Contas | Visão 5.1; pré-requisito do acesso restrito; decisão de projeto (sem confirmação de e-mail) | R1 |
| RF02 | RF02.1 a RF02.4 | Contas | Visão 5.1; decisão de projeto (recusa exclui, expiração em 30 dias) | R1 |
| RF03 | RF03.1 a RF03.4 | Contas | Visão 5.2 | R1 |
| RF04 | RF04.1, RF04.2 | Contas | Visão 5.2 | R1 |
| RF05 | RF05.1, RF05.2 | Contas | Decisão de projeto (correção de e-mail sem confirmação) | R1 |
| RF06 | — | Contas | Visão 5.1; decisão de projeto (coordenação muda a cada 2 ou 3 anos; Admin permanente) | R1 |
| RF07 | RF07.1, RF07.2 | Contas | Visão 5.3 | R1 |
| RF08 | — | Contas | Visão 5.4 (LGPD) | R1 |
| RF09 | RF09.1 a RF09.4 | Escala | "Montar a escala do mês com rapidez e sem erros"; Visão 5.5 | R1 |
| RF10 | — | Escala | "Montar a escala do mês com rapidez e sem erros"; Visão 5.5 | R1 |
| RF11 | RF11.1 a RF11.4 | Escala | "Montar a escala do mês com rapidez e sem erros"; Visão 5.6, 5.7 | R1 |
| RF12 | RF12.1 a RF12.4 | Escala | "Lembrar as datas especiais do calendário"; Visão 5.8; decisão de projeto (nome por dia, conforme as escalas reais) | R1 |
| RF13 | RF13.1, RF13.2 | Escala | "Lembrar as datas especiais do calendário"; Visão 5.8; decisão de projeto (Coordenador inclui datas) | R1 |
| RF14 | RF14.1, RF14.2 | Escala | "Montar a escala do mês com rapidez e sem erros"; Visão 5.9 | R1 |
| RF15 | RF15.1, RF15.2 | Escala | "Lembrar as datas especiais do calendário"; Visão 5.9 | R1 |
| RF16 | — | Escala | "Avisar uma falta rapidamente"; Visão 5.11 | R1 |
| RF17 | RF17.1 a RF17.3 | Escala | "Montar a escala do mês com rapidez e sem erros"; Visão 5.10; decisão de projeto (prévia do PDF) | R1 |
| RF18 | — | Escala | Visão 5.10 (histórico das escalas) | R1 |
| RF19 | — | Escala | Decisão de projeto (Membros veem a Escala publicada a partir da R3) | R3 |
| RF20 | RF20.1 a RF20.3 | Escala | Visão 5.25; decisão de projeto (Responsável obrigatório com aviso; pedido de desativação) | R4 |
| RF21 | RF21.1 a RF21.5 | Música na Liturgia | "Entender o papel da música na missa"; Visão 5.12; ADR 0001 | R2 |
| RF22 | RF22.1 a RF22.3 | Música na Liturgia | "Entender o papel da música na missa"; Visão 5.12, 5.14 | R2 |
| RF23 | RF23.1, RF23.2 | Música na Liturgia | "Entender o papel da música na missa"; Visão 5.13 | R2 |
| RF24 | RF24.1, RF24.2 | Música na Liturgia | "Entender o papel da música na missa"; Visão 5.14, 5.15 | R2 |
| RF25 | — | Música na Liturgia | "Entender o papel da música na missa"; Visão 5.16; ADR 0003 | R2 |
| RF26 | RF26.1 a RF26.3 | Música na Liturgia | Decisão de projeto (medir o alcance dos Artigos) | R2 |
| RF27 | RF27.1 a RF27.3 | Biblioteca | "Ter um acervo comum de cifras confiáveis"; Visão 5.17, 5.19; decisão de projeto (Música sem Cifra) | R3 |
| RF28 | RF28.1 a RF28.4 | Biblioteca | "Ter um acervo comum de cifras confiáveis"; Visão 5.17; decisão de projeto (importação por link) | R3 |
| RF29 | RF29.1 a RF29.3 | Biblioteca | "Ter um acervo comum de cifras confiáveis"; Visão 5.18; decisão de projeto (simplificação) | R3 |
| RF30 | — | Biblioteca | "Escolher cantos adequados à missa"; Visão 5.19 | R3 |
| RF31 | RF31.1 a RF31.3 | Biblioteca | "Ter um acervo comum de cifras confiáveis"; Visão 5.20 | R3 |
| RF32 | — | Biblioteca | "Ter um acervo comum de cifras confiáveis"; Visão 5.21 | R3 |
| RF33 | — | Biblioteca | "Escolher cantos adequados à missa"; Visão 5.22 | R3 |
| RF34 | — | Biblioteca | "Ter um acervo comum de cifras confiáveis"; decisão de projeto (Favoritas) | R3 |
| RF35 | — | Biblioteca | "Ter um acervo comum de cifras confiáveis"; Visão 5.23 | R3 |
| RF36 | — | Visão do músico | "Escolher cantos adequados à missa"; Visão 5.24 | R4 |
| RF37 | — | Visão do músico | "Avisar uma falta rapidamente"; Visão 5.25 | R4 |
| RF38 | — | Visão do músico | "Avisar uma falta rapidamente"; Visão 5.26 | R4 |
| RF39 | — | Transversal | Visão 5.27 | R1 |
| RF40 | — | Transversal | Visão 5.28 | R1 |
| RF41 | — | Transversal | Decisão de projeto (rastrear trocas de Escala e de papéis entre coordenações) | R1 |
| RF42 | — | Transversal | Decisão de projeto (operação por uma pessoa só) | R1 |
| RF43 | — | Backlog | "Avisar uma falta rapidamente"; Visão 5.29 | Backlog |
| RF44 | — | Backlog | Decisão de projeto (conforto no envio de Cifras no Android) | Backlog |
| RF45 | — | Backlog | Decisão de projeto | Backlog |
| RF46 | — | Backlog | Decisão de projeto (listas pessoais adiadas) | Backlog |
| RNF01–RNF09 | RNF03.1 a RNF03.3; RNF08.1 a RNF08.5 | Transversal | Faixas de qualidade (Visão 7) e requisitos de sistema (Visão 9) | R1 (mutação e sabotagem do RNF07: Backlog) |

---

## 7. Resumo por Release

| Release | Requisitos Funcionais |
|---|---|
| **R1 — Contas e Escala mensal** (compromisso, 12/02/2027) | RF01, RF02, RF03, RF04, RF05, RF06, RF07, RF08, RF09, RF10, RF11, RF12, RF13, RF14, RF15, RF16, RF17, RF18, RF39, RF40, RF41, RF42 |
| **R2 — Música na Liturgia** (compromisso, 12/02/2027) | RF21, RF22, RF23, RF24, RF25, RF26 |
| **R3 — Biblioteca de músicas** (desejável, 12/02/2027) | RF19, RF27, RF28, RF29, RF30, RF31, RF32, RF33, RF34, RF35 |
| **R4 — Visão do músico** (desejável, 12/02/2027) | RF20, RF36, RF37, RF38 |
| **Backlog** | RF43, RF44, RF45, RF46; mutação e sabotagem (RNF07) |

Todos os requisitos não funcionais (RNF01–RNF09) e inversos (RI01–RI13) aplicam-se a partir da R1, ainda que alguns só se manifestem quando a funcionalidade correspondente entrar (por exemplo, RNF08.5 e RI12 na R2; RI13 na R3). Se faltar tempo na R3, a leitura offline (RF35) é o primeiro item a ser adiado (Visão 8); em seguida, a importação por link (RF28.1), ficando só o copiar e colar (RF28.2).

---

## Anexo A — Parâmetros configuráveis

Valores ajustáveis sem alterar os requisitos.

| Parâmetro | Valor inicial | Usado em |
|---|---|---|
| Horários padrão de sábado | 07:30 e 18:30 (exibidos como "07:30h" e "18:30h") | RF11.2, RN11 |
| Horários padrão de domingo | 08h, 10h, 18h e 20h | RF11.2, RN11 |
| Horários da Escala fixa da semana | Segunda a sexta, 07:30 (Manhã) e 19:00 (Noite) | RF11.3, RN11 |
| Prazo de expiração da Conta pendente | 30 dias | RF02.4, RNF08.3 |
| Tamanho mínimo da senha | 8 caracteres | RF01.1, RF04.2, RF05.1 |
| Bloqueio de login | 5 tentativas em 10 minutos, bloqueio de 10 minutos | RF03.3 |
| Duração da sessão | 30 dias, renovada a cada uso; encerrada antes por "Sair", redefinição ou troca de senha, ou desativação | RF03 |
| Validade do link de redefinição de senha | 1 hora, uso único | RF04.2 |
| Limite de solicitações de redefinição | 3 por hora por e-mail | RF04.1 |
| Limites por IP | Cadastro: 10 por hora; login: 60 por hora; redefinição: 10 por hora | RNF05 |
| E-mails do sistema | Quatro: novo cadastro pendente (aos aprovadores), conta aprovada, conta recusada, recuperação de senha | RF02, RF04 |
| Frase do Rodapé da Escala | "Caso não possam comparecer à missa, por favor avisar:" seguida dos contatos separados por " / " | RF16 |
| Contatos do Rodapé | 1 a 3, cada um com nome e telefone (DDD + número) | RF16, RF38 |
| Datas especiais iniciais (aviso) | Quarta-feira de Cinzas, Domingo de Ramos, Quinta-feira Santa, Sexta-feira Santa, Vigília Pascal, Domingo de Páscoa, Pentecostes, Corpus Christi, São Sebastião (20/01, padroeiro), N. Sra. Aparecida (12/10), Finados (02/11), Imaculada Conceição (08/12), Natal (24/12 e 25/12), Santa Maria, Mãe de Deus (31/12 e 01/01) | RF12.4, RF13, RN07 |
| Datas especiais iniciais (nome) | As da RN05 e da RN06 | RF12.1, RF12.2 |
| Janela de "Minhas missas" | Escalas publicadas do mês atual e do mês seguinte, só missas futuras | RF37 |
| Resumo do Artigo | Até 200 caracteres | RF22.1 |
| Imagem de capa | JPEG, PNG ou WebP, até 2 MB, texto alternativo obrigatório | RF22.3 |
| Licença dos Artigos | CC BY-NC-SA 4.0 | RF22.1 |
| Cores dos Tempos litúrgicos | Advento: roxo; Natal: branco; Quaresma: roxo; Tríduo Pascal: branco na Quinta-feira Santa e no Sábado Santo (Vigília Pascal), vermelho na Sexta-feira da Paixão; Páscoa: branco; Tempo Comum: verde | RF24.1, RN14 |
| Validade do cookie de visitas | 12 meses | RF26, RNF08.5 |
| Validade da escolha do banner de cookies | 12 meses; depois, o banner volta | RF26.1 |
| Partes da missa | Entrada, ato penitencial, glória, salmo, aclamação, ofertório, santo, cordeiro, comunhão e final | RF22.1, RF27.1, RF36 |
| Eventos | Casamento, batismo, crisma, primeira eucaristia, exéquias, terço e adoração; mantidos pelos Coordenadores e pelo Admin | RF27.1, RF30 |
| Links de gravação aceitos | Domínios `youtube.com`, `youtu.be` e `open.spotify.com` | RF27.1 |
| Importação de Cifra | Tempo limite de 15 s; resposta de até 2 MB; até 3 redirecionamentos; só `http`/`https`, sem endereços internos | RF28.1, RNF05 |
| Sites citados no tutorial de Cifra | Cifra Club, Cifras, Banana Cifras e Cifras Católicas (exemplos; o importador não depende do site) | RF28.4 |
| Retenção dos backups | 30 dias, um por dia | RF40, RNF02 |
| Teste de restore | Mensal, num banco limpo | RF40, RNF02 |
| Cobertura mínima de testes | 70% no backend e no frontend | RNF07 |

---

## Anexo B — Regras de negócio

Regras citadas pelos requisitos funcionais. Os valores ajustáveis estão no Anexo A.

#### RN01 — Fim de semana do mês e Período da Escala

- Um Fim de semana do mês é um sábado e o domingo seguinte, e pertence ao mês do seu **domingo** (ex.: sábado 31/07/2027 e domingo 01/08/2027 pertencem a agosto/2027).
- Os fins de semana são numerados pela posição no mês (1º a 5º), não pela data. O 5º existe só nos meses com cinco domingos.
- O **Período da Escala** vai do sábado do 1º fim de semana do mês até a sexta-feira anterior ao sábado do 1º fim de semana do mês seguinte (ex.: a Escala de março/2027 vai de 06/03/2027 a 02/04/2027; a de dezembro/2028 vai de 02/12/2028 a 05/01/2029, e por isso inclui o 01/01/2029). As Missas especiais e os avisos de Datas especiais de uma Escala ficam dentro do seu Período.

#### RN02 — Cópia por posição

- A Escala em montagem copia da última Escala publicada (ou da Escala de partida): as 6 Células de cada fim de semana de posição 1 a 4, pela posição, e as 10 Células da Escala fixa da semana.
- O 5º fim de semana nunca é copiado nem serve de base: no mês novo, ele começa vazio.
- Se o mês anterior não tinha 5º fim de semana e o mês novo tem, o 5º do mês novo começa vazio.
- A cópia leva a Equipe, não o horário especial: uma Célula substituída por Missa especial no mês anterior (RN08) volta ao horário padrão.
- O Nome litúrgico, as Missas especiais e o bloco de observações não são copiados; o Rodapé vigente é copiado.
- Uma Equipe desativada não é copiada: a Célula fica vazia, com a indicação "Equipe desativada".
- Cada Célula guarda se foi alterada em relação ao valor copiado, para exibir "trocada em relação ao mês anterior".

#### RN03 — Mês permitido para a Nova escala

- Só existe uma Escala em montagem por vez, e ela é sempre do mês seguinte ao da última Escala publicada.
- Não é possível pular meses nem montar dois meses ao mesmo tempo.
- Sem nenhuma Escala, só a Escala de partida (RF10) pode ser criada, e uma única vez.

#### RN04 — Células vazias e publicação

- Uma Célula fica vazia quando pertence ao 5º fim de semana, quando a Equipe copiada está desativada, ou quando o Coordenador remove a Equipe dela.
- Toda Célula de sábado e de domingo e da Escala fixa da semana precisa de uma Equipe; não existe Célula "sem missa".
- Com qualquer Célula vazia, a Escala não pode ser publicada nem gerar o PDF oficial (só a prévia, RF17.1); uma Escala publicada editada não pode ser salva com Célula vazia.
- Cada horário de Missa especial precisa de uma Equipe; um horário sem Equipe impede a publicação como uma Célula vazia.
- Equipes sem Responsável (RN19) **não** impedem a publicação.

#### RN05 — Nome litúrgico do domingo

O nome é calculado a partir da data da Páscoa (`dateutil.easter`) e das Datas especiais, seguindo o calendário litúrgico do Brasil, nesta ordem de precedência:

1. **Datas especiais que dão nome, incluídas pelo Coordenador** (RF13.1), quando caem no próprio domingo.
2. **Tríduo e Páscoa:** Domingo de Páscoa.
3. **Domingos com nome próprio:**

| Domingo | Nome |
|---|---|
| Páscoa − 7 dias | Domingo de Ramos |
| Páscoa + 7 dias | Domingo da Misericórdia |
| Páscoa + 42 dias (no Brasil, a Ascensão é celebrada no 7º domingo da Páscoa) | Ascensão do Senhor |
| Páscoa + 49 dias | Domingo de Pentecostes |
| Páscoa + 56 dias | Santíssima Trindade |
| Domingo anterior ao I Domingo do Advento | Jesus Cristo Rei do Universo |
| Domingo entre 26/12 e 31/12 (se não houver, a festa cai em 30/12 e nenhum domingo recebe o nome) | Sagrada Família, Jesus, Maria e José |
| Domingo entre 02/01 e 08/01 | Epifania do Senhor |
| Domingo seguinte à Epifania, se a Epifania cair até 06/01 | Batismo do Senhor |
| 25/12 num domingo | Natal do Senhor |
| 01/01 num domingo | Santa Maria, Mãe de Deus |
| 15/08, ou o domingo seguinte quando 15/08 não cai em domingo | Assunção de Nossa Senhora |
| 01/11, ou o domingo seguinte quando 01/11 não cai em domingo | Todos os Santos |
| 29/06, ou o domingo seguinte quando 29/06 não cai em domingo | São Pedro e São Paulo |
| 02/11 num domingo (quando Todos os Santos não cai nesse domingo) | Comemoração de Todos os Fiéis Defuntos (Finados) |

4. **Tempos:** os demais domingos recebem o número do domingo no tempo, em algarismos romanos:
   - **Advento:** I a IV Domingo do Advento; o I é o domingo entre 27/11 e 03/12.
   - **Quaresma:** I a V Domingo da Quaresma; o I é o domingo seguinte à Quarta-feira de Cinzas (Páscoa − 46 dias).
   - **Páscoa:** II (Domingo da Misericórdia) a VI Domingo da Páscoa; o III é Páscoa + 14 dias.
   - **Tempo Comum:** contado do domingo seguinte ao Batismo do Senhor (II Domingo do Tempo Comum) até a Quaresma; depois de Pentecostes, a contagem é retomada **de trás para a frente** a partir de Cristo Rei, que é o XXXIV (ex.: 14/11/2027 é o XXXIII Domingo do Tempo Comum).
5. Quando duas regras disputam o mesmo domingo, vale a que aparece primeiro nesta lista.

O formato é sempre o nome completo, sem abreviações (ex.: "XII Domingo do Tempo Comum", e não "XII Domingo do T. Comum"). O ano litúrgico (A, B ou C) não aparece.

#### RN06 — Nome litúrgico do sábado

- O sábado recebe o Nome litúrgico do domingo seguinte.
- Exceção: quando o próprio sábado é uma Data especial que dá nome, ele recebe o nome dela (ex.: Sábado Santo → "Sábado de Aleluia"; 01/11 num sábado → "Todos os Santos" no sábado; uma Data especial fixa do Coordenador em 22/08 num sábado → o nome dela no sábado). O domingo segue a RN05.
- O nome do sábado e o do domingo são editáveis separadamente (RF12.3); a edição vale só para aquela Escala.

#### RN07 — Datas especiais e aviso

- Cada Data especial tem uma descrição e é de um de três tipos: **móvel** (Páscoa ± N dias, mantida só pelo Admin), **fixa** (dia e mês, todo ano) ou **avulsa** (uma data de um ano só). As fixas e as avulsas podem ser incluídas pelo Coordenador.
- Cada Data especial dá nome (RN05, RN06), dispara aviso, ou as duas coisas.
- Ao criar a Escala, o sistema lista as Datas especiais de aviso que caem no Período da Escala (RN01), em ordem de data, e pergunta, para cada uma, se o Coordenador quer acrescentar Missas especiais. Responder "Não" não registra nada; o aviso pode ser revisto na Escala em montagem a qualquer momento.

#### RN08 — Missa especial

- Cada Missa especial tem descrição, data dentro do Período da Escala e um ou mais horários; cada horário tem uma Equipe ativa da lista. O horário é opcional quando há um só (ex.: Sexta-feira Santa).
- Formato no bloco: "dd/mm – Descrição: hh:mmh – Equipe · hh:mmh – Equipe", em ordem de data e de horário; sem horário, "dd/mm – Descrição: Equipe".
- **Substituição no fim de semana:** um horário de sábado ou de domingo pode ser trocado por um horário especial na própria Célula (ex.: "20:00h – Aurora" no lugar das 18:30 do Sábado de Aleluia). A Célula substituída não vai para o bloco de Missas especiais.
- A Escala fixa da semana nunca muda por causa de uma Missa especial: as celebrações em dia útil (ex.: Cinzas às 08:00) entram só no bloco.

#### RN09 — Equipes e Nomes de pessoa

- Tipos: **Ministério** (só nome, três ou mais pessoas, integrantes desconhecidos), **Dupla** (dois Nomes de pessoa) e **Solista** (um Nome de pessoa).
- Dois nomes são iguais quando diferem só em maiúsculas, acentos ou espaços extras (ex.: "Joao" = "João"; "estrela da manha" = "Estrela da Manhã"). A exibição mantém a grafia do primeiro cadastro.
- A Dupla é a mesma com os nomes em qualquer ordem e é exibida na ordem do primeiro cadastro (ex.: "Lucas e Marina").
- Durante a digitação, o sistema sugere os Nomes de pessoa e as Equipes já cadastrados que contêm o texto digitado.
- Quando um nome novo tem o mesmo primeiro nome de um nome existente (ex.: "Lucas" e "Lucas Prado"), o sistema pede a confirmação de que é outra pessoa e o nome completo, para que as duas sejam distinguíveis.
- Os nomes de Ministério são únicos pela mesma regra de igualdade.

#### RN10 — Desativação e exclusão de Equipe

- Uma Equipe desativada não aparece na escolha das Células nem na cópia (RN02), mas continua nas Escalas em que já foi escalada.
- Só pode ser excluída a Equipe que nunca foi escalada em nenhuma Escala, inclusive a de partida.
- A desativação pedida pelo Responsável depende da aprovação de um Coordenador ou do Admin (RF20.3).

#### RN11 — Layout do PDF da Escala

Baseado nas escalas reais de 2025 e 2026:

- **Página:** uma única página A4 deitada.
- **Cabeçalho:** logo da paróquia no canto superior esquerdo; título centralizado, em negrito itálico, em duas linhas: "PASTORAL DA MÚSICA – PARÓQUIA SÃO SEBASTIÃO" e "ESCALA DE <MÊS> – <ANO>" (mês em maiúsculas).
- **Tabela de sábados:** uma coluna por fim de semana; acima de cada coluna, o Nome litúrgico do sábado em itálico; na coluna, "DATA: dd/mm" e as linhas "07:30h – Equipe" e "18:30h – Equipe" (ou o horário especial, RN08).
- **Tabela de domingos:** igual, com o Nome litúrgico do domingo e as linhas "08h – Equipe", "10h – Equipe", "18h – Equipe" e "20h – Equipe".
- **Tabela "Durante a semana":** colunas "Durante a semana", "Manhã 07:30h" e "Noite 19:00h"; linhas de Segunda-feira a Sexta-feira.
- **Bloco de Missas especiais:** abaixo da tabela "Durante a semana", no formato da RN08; omitido quando não há Missas especiais.
- **Rodapé:** sempre presente, na última linha, com a frase e os contatos do Anexo A.
- **Tipografia:** horário em negrito e Equipe sem negrito, em todas as tabelas; nos meses com 5 fins de semana, a fonte dos cabeçalhos é reduzida para caber, sem abreviar os nomes.
- **Prévia:** igual, com "—" nas Células vazias e a marca d'água "PRÉVIA" (RF17.1).

#### RN12 — Papéis e permissões

- Os papéis são hierárquicos: Admin ⊃ Coordenador ⊃ Membro. Cada conta tem um único papel.
- **Membro:** consulta a Escala publicada (a partir da R3), a Biblioteca e as Sugestões; cadastra Músicas e Cifras; edita o que incluiu; marca Favoritas; como Responsável, vê "Minhas missas", avisa falta e pede a desativação da sua Equipe.
- **Coordenador:** tudo do Membro, mais: aprovar e recusar contas; desativar e reativar Membros; manter Equipes e Responsáveis; montar, publicar e editar Escalas; manter Datas especiais fixas e avulsas e os Eventos; editar, ocultar e restaurar qualquer Música e Cifra; ver o Histórico de publicações, as Equipes sem Responsável e o relatório de visitas.
- **Admin:** tudo do Coordenador, mais: dar e retirar o papel de Coordenador; desativar e reativar Coordenadores; trocar e-mails; criar a Escala de partida; manter as Datas especiais móveis; criar, editar, revisar e publicar Artigos e Documentos (Django Admin); apagar de vez Músicas e Cifras; ver o registro de ações administrativas.
- O Admin não pode ser desativado nem excluído. Toda permissão é conferida no servidor.

#### RN13 — Estados do Artigo

- **Rascunho → Em revisão:** o Admin envia; é gerado o Link de prévia.
- **Em revisão → Rascunho:** o Revisor pediu correções; o Link de prévia deixa de funcionar.
- **Em revisão → Publicado:** exige o nome do Revisor e a data; o Link de prévia deixa de funcionar.
- **Publicado → Publicado (correção pequena):** edição direta, com "Atualizado em".
- **Publicado com nova versão Em revisão:** a versão publicada continua no ar; a nova versão tem Link de prévia próprio e, ao ser aprovada, substitui a anterior.
- **Publicado → Rascunho (tirar do ar):** quando a revisão aponta erro grave; o endereço mostra "Este texto não está disponível no momento".
- Só o Admin muda o estado. Só Artigos Publicados aparecem na área pública, na lista, nos filtros, na página de Documentos e nos links da Biblioteca.

#### RN14 — Tempo litúrgico do dia e cor

- **Advento:** do I Domingo do Advento até 24/12 — roxo.
- **Natal:** de 25/12 até o Batismo do Senhor (inclusive; se o Batismo cair numa segunda-feira, até essa segunda) — branco.
- **Quaresma:** da Quarta-feira de Cinzas até a Quarta-feira Santa — roxo.
- **Tríduo Pascal:** da Quinta-feira Santa ao Sábado Santo — exibido como "Tríduo Pascal" nas páginas públicas (RF24.1), com a cor de cada dia: branco na Quinta-feira Santa (Missa da Ceia do Senhor) e no Sábado Santo (Vigília Pascal), vermelho na Sexta-feira da Paixão; para classificação e filtros de Artigos e Músicas, conta como **Quaresma**.
- **Páscoa:** do Domingo de Páscoa até Pentecostes (inclusive) — branco.
- **Tempo Comum:** os demais dias — verde.

#### RN15 — Importação de Cifra

- Um importador único serve a qualquer site; não há código específico por site.
- **Busca da página:** só `http` e `https`; o endereço é resolvido e recusado se apontar para IP interno, de loopback ou de rede privada (também após cada redirecionamento); tempo limite, tamanho e redirecionamentos conforme o Anexo A.
- **Bloqueio:** respostas 401, 403 ou 429, páginas de verificação anti-robô ou tempo esgotado levam à mensagem de copiar e colar (RF28.2). O sistema não tenta contornar o bloqueio (RI13).
- **Extração:** o texto da página é dividido em linhas; uma **linha de acordes** é a que tem pelo menos 60% dos termos reconhecidos como acordes (ex.: C, Am7, D/F#, G7(9), Bb°); o bloco da cifra é o maior trecho contínuo em que linhas de acordes se alternam com linhas de letra. A mesma regra vale para o texto colado (RF28.2).
- **Tom:** o indicado na página ("Tom: G"), se houver; senão, o primeiro acorde do bloco. A pessoa confirma na prévia.
- **Título e artista:** tirados do título da página, como sugestão; a Cifra sempre fica ligada à Música escolhida.
- **Conversão:** os acordes sobre a letra viram ChordPro, com cada acorde posicionado na sílaba sob a qual estava. Linhas só de acordes (introdução, solos) são mantidas como linhas de acordes.
- O link de origem é guardado na Cifra.

#### RN16 — Simplificação da Cifra

A simplificação mantém o tom e a qualidade básica do acorde (maior, menor, diminuto ou aumentado), para causar o menor impacto na harmonia:

| Acorde original | Simplificado | Regra |
|---|---|---|
| C7M, C7, C6, C9, Cadd9, C(9), C7(9), C13 | C | Tira extensões e notas acrescentadas |
| Am7, Am6, Am9, Am7(11) | Am | Tira extensões, mantém menor |
| Csus2, Csus4, C7sus4 | C | Suspensão vira a tríade maior |
| G/B, Am/G | G, Am | Tira a inversão (baixo) |
| Bm7(b5) (meio-diminuto) | Bm | Vira menor |
| B°, B°7, Bdim | B° | Mantém diminuto |
| C+, C5+, Caug | C+ | Mantém aumentado |
| C5 | C | Vira a tríade maior |

A simplificação é só de exibição e combina com a transposição (transpõe-se primeiro, simplifica-se depois).

#### RN17 — Transposição

- A transposição sobe ou desce em semitons; a escolha direta do tom calcula o número de semitons a partir do tom da Cifra.
- A grafia segue o tom de destino: tons com bemóis na armadura (F, Bb, Eb, Ab, Db, Gb e os menores Dm, Gm, Cm, Fm, Bbm, Ebm) usam bemóis; os demais usam sustenidos.
- O baixo das inversões é transposto junto (D/F# um tom abaixo vira C/E).

#### RN18 — Sugestões para a missa

- O Tempo litúrgico da data segue a RN14 (o Tríduo conta como Quaresma).
- Para cada Parte da missa, na ordem do Anexo A, entram as Músicas não ocultas classificadas com aquela Parte e com o Tempo litúrgico da data, em ordem alfabética, seguidas das Músicas daquela Parte sem Tempo litúrgico ("qualquer tempo"), também em ordem alfabética.
- Uma Música com várias Partes aparece em cada uma delas. Eventos, Missas especiais e solenidades não alteram a sugestão.

#### RN19 — Responsável da Equipe

- O Responsável é sempre a conta pessoal de um Membro; não existe login da Equipe.
- No Solista, o Responsável é a própria pessoa; na Dupla, basta uma das duas pessoas (o desejável é que as duas tenham conta); no Ministério, basta uma pessoa.
- A partir da R4, toda Equipe escalada deve ter ao menos um Responsável com conta ativa. A Equipe escalada sem Responsável ativo aparece no painel "Equipes sem Responsável" e é destacada na Célula para o Admin e os Coordenadores, que pedem a uma das pessoas que crie a conta; isso **não** impede a publicação (RN04).
- Quando um Responsável é desativado ou exclui a conta, o vínculo deixa de contar, e a Equipe passa a aparecer no painel se ficar sem nenhum.

#### RN20 — Busca e títulos parecidos

- A busca da Biblioteca usa o *full-text search* do PostgreSQL em português sobre título, letra e autor, ignorando maiúsculas e acentos e reduzindo plurais e flexões ao radical.
- Dois títulos são **parecidos** quando, sem maiúsculas, acentos, pontuação e artigos (o, a, os, as, um, uma), um contém o outro ou a semelhança entre eles é de pelo menos 80%.

#### RN21 — Contagem de visitas

- **Leitura:** cada carregamento da página de um Artigo Publicado, exceto os feitos por robôs conhecidos (identificados pelo *user agent*) e pelo Link de prévia.
- **Visitante único:** com o cookie aceito, cada identificador aleatório conta uma vez por Artigo por dia.
- **Origem:** o domínio da página de referência informado pelo navegador (ex.: `google.com`) ou, sem ele, "direto".
- **Marca do visitante único:** para contar o identificador uma vez só por Artigo por dia, o sistema guarda, durante o dia, uma marca com o hash do identificador, do Artigo e do dia, nunca o identificador em claro. As marcas são apagadas no dia seguinte; as contagens ficam.
- Os dados guardados de forma permanente são só contagens por Artigo, dia e origem. Nenhum IP é guardado; o identificador do cookie e a marca não são ligados a nenhuma conta.

#### RN22 — Música e Cifra

- Uma Música tem zero ou mais Cifras. Sem Cifra, a letra é obrigatória; com Cifra, a letra é opcional.
- A mesma canção em outro tom ou com outra harmonia é a mesma Música, com outra Cifra (o rótulo da versão distingue as Cifras).
- Uma Música sem Tempo litúrgico vale para qualquer tempo.
- Ocultar uma Música oculta também as suas Cifras; restaurá-la restaura as Cifras que não estavam ocultas antes.
