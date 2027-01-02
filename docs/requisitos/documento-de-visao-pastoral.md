# Documento de Visão — App da Pastoral da Música

> Documento de visão do app da Pastoral da Música da Paróquia São Sebastião (Gama, Brasília-DF). É uma PWA com três módulos: a Escala mensal, a Música na Liturgia (pública) e a Biblioteca de músicas. O projeto é pessoal, desenvolvido por uma pessoa só, e este documento segue o modelo de documento de visão do IBM DOORS Next.
>
> **Nome do produto:** Tom Litúrgico, com o domínio `tomliturgico.com.br` (decidido em 01/01/2027). "App da Pastoral da Música" continua como descrição do produto.
>
> **Versão:** 1.5 · 01/01/2027 · Autor: Álvaro Bento (1.0 em 14/12/2026; a 1.1, em 16/12/2026, incorpora as decisões do Documento de Requisitos; a 1.2, em 25/12/2026, muda a página inicial da Música na Liturgia, a partir do protótipo da área pública; a 1.3, em 29/12/2026, antecipa a compra do domínio para antes da R1, conforme as ADRs 0004 e 0006; a 1.4 troca a hospedagem da Oracle pela VM B2ats_v2 do Azure for Students, conforme a ADR 0009; a 1.5 define o nome do produto, Tom Litúrgico)

---

## 1. Introdução

### 1.1 Propósito

O documento de visão define o escopo de alto nível e o propósito do software, para alinhar as expectativas e reduzir os riscos do produto, tanto para a pastoral quanto para o desenvolvimento. Ele apresenta uma visão ampla do app: a proposta, as características, as utilidades e as funcionalidades.

### 1.2 Escopo

O app atende a Pastoral da Música da Paróquia São Sebastião, no Gama (Brasília-DF), e a comunidade paroquial. É um único aplicativo PWA, acessível pelo navegador e instalável no celular, entregue em quatro releases:

- **Release 1 — Contas e Escala mensal (compromisso para 12/02/2027):** cadastro com aprovação e Escala mensal. O Coordenador monta a escala copiando o mês anterior por posição do fim de semana, ajusta as trocas e as Missas especiais e gera o PDF no mesmo layout usado hoje.
- **Release 2 — Música na Liturgia (compromisso para 12/02/2027):** área pública, sem login, com Artigos sobre a função de cada canto, o seu uso na missa e os tempos litúrgicos, todos apoiados em documentos da Igreja, e um contador de visitas próprio.
- **Release 3 — Biblioteca de músicas (desejável para 12/02/2027):** acervo restrito aos Membros, com Cifras importadas por link e que podem ser transpostas e simplificadas, links de gravação, classificação litúrgica, busca em português e Favoritas. Os próprios Membros alimentam o acervo e passam a ver a Escala publicada.
- **Release 4 — Visão do músico (desejável para 12/02/2027):** Sugestões para a missa, consulta da própria escala e aviso de falta. Toda Equipe escalada passa a precisar de ao menos um Responsável com conta.

Ficam fora do escopo os eventos da paróquia e da pastoral (a ideia do mural foi descartada), o envio de arquivos de áudio e de vídeo e qualquer uso de IA generativa.

### 1.3 Definições, acrônimos e abreviações

Os termos do domínio estão no glossário do projeto ([CONTEXT.md](../../CONTEXT.md)). Os principais são:

| Termo | Definição |
|---|---|
| Admin | Quem mantém o sistema. Aprova contas e tem acesso total |
| Coordenador | Responsável pela pastoral. Monta as Escalas, aprova contas e modera o conteúdo. A pastoral tem dois (Coordenador 1 e Coordenador 2) |
| Membro | Músico da pastoral com conta aprovada |
| Conta pendente | Conta cadastrada que ainda não foi aprovada. Não vê conteúdo restrito |
| Equipe | Unidade escalada numa missa: Ministério, Dupla ou Solista. Cada missa recebe exatamente uma Equipe |
| Ministério | Equipe de três ou mais pessoas, identificada só pelo nome. O sistema não conhece os integrantes |
| Dupla | Equipe formada pelos nomes de duas pessoas. É guardada para ser reaproveitada; a ordem dos nomes não importa |
| Solista | Equipe de uma pessoa |
| Responsável da Equipe | Conta pessoal de um Membro que representa a Equipe. Obrigatório para toda Equipe escalada a partir da R4 (na Dupla, basta uma das duas pessoas) |
| Escala | Distribuição mensal das Equipes pelas missas de um mês |
| Fim de semana do mês | Sábado e domingo seguinte. Pertence ao mês do seu domingo e é identificado pela posição (1º a 5º) |
| Escala fixa da semana | Parte da Escala com as missas de segunda a sexta. É praticamente igual todos os meses |
| Missa especial | Missa fora dos horários padrão, ligada a uma data litúrgica. Pode substituir um horário padrão |
| Escala de partida | Última escala real feita fora do app, carregada uma única vez como base da primeira Escala do app |
| Música na Liturgia | Área pública com textos para a comunidade sobre a música na missa |
| Artigo | Texto da Música na Liturgia, apoiado em Documentos e revisado antes de publicar. Passa pelos estados Rascunho, Em revisão e Publicado |
| Link de prévia | Endereço que mostra ao revisor um Artigo Em revisão exatamente como ele ficará publicado, sem exigir conta |
| Documento / Citação | Fonte de autoridade (ex.: IGMR) e a referência numerada a ela feita por um Artigo (ex.: IGMR 47–48) |
| Biblioteca | Acervo restrito de músicas litúrgicas, alimentado pelos Membros |
| Música / Cifra | Item da Biblioteca e cada uma das suas versões com acordes. Uma Música tem zero ou mais Cifras |
| Sugestões para a missa | Leque de Músicas da Biblioteca por Parte da missa, filtrado pelo Tempo litúrgico da data |
| Parte da missa | Entrada, ato penitencial, glória, salmo, aclamação, ofertório, santo, cordeiro, comunhão e final |
| Tempo litúrgico | Advento, Natal, Quaresma, Páscoa e Tempo Comum, cada um com a sua cor |

| Sigla | Significado |
|---|---|
| PWA | *Progressive Web App*: site instalável na tela inicial, com funcionamento offline parcial |
| LGPD | Lei Geral de Proteção de Dados (Lei nº 13.709/2018) |
| CNBB | Conferência Nacional dos Bispos do Brasil |
| IGMR | Instrução Geral do Missal Romano |
| SC | Constituição *Sacrosanctum Concilium* (Concílio Vaticano II) |
| ChordPro | Formato de texto para cifras, com os acordes entre colchetes na letra |
| ADR | *Architecture Decision Record*: registro numerado de uma decisão de arquitetura |
| RF / RNF | Requisito funcional / Requisito não funcional |
| p95 | 95º percentil: o tempo que 95% das requisições não ultrapassam |
| RPO | *Recovery Point Objective*: a perda máxima de dados aceitável, medida em tempo |
| VM | Máquina virtual |

### 1.4 Referências

- Resumo de planejamento "Aplicativo da Pastoral da Música", versão 2, de 14/12/2026.
- Glossário do domínio: [CONTEXT.md](../../CONTEXT.md).
- Modelo de documento de visão do IBM DOORS Next.
- Documento de Visão do Bandejão (UnB/MDS, 2026), usado como referência de estrutura.
- [Documento de Requisitos](documento-de-requisitos-pastoral.md), que detalha os recursos deste documento em RF, RNF e RI.
- Fontes da Música na Liturgia:

| Documento | Autor | Uso principal |
|---|---|---|
| *Sacrosanctum Concilium* (SC), cap. VI | Concílio Vaticano II | Fundamentos da música sacra na liturgia |
| *Musicam Sacram* (1967) | Santa Sé | Instrução específica sobre a música na liturgia |
| Instrução Geral do Missal Romano (IGMR) | Santa Sé / CNBB (tradução) | Função de cada canto e de cada parte da missa |
| Estudos 79: A Música Litúrgica no Brasil | CNBB | Orientações para a realidade brasileira |
| Hinário Litúrgico e Diretório da Liturgia (anual) | CNBB | Tempos litúrgicos e orientações práticas |

### 1.5 Visão geral

O documento tem 11 seções, seguindo o modelo do IBM DOORS Next: Introdução (1), Posicionamento (2), Partes interessadas e usuários (3), Visão geral do produto (4), Recursos do produto (5), Restrições (6), Faixas de qualidade (7), Precedência e prioridade (8), Outros requisitos do produto (9), Requisitos de documentação (10) e Apêndice de atributos do recurso (11). Os requisitos detalhados estão no [Documento de Requisitos](documento-de-requisitos-pastoral.md).

---

## 2. Posicionamento

### 2.1 Oportunidade de negócio

A Pastoral da Música da Paróquia São Sebastião escala músicos para cerca de 70 missas por mês. A escala é montada manualmente pelo Coordenador, num modelo em Word ou Excel, e enviada no grupo de WhatsApp da pastoral. Como as datas e os nomes das equipes são digitados mês a mês, aparecem erros de digitação, e o histórico das escalas não fica estruturado para reaproveitamento.

Fora da escala, não existe um lugar comum para as cifras: cada membro busca as músicas do jeito que prefere, e de vez em quando surgem tons trocados e cifras erradas. A comunidade paroquial, por sua vez, tem pouco acesso a explicações simples sobre o papel da música na missa, e as formações da própria pastoral acontecem com pouca frequência.

O app propõe resolver isso com:

- montagem da Escala mensal a partir do mês anterior, por posição do fim de semana, com datas e nomes litúrgicos calculados e o PDF gerado no layout atual (R1);
- Artigos públicos sobre a música na liturgia, apoiados em documentos da Igreja e fáceis de compartilhar no WhatsApp (R2);
- uma Biblioteca de músicas litúrgicas com cifras transponíveis, alimentada pelos próprios Membros (R3);
- Sugestões de músicas para cada missa, conforme o tempo litúrgico e a parte da missa, além da consulta da própria escala e do aviso de falta (R4).

### 2.2 Descrição do problema

A montagem manual da escala, a falta de um acervo comum de cifras e a pouca informação acessível sobre a música litúrgica afetam o Coordenador, os músicos da pastoral e a comunidade paroquial. O impacto é:

- tempo gasto todo mês na montagem da escala e erros de digitação em datas e nomes de equipes;
- tons trocados e cifras divergentes entre os músicos;
- escolha de cantos pouco adequados à parte da missa ou ao tempo litúrgico, por falta de referência;
- formação litúrgica da comunidade restrita a encontros pouco frequentes.

Uma solução bem-sucedida seria uma PWA que reunisse a geração da escala, um acervo comum de cifras e textos públicos e confiáveis sobre a música na liturgia.

### 2.3 Instrução de posição do produto

Para a Pastoral da Música da Paróquia São Sebastião, que precisa montar a escala mensal com rapidez e sem erros e manter um acervo comum de músicas, e para a comunidade paroquial, que quer entender o papel da música na missa, o App da Pastoral da Música é uma plataforma web (PWA). Ele gera a escala a partir do mês anterior em poucos minutos, publica textos sobre música litúrgica apoiados em documentos da Igreja e oferece uma biblioteca de cifras transponíveis, classificadas por parte da missa e tempo litúrgico. Diferentemente do modelo em Word ou Excel e dos sites de cifras, o app conhece o calendário litúrgico e as regras da escala da pastoral e reúne tudo num só lugar.

A Música na Liturgia pode ser lida por qualquer pessoa, sem cadastro. A Escala e a Biblioteca exigem conta aprovada pelo Admin ou por um Coordenador.

---

## 3. Descrições das partes interessadas e do usuário

### 3.1 Demográficos de mercado

O público é local: a Pastoral da Música da Paróquia São Sebastião, no Gama (Brasília-DF), e a comunidade dessa paróquia. O grupo de WhatsApp da pastoral tem 59 participantes (dez/2026). Para o dimensionamento do sistema, considera-se uma margem de até 100 usuários. A paróquia celebra duas missas por dia de segunda a sábado e quatro aos domingos, o que dá cerca de 70 missas por mês a escalar. O número de Ministérios, Duplas e Solistas será levantado a partir das escalas reais na carga inicial (5.5).

### 3.2 Resumo das partes interessadas

| Nome | Representa | Função |
|---|---|---|
| Desenvolvedor | O autor do projeto, também músico da pastoral | Especifica, desenvolve, testa, opera e mantém o sistema; atua como Admin |
| Coordenação | Coordenador 1 e Coordenador 2 da pastoral | Usuários principais da Escala; aprovam contas, moderam a Biblioteca e decidem se o projeto é apresentado ao pároco antes de a parte pública ir ao ar |
| Membros da pastoral | Músicos dos Ministérios, Duplas e Solistas | Usuários da Biblioteca (R3) e da visão do músico (R4); alimentam o acervo |
| Revisor dos Artigos | Alguém da pastoral (um Coordenador ou outra pessoa) ou um padre ou diácono | Revisa cada Artigo antes da publicação |
| Comunidade paroquial | Fiéis da Paróquia São Sebastião e demais interessados | Leitores da Música na Liturgia |

### 3.3 Resumo do usuário

| Nome | Descrição | Parte interessada |
|---|---|---|
| Admin | O desenvolvedor, com acesso total | Desenvolvedor |
| Coordenador | Monta a Escala, aprova contas e modera a Biblioteca. Pode ser o Revisor dos Artigos | Coordenação |
| Membro | Músico com conta aprovada; consulta e alimenta a Biblioteca e, na R4, vê a escala da sua Equipe | Membros da pastoral |
| Visitante | Qualquer pessoa sem login; lê a Música na Liturgia | Comunidade paroquial |

Na R1, só os Coordenadores e o Admin usam o sistema de fato. O fluxo de cadastro já existe, mas o link só é divulgado aos Membros na R3.

### 3.4 Ambiente do usuário

- A escala é distribuída hoje como PDF no grupo de WhatsApp. O PDF gerado pelo app mantém esse canal e o layout atual: A4 deitado, logo da paróquia, título "PASTORAL DA MÚSICA – PARÓQUIA SÃO SEBASTIÃO / ESCALA DE <MÊS> – <ANO>", tabela de sábados, tabela de domingos (com o nome litúrgico em cima de cada coluna), tabela "Durante a semana", bloco de missas especiais e rodapé com os contatos para avisar faltas.
- Horários padrão das missas:

| Dia | Horários |
|---|---|
| Sábado | 07:30 e 18:30 |
| Domingo | 08h, 10h, 18h e 20h |
| Segunda a sexta (escala fixa) | 07:30 e 19:00 |

- Os links dos Artigos circulam no WhatsApp e são abertos sobretudo no celular, por pessoas de todas as idades e com pouca familiaridade com tecnologia.
- Os músicos consultam cifras no celular, muitas vezes durante o ensaio ou a própria missa, nem sempre com boa conexão.
- O sistema é pensado primeiro para celulares (telas a partir de 360 px) e também funciona no navegador do computador, que o Coordenador pode preferir para montar a escala.

### 3.5 Perfis das partes interessadas

**Desenvolvedor**
- **Representante:** Álvaro Bento.
- **Tipo:** estudante de Engenharia de Software e músico da pastoral, que desenvolve sozinho o backend, o frontend e o banco de dados.
- **Responsabilidades:** especificar, projetar, implementar, documentar, implantar e operar o sistema, incluindo os backups e a carga inicial de dados.
- **Critérios de sucesso:** a escala de março/2027 gerada pelo app e a Música na Liturgia no ar até 12/02/2027; código testado e documentado; aprender banco de dados durante o projeto.
- **Envolvimento:** execução direta do projeto.
- **Problemas/comentários:** prazo curto para uma pessoa só; pouca experiência com banco de dados; o sistema depende dele para continuar no ar (11.4).

**Coordenação (Coordenador 1 e Coordenador 2)**
- **Tipo:** usuários principais da R1, sem formação técnica.
- **Responsabilidades:** montar e publicar a escala mensal, aprovar e desativar contas, moderar a Biblioteca e, quando convidado, revisar Artigos; decidir se o projeto deve ser apresentado ao pároco. A coordenação muda a cada dois ou três anos, e o papel de Coordenador é dado e retirado pelo Admin.
- **Critérios de sucesso:** gerar a escala do mês em poucos minutos, sem erros de data ou de nome.
- **Envolvimento:** uso mensal da Escala e uso eventual da moderação; validação do produto.

**Membros da pastoral**
- **Tipo:** usuários frequentes a partir da R3.
- **Responsabilidades:** cadastrar Músicas e Cifras na Biblioteca; na R4, consultar a escala da sua Equipe e avisar faltas.
- **Critérios de sucesso:** achar a cifra certa, no tom certo, rapidamente.
- **Envolvimento:** consulta e contribuição para o acervo.

**Revisor dos Artigos**
- **Tipo:** alguém da pastoral (um Coordenador ou outra pessoa) ou um padre ou diácono.
- **Responsabilidades:** revisar o conteúdo doutrinário e litúrgico de cada Artigo antes da publicação.
- **Critérios de sucesso:** textos corretos, fiéis às fontes e compreensíveis para leigos.

**Comunidade paroquial**
- **Tipo:** leitores ocasionais, sem conta.
- **Critérios de sucesso:** entender, numa leitura curta, para que serve cada canto da missa.
- **Envolvimento:** leitura dos Artigos compartilhados.

### 3.6 Perfis do usuário

**Coordenador**
- **Tipo:** usuário mensal, com foco em rapidez.
- **Responsabilidades:** criar a Escala do mês, ajustar as trocas, revisar as Missas especiais e gerar o PDF.
- **Critérios de sucesso:** do clique em "Nova escala" ao PDF em até 3 minutos num mês com até 5 trocas (Seção 7).
- **Problemas/comentários:** hoje refaz o documento à mão todo mês.

**Membro**
- **Tipo:** usuário frequente, no celular.
- **Responsabilidades:** consultar e cadastrar Músicas e Cifras; na R4, ver a escala da sua Equipe e avisar faltas.
- **Critérios de sucesso:** encontrar a música adequada à parte da missa e ao tempo litúrgico e tocá-la no tom da Equipe.
- **Problemas/comentários:** hoje cada um busca as cifras numa fonte diferente.

**Visitante**
- **Tipo:** usuário casual, sem conta.
- **Responsabilidades:** nenhuma; lê a Música na Liturgia.
- **Critérios de sucesso:** abrir um link do WhatsApp e ler o Artigo sem cadastro.
- **Problemas/comentários:** não acessa a Escala nem a Biblioteca.

### 3.7 Principais necessidades da parte interessada ou do usuário

| Necessidade | Prioridade | Preocupação | Solução atual | Solução proposta |
|---|---|---|---|---|
| Montar a escala do mês com rapidez e sem erros | Alta | Retrabalho mensal e erros de digitação em datas e nomes | Modelo em Word ou Excel editado à mão e enviado no WhatsApp | Nova escala com cópia por posição, datas e nomes litúrgicos calculados, Equipes vindas de uma lista e PDF no layout atual (5.5 a 5.11) |
| Lembrar as datas especiais do calendário | Alta | Esquecer missas de Cinzas, Semana Santa, Natal etc. | Memória do Coordenador | Aviso de datas especiais calculado a partir da Páscoa (5.8) |
| Ter um acervo comum de cifras confiáveis | Média | Tons trocados e cifras divergentes | Cada membro busca onde prefere | Biblioteca com Cifras em ChordPro, transposição e moderação (5.17 a 5.21) |
| Escolher cantos adequados à missa | Média | Canto fora da parte da missa ou do tempo litúrgico | Experiência de cada músico | Classificação litúrgica e Sugestões para a missa (5.19, 5.24) |
| Entender o papel da música na missa | Alta | Pouca informação acessível para a comunidade | Formações presenciais pouco frequentes | Artigos públicos com citações das fontes (5.12 a 5.16) |
| Avisar uma falta rapidamente | Média | Falta descoberta em cima da hora | Mensagem avulsa no WhatsApp | Botão que abre o WhatsApp com mensagem pronta para o contato do rodapé (5.26) |

### 3.8 Alternativas e concorrência

| Alternativa | Principais pontos fortes | Principais pontos fracos |
|---|---|---|
| Word ou Excel + WhatsApp (escala atual) | Modelo pronto e conhecido pelo Coordenador | Montagem manual, erros de digitação, sem histórico estruturado |
| Cifra Club e outros sites de cifras | Acervo enorme e transposição | Versões diferentes entre os membros, tons trocados, sem classificação litúrgica |
| App Liturgia Diária (CNBB) e sites católicos | Fonte oficial do tempo litúrgico | Não explicam a função de cada canto para leigos e não guardam o acervo da pastoral |
| Formações presenciais da pastoral | Contato direto e tira-dúvidas | Pouco frequentes e sem registro para consulta |

---

## 4. Visão geral do produto

### 4.1 Perspectiva do produto

O app é um sistema web (PWA) independente e autocontido, com uma área pública e uma restrita:

- **Área pública:** a Música na Liturgia, aberta a qualquer pessoa sem login e renderizada no servidor ([ADR 0003](../adr/0003-area-publica-renderizada-no-servidor.md)). Os links dos Artigos mostram título, resumo e imagem na prévia do WhatsApp.
- **Área restrita:** a Escala e a Biblioteca, acessíveis só a contas aprovadas. Contas pendentes ou desativadas não veem conteúdo restrito.
- **Arquivos protegidos:** nenhum arquivo restrito fica acessível por link público. As imagens dos Artigos são públicas; os demais arquivos são servidos só depois da checagem de permissão.
- **Calendário litúrgico:** calculado a partir da data da Páscoa e de uma tabela de regras. É usado pela Escala (nomes litúrgicos e datas especiais), pela Música na Liturgia (tempo litúrgico atual) e pelas Sugestões para a missa.
- **Escala determinística:** a montagem não usa IA generativa. O sistema copia o mês anterior e aplica regras, e o PDF sai de um template.
- **Gravações apenas por link:** a Biblioteca guarda links do YouTube e do Spotify, sem receber arquivos de áudio ou de vídeo.

### 4.2 Resumo das capacidades

| Benefício para o usuário | Recursos de suporte | Release |
|---|---|---|
| Acesso controlado à área restrita, sem burocracia | Cadastro com aprovação, desativação e exclusão da própria conta (5.1 a 5.4) | R1 |
| Monta a escala do mês em poucos minutos | Nova escala por cópia, 5º fim de semana livre, trocas e PDF (5.5 a 5.11) | R1 |
| Não esquece as datas especiais | Calendário litúrgico com nomes e avisos de datas especiais (5.8) | R1 |
| Entende o papel da música na missa | Artigos públicos com documentos e citações (5.12 a 5.14) | R2 |
| Compartilha os textos no WhatsApp com boa apresentação | Prévia de links (5.16) | R2 |
| Encontra a cifra certa, no tom certo | Biblioteca com Cifras, transposição e busca (5.17 a 5.19) | R3 |
| Mantém o acervo confiável | Moderação e histórico de publicações (5.20, 5.21) | R3 |
| Escolhe cantos adequados à missa | Sugestões para a missa (5.24) | R4 |
| Sabe quando toca e avisa faltas com facilidade | Ver a própria escala e avisar falta (5.25, 5.26) | R4 |

### 4.3 Suposições e dependências

- **Dependência:** escalas reais de exemplo, fornecidas pelo desenvolvedor, para a carga inicial das Equipes e da Escala de partida (5.5). Sem elas, a primeira escala do app seria montada do zero.
- **Dependência:** apresentação do projeto à Coordenação antes de a Música na Liturgia ser divulgada. O Coordenador decide se é preciso levá-lo também ao pároco. Até essa aprovação, o sistema pode estar no ar, mas os Artigos não são divulgados.
- **Dependência:** revisão de cada Artigo por alguém da pastoral ou por um padre ou diácono antes da publicação. O revisor confere o texto e cada Citação contra a fonte oficial.
- **Suposição:** os Artigos são escritos pelo desenvolvedor com auxílio de um agente de IA, e não digitados do zero à mão; nenhum Artigo é publicado sem revisão humana (ADR 0001).
- **Dependência:** disponibilidade da VM gratuita na nuvem (4.4 e Seção 6).
- **Suposição:** os Coordenadores adotam o app no lugar do modelo em Word ou Excel a partir da escala de março/2027.
- **Suposição:** os Membros publicam Músicas e Cifras de boa-fé. A publicação é imediata e a moderação é feita depois, com o apoio do histórico de publicações.
- **Suposição:** a Escala fixa da semana muda pouco de um mês para o outro, e o 5º fim de semana nunca serve de base para a cópia do mês seguinte.
- **Regra de negócio:** cada missa recebe exatamente uma Equipe. Um Ministério é só um nome; o sistema não conhece os seus integrantes.
- **Regra de negócio:** o fim de semana pertence ao mês do seu domingo, e a cópia segue a posição do fim de semana no mês, não a data.

### 4.4 Custo e precificação

O app é um projeto pessoal, sem fins lucrativos e sem cobrança de uso. A meta é **custo zero**, com uma única exceção: o domínio `.com.br` (cerca de R$ 40 por ano), pago pelo desenvolvedor antes de a R1 entrar em produção. Sem ele, o servidor não emite o certificado do HTTPS e o remetente dos e-mails não pode ser autenticado (ADRs 0006 e 0009).

- **Hospedagem:** VM B2ats_v2 (2 vCPU, 1 GB de RAM), na região North Central US, da assinatura Azure for Students do desenvolvedor, com Docker Compose, Caddy, Gunicorn e PostgreSQL num container na própria VM. Sem Vercel e sem banco gerenciado. A assinatura dá US$ 100 de crédito por 12 meses, sem cartão de crédito, e é renovável todo ano enquanto o desenvolvedor for estudante. Com 1 GB, o PostgreSQL, o Django e o WeasyPrint ficam apertados e precisam de swap. A hospedagem é reavaliada no planejamento da R3 (ADR 0009).
- **Backup:** `pg_dump` diário, criptografado antes do envio e guardado no Google Drive de uma conta própria do projeto (não pessoal), com acesso restrito aos arquivos criados pelo próprio backup. Não pede cartão de crédito, então não há risco de cobrança.
- **E-mail:** Brevo, no plano gratuito, para os avisos de cadastro pendente, aprovação, recusa e recuperação de senha.

### 4.5 Licenciamento e instalação

O repositório é público no GitHub. O **código** e a **documentação** são licenciados sob **MIT** (arquivo [`LICENSE`](https://github.com/AlvaroBento12/app-pastoral-musica/blob/develop/LICENSE) na raiz), exceto as skills de terceiros em `skills/`, que mantêm a licença original de cada autor. Os **Artigos** da Música na Liturgia são licenciados sob **CC BY-NC-SA 4.0**: outras paróquias podem reutilizá-los com crédito, sem uso comercial e com a mesma licença. Como os Artigos ficam no banco de dados, e não no repositório, a licença é mostrada na página de cada Artigo (RF22.1), com a atribuição "Pastoral da Música – Paróquia São Sebastião". As citações dos documentos da Igreja seguem as regras de direitos autorais de cada editora (Seção 9.1).

Os Artigos são escritos **com auxílio de IA**, e não gerados 100% por ela: o desenvolvedor define o tema, a estrutura e as fontes, edita o texto e só o publica depois da revisão humana (ADR 0001). A licença cobre o texto final, resultado desse trabalho humano de escrita, edição e revisão.

Por ser PWA, a instalação é opcional e feita pelo próprio usuário, direto do navegador, a partir da URL do sistema.

---

## 5. Recursos do produto

A alocação de cada recurso está indicada abaixo (R1, R2, R3, R4 ou Backlog); impacto e esforço estão na Seção 8. Os requisitos funcionais (RF) correspondentes estão no [Documento de Requisitos](documento-de-requisitos-pastoral.md) (Seção 6, Matriz de Rastreabilidade).

### Épico 1 — Contas e acesso

- **5.1** Cadastro com conta pendente e aprovação pelo Admin ou por um Coordenador, sem confirmação de e-mail — R1
- **5.2** Login, saída da conta e recuperação de senha por e-mail — R1
- **5.3** Desativação de conta de quem sai da pastoral, com fim imediato do acesso — R1
- **5.4** Aviso de privacidade no cadastro e exclusão da própria conta (LGPD) — R1

### Épico 2 — Escala mensal

- **5.5** Cadastro de Equipes (Ministério, Dupla e Solista), com carga inicial a partir das escalas reais e da Escala de partida. Uma nova Dupla é guardada para reaproveitamento, sem duplicar se a ordem dos nomes mudar — R1
- **5.6** Nova escala: escolha do mês, cópia dos fins de semana 1 a 4 do mês anterior por posição e preenchimento da Escala fixa da semana — R1
- **5.7** 5º fim de semana vazio e destacado, para montagem livre pelo Coordenador — R1
- **5.8** Calendário litúrgico: nomes litúrgicos dos domingos (editáveis) e aviso de datas especiais (Cinzas, Semana Santa, Natal etc.), com a pergunta se o Coordenador quer adicionar missas — R1
- **5.9** Trocas em relação ao mês anterior (só as células que mudam) e Missas especiais no bloco de observações, inclusive as que substituem um horário padrão — R1
- **5.10** Geração do PDF no layout atual, liberada só quando não houver célula vazia, e histórico das escalas — R1
- **5.11** Rodapé com os contatos para avisar faltas, definido na primeira Escala montada no app e mantido até o Coordenador alterá-lo; cada escala guarda o rodapé que valia quando foi gerada — R1

### Épico 3 — Música na Liturgia

- **5.12** Artigos públicos, apresentados no estilo de um blog. Cada Artigo passa por Rascunho, Em revisão e Publicado. Em revisão, o revisor lê o Artigo por um link de prévia, sem precisar de conta, e só depois da aprovação o Admin o publica, registrando o Revisor e a data — R2
- **5.13** Documentos e Citações ligados aos Artigos, com uma página de Documentos que lista os Artigos que usam cada um — R2
- **5.14** Classificação dos Artigos por Parte da missa e Tempo litúrgico, com as mesmas listas da Biblioteca — R2
- **5.15** Tempo litúrgico atual (e a sua cor) nas páginas públicas, com o Artigo Publicado mais recente, inteiro, na página inicial — R2
- **5.16** Prévia de links no WhatsApp (título, resumo e imagem) — R2
- **5.31** Contador de visitas próprio, com banner de consentimento de cookies, visível ao Admin e aos Coordenadores — R2

### Épico 4 — Biblioteca de músicas

- **5.17** Cadastro de Músicas pelos Membros, com zero ou mais Cifras e links de gravação. A Cifra é importada pelo link de um site de cifras (ou copiando a página, quando o site bloquear) e convertida para ChordPro. A publicação é imediata, e o app avisa quando já existe uma Música com título parecido — R3
- **5.18** Transposição de tom com um clique e simplificação dos acordes no mesmo tom — R3
- **5.19** Classificação por Parte da missa, Tempo litúrgico e Evento (casamento, batismo, crisma, primeira eucaristia, exéquias, terço e adoração) e busca textual em português, que ignora acentos e plurais — R3
- **5.20** Moderação pelo Coordenador e pelo Admin. Editar uma Cifra cabe ao seu autor, ao Coordenador e ao Admin; remover, só ao Coordenador e ao Admin — R3
- **5.21** Histórico de publicações: quem publicou ou alterou cada Música e Cifra, e quando, visível ao Admin e aos Coordenadores — R3
- **5.22** Link de cada Música para o Artigo da sua Parte da missa — R3
- **5.23** Leitura offline da Biblioteca no PWA, com o cache apagado ao sair da conta — R3
- **5.32** Favoritas: cada Membro marca as Músicas que quer achar depois — R3
- **5.33** Consulta da Escala publicada por todos os Membros — R3

### Épico 5 — Visão do músico

- **5.24** Sugestões para a missa: leque de Músicas da Biblioteca por Parte da missa, filtrado pelo Tempo litúrgico da data. É só uma consulta e não registra o que a Equipe vai tocar — R4
- **5.25** Ver a própria escala: o Responsável da Equipe vê as missas da sua Equipe — R4
- **5.26** Avisar falta: abre o WhatsApp com uma mensagem pronta (Equipe, data e horário) para o contato do rodapé da escala — R4
- **5.34** Responsável obrigatório: toda Equipe escalada precisa de ao menos um Responsável com conta; as que não têm são apontadas ao Admin e aos Coordenadores, sem bloquear a Escala — R4

### Transversal

- **5.27** PWA e identidade visual: instalação, layout para celular a partir de 360 px e visual consistente com a paróquia — R1
- **5.28** Backup diário criptografado no Google Drive, com teste periódico de restore — R1

### Backlog

- **5.29** Falta registrada no app, com aviso aos Coordenadores e célula marcada como "a substituir"
- **5.30** *(retirado em 16/12/2026: o Coordenador avisa a publicação da escala no grupo de WhatsApp)*
- **5.35** Atalho "Compartilhar" do Android para enviar o link de uma cifra ao app
- **5.36** Rolagem automática da Cifra
- **5.37** Listas pessoais de Músicas

---

## 6. Restrições

- **Prazo:** R1 e R2 precisam estar em uso até 12/02/2027, com a escala de março/2027 gerada pelo app. A Quarta-feira de Cinzas de 2027 cai em 10/02, e a escala de março cobre a Quaresma e a Semana Santa (Páscoa em 28/03/2027).
- **Desenvolvimento individual:** uma única pessoa faz backend, frontend, banco de dados, infraestrutura e documentação, seguindo o mesmo processo de um projeto acadêmico (Seção 9.2).
- **Hospedagem gratuita com prazo e pouca memória:** a VM B2ats_v2 tem só 1 GB de RAM. O crédito do Azure for Students dura no máximo 12 meses, ou de 6 a 7 se a franquia gratuita não cobrir a VM, e depende de o desenvolvedor continuar estudante; quando ele acaba, a assinatura é desativada (4.4, ADR 0009).
- **Custo zero:** não há orçamento. O único gasto previsto é o domínio.
- **Sem IA generativa:** a montagem da escala é determinística.
- **Ministério sem integrantes:** o sistema não conhece quem pertence a cada Ministério. Por isso não detecta uma mesma pessoa escalada em duas Equipes no mesmo horário.
- **Gravações só por link:** a Biblioteca não recebe arquivos de áudio ou de vídeo.
- **Escopo:** restrito à Pastoral da Música da Paróquia São Sebastião. Eventos da paróquia e da pastoral estão fora do escopo.
- **Direitos autorais:** a Biblioteca é restrita aos Membros aprovados, sem fins lucrativos, e as gravações ficam só em links, o que mantém o risco baixo, mas não nulo. Abrir a Biblioteca para outras paróquias exige consultar um advogado antes. Os Artigos são escritos com palavras próprias, com citações curtas entre aspas e link para a fonte oficial.

---

## 7. Faixas de qualidade

Os requisitos não funcionais serão detalhados no Documento de Requisitos. A meta principal é a usabilidade da Escala; as demais metas também precisam ser cumpridas.

| Categoria | Meta |
|---|---|
| **Usabilidade da Escala (meta principal)** | Do clique em "Nova escala" ao PDF gerado em até **3 minutos** num mês com até 5 trocas, e em até **5 minutos** num mês com 5º fim de semana. Medido cronometrando um Coordenador numa sessão de teste |
| Desempenho | Páginas e API respondem em até 2 s em pelo menos 95% das requisições (p95), com 100 usuários simultâneos; o PDF da escala é gerado em até 10 s |
| Disponibilidade e recuperação | Pelo menos 95% do tempo, no melhor esforço; backup diário (RPO de 24 h) e restore testado periodicamente num banco limpo |
| Usabilidade geral | Interface funcional em telas a partir de 360 px; um Artigo abre direto do link do WhatsApp, sem login |
| Manutenibilidade | Cobertura mínima de 70% no backend e no frontend; nenhum achado crítico ou alto em aberto no bandit, no pip-audit e no Semgrep; testes de mutação e de sabotagem depois do lançamento |
| Segurança | Sessão em cookie HttpOnly; porta do banco fechada para a internet; nenhum arquivo restrito acessível por link público |

---

## 8. Precedência e prioridade

A priorização segue uma Matriz de Impacto × Esforço por recurso. A prioridade acompanha a release: **Alta** para R1 e R2 (compromisso para 12/02/2027), **Média** para R3 e R4 (desejáveis para a mesma data) e **Baixa** para o Backlog. Se faltar tempo, a leitura offline (5.23) é o primeiro item da R3 a ser adiado.

| Item (Seção 5) | Release | Prioridade | Impacto | Esforço |
|---|---|---|---|---|
| 5.1 Cadastro com conta pendente e aprovação | R1 | Alta | Alto | Baixo |
| 5.2 Login, saída da conta e recuperação de senha | R1 | Alta | Alto | Baixo |
| 5.3 Desativação de conta | R1 | Alta | Alto | Baixo |
| 5.4 Aviso de privacidade e exclusão da própria conta | R1 | Alta | Alto | Baixo |
| 5.5 Cadastro de Equipes e carga inicial | R1 | Alta | Alto | Baixo |
| 5.6 Nova escala com cópia por posição e escala fixa | R1 | Alta | Alto | Alto |
| 5.7 5º fim de semana para montagem livre | R1 | Alta | Alto | Baixo |
| 5.8 Calendário litúrgico e datas especiais | R1 | Alta | Alto | Alto |
| 5.9 Trocas e Missas especiais | R1 | Alta | Alto | Baixo |
| 5.10 Geração do PDF e histórico | R1 | Alta | Alto | Alto |
| 5.11 Rodapé fixo e editável | R1 | Alta | Baixo | Baixo |
| 5.27 PWA e identidade visual | R1 | Alta | Alto | Alto |
| 5.28 Backup diário criptografado | R1 | Alta | Alto | Baixo |
| 5.12 Artigos públicos com revisão | R2 | Alta | Alto | Baixo |
| 5.13 Documentos e Citações | R2 | Alta | Alto | Baixo |
| 5.14 Classificação litúrgica dos Artigos | R2 | Alta | Alto | Baixo |
| 5.15 Tempo litúrgico atual | R2 | Alta | Baixo | Baixo |
| 5.16 Prévia de links no WhatsApp | R2 | Alta | Alto | Alto |
| 5.31 Contador de visitas | R2 | Alta | Baixo | Baixo |
| 5.17 Cadastro de Músicas e Cifras pelos Membros | R3 | Média | Alto | Alto |
| 5.18 Transposição de tom | R3 | Média | Alto | Baixo |
| 5.19 Classificação e busca em português | R3 | Média | Alto | Baixo |
| 5.20 Moderação | R3 | Média | Alto | Baixo |
| 5.21 Histórico de publicações | R3 | Média | Alto | Baixo |
| 5.22 Link da Música para o Artigo | R3 | Média | Baixo | Baixo |
| 5.23 Leitura offline | R3 | Média | Baixo | Alto |
| 5.32 Favoritas | R3 | Média | Baixo | Baixo |
| 5.33 Consulta da Escala pelos Membros | R3 | Média | Alto | Baixo |
| 5.24 Sugestões para a missa | R4 | Média | Alto | Baixo |
| 5.25 Ver a própria escala | R4 | Média | Alto | Baixo |
| 5.26 Avisar falta pelo WhatsApp | R4 | Média | Alto | Baixo |
| 5.34 Responsável obrigatório | R4 | Média | Alto | Baixo |
| 5.29 Falta registrada no app | Backlog | Baixa | Baixo | Alto |
| 5.35 Compartilhar cifra no Android | Backlog | Baixa | Baixo | Baixo |
| 5.36 Rolagem automática da Cifra | Backlog | Baixa | Baixo | Baixo |
| 5.37 Listas pessoais | Backlog | Baixa | Baixo | Baixo |

---

## 9. Outros requisitos do produto

### 9.1 Padrões aplicáveis

- **LGPD (Lei nº 13.709/2018):** o sistema coleta das contas só nome e e-mail e guarda também os nomes das Duplas e dos Solistas e os telefones do rodapé da Escala. Mostra um aviso de privacidade no cadastro, permite que o usuário exclua a própria conta e só grava o cookie de visitas da área pública com consentimento. Os backups são criptografados antes de sair do servidor.
- **Direitos autorais:** os documentos da Santa Sé estão disponíveis em vatican.va, e as traduções e publicações da CNBB têm direitos de editora. Os Artigos usam palavras próprias, citações curtas entre aspas com a referência (ex.: IGMR 47–48) e link para a fonte oficial.

### 9.2 Requisitos de sistema

- Entrega como PWA, o que exige navegador compatível (instalação na tela inicial e service workers), no celular e no computador.
- **Backend:** Python, Django e Django REST Framework; o Django Admin serve de painel do Admin e de editor dos Artigos. O corpo dos Artigos é guardado em Markdown e convertido para HTML com sanitização, e a revisão é feita por link de prévia ([ADR 0001](../adr/0001-artigos-em-markdown-com-revisao-por-link-de-previa.md)).
- **Frontend:** Vue 3, Vite e Pinia, com vite-plugin-pwa; ChordSheetJS para ler, exibir e transpor as Cifras.
- **Banco de dados:** PostgreSQL em desenvolvimento, CI e produção, via Docker; busca textual em português com o full-text search do PostgreSQL. As regras do domínio viram constraints no banco sempre que possível (ex.: uma Equipe por missa).
- **PDF:** WeasyPrint, a partir de um template HTML/CSS do Django.
- **Calendário litúrgico:** `dateutil.easter` e uma tabela de regras.
- **Processo:** Documento de Visão, Documento de Requisitos (RF/RNF), backlog com IDs, glossário (CONTEXT.md), modelo C4, ADRs numeradas, contrato OpenAPI, GitFlow, Conventional Commits, TDD, CI com lint, testes, segurança e contrato, e CD com deploy na VM via SSH.

### 9.3 Requisitos de desempenho

Estão na Seção 7 e serão detalhados no Documento de Requisitos.

### 9.4 Requisitos ambientais

Não aplicável: é uma aplicação web acessada pelo navegador, sem requisitos ambientais de hardware.

---

## 10. Requisitos de documentação

### 10.1 Notas sobre a liberação, arquivo README

O README técnico descreve como rodar o projeto em desenvolvimento, fazer o deploy na VM e restaurar um backup. As notas de cada release seguem o histórico de commits convencionais.

### 10.2 Ajuda on-line

Não aplicável: não haverá ajuda on-line dentro do app. No lugar dela, há um **Guia do coordenador** de uma página (montar a escala, aprovar contas e publicar um Artigo), entregue na R1 e atualizado a cada release.

### 10.3 Guias de instalação

Um guia de instalação do PWA no Android e no iOS será entregue na R3, quando os Membros passarem a usar o app.

### 10.4 Rotulagem e empacotamento

Não aplicável nesta fase. O nome do produto e o ícone do PWA estão em aberto.

---

## 11. Apêndice 1 — Atributos do recurso

### 11.1 Status

- **R1 a R4:** propostos.
- **Backlog:** proposto, sem data.

### 11.2 Benefício

- **Alto impacto:** importante ou crítico para a pastoral ou para a comunidade.
- **Baixo impacto:** útil, sem impacto significativo se não for entregue.

### 11.3 Esforço

Definido pela Matriz de Impacto × Esforço: esforço baixo ou alto por item (Seção 8). Não há estimativas numéricas de tempo nem pontos de história.

### 11.4 Risco

- **Prazo apertado para uma pessoa só:** cerca de 8 semanas para R1 e R2, com o processo completo. Mitigação: R3 e R4 como desejáveis, e a leitura offline como primeiro corte.
- **Hospedagem apertada ou com prazo:** a B2ats_v2 pode ficar sem memória num pico, e o crédito do Azure for Students pode acabar ou deixar de ser renovado. Mitigação: swap e limite de memória por serviço, saldo do crédito conferido todo mês, aumento da VM ou migração com o backup, e reavaliação no planejamento da R3.
- **Dependência do desenvolvedor:** só uma pessoa conhece e opera o sistema. Mitigação: README, ADRs e backup numa conta do projeto, não pessoal.
- **Adoção pela Coordenação:** se a montagem não for mais rápida que no Word ou Excel, o app não substitui o processo atual. Mitigação: meta de 3 minutos, medida com um Coordenador.
- **Erro no calendário litúrgico:** datas móveis e solenidades podem gerar nomes ou avisos errados. Mitigação: testes com anos conhecidos e nome litúrgico editável pelo Coordenador.
- **Grafia diferente nos nomes das Duplas:** o mesmo nome digitado de formas diferentes (ex.: "Joao" e "João") cria Duplas duplicadas. Mitigação: sugestão de nomes já usados durante a digitação.
- **Conteúdo inadequado ou incorreto na Biblioteca:** como a publicação é imediata, uma Cifra errada fica visível até a moderação. Mitigação: histórico de publicações e remoção pelos Coordenadores e pelo Admin.
- **Conteúdo litúrgico incorreto nos Artigos:** mitigado pela revisão antes da publicação.
- **Citações erradas ou inventadas pela IA:** o agente de IA usado na escrita dos Artigos pode errar o número do parágrafo citado ou atribuir a um Documento algo que ele não diz, o que compromete a credibilidade de textos que se apresentam como baseados em fontes de autoridade. Mitigação: cada Citação tem link para a fonte oficial, e o revisor confere cada uma contra a fonte antes de aprovar (ADR 0001).
- **Direitos autorais das Cifras:** risco baixo, mas não nulo (Seção 6).
- **Sites de cifras bloqueiam a importação:** o Cifra Club e o cifras.com.br recusaram o acesso automático num teste de dezembro/2026. Mitigação: importador único por link, com copiar e colar a página como alternativa; o sistema não contorna os bloqueios.
- **Perda de dados:** perder o histórico de escalas quebra a cópia do mês seguinte. Mitigação: backup diário fora da VM, volume Docker nomeado e teste de restore.

### 11.5 Estabilidade

Não decidido até este momento do projeto.

### 11.6 Liberação de destino

Conforme a Seção 8: R1 e R2 (compromisso para 12/02/2027), R3 e R4 (desejáveis para 12/02/2027) e Backlog (futuro, sem data).

### 11.7 Designado para

Todos os recursos são de responsabilidade do desenvolvedor.

### 11.8 Motivo

A priorização se baseia na Matriz de Impacto × Esforço por recurso, proposta durante a elaboração deste documento e aceita pelo desenvolvedor. A divisão entre compromisso (R1 e R2) e desejável (R3 e R4) vem do prazo de 12/02/2027 e da necessidade de gerar pelo app a escala de março/2027, que cobre a Quaresma e a Semana Santa.
