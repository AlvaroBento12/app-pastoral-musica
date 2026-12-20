# Pastoral da Música — Glossário do domínio

Linguagem comum do app da Pastoral da Música da Paróquia São Sebastião (Gama, Brasília-DF). Este arquivo é só um glossário: não descreve implementação.

## Pessoas e acesso

**Admin**:
Quem mantém o sistema. É uma pessoa só, permanente. Aprova contas, dá e retira o papel de Coordenador e tem acesso total. Não pode ser desativado nem excluir a própria conta.

**Coordenador**:
Responsável pela pastoral. Monta as Escalas, aprova contas de membros e modera o conteúdo. A pastoral tem dois coordenadores, e a coordenação muda a cada dois ou três anos. Recebe e perde o papel pelo Admin. Todo Coordenador também é Membro.
_Evite_: líder, gestor

**Membro**:
Músico da pastoral com conta aprovada. Tem acesso ao conteúdo restrito.
_Evite_: usuário (genérico demais), músico (quando o assunto é a conta)

**Visitante**:
Qualquer pessoa que usa o app sem estar logada. Lê a Música na Liturgia; não vê a Escala nem a Biblioteca.

**Conta pendente**:
Conta cadastrada que ainda não foi aprovada por um Admin ou Coordenador. Não vê conteúdo restrito. Não há confirmação de e-mail: a aprovação é o único passo. Recusada ou sem decisão em 30 dias, é excluída.

**Conta desativada**:
Conta de quem saiu da pastoral. O acesso acaba imediatamente. Pode ser reativada, e o e-mail continua preso a ela: quem volta à pastoral é reativado, sem novo cadastro.

## Escala

**Escala**:
Distribuição mensal das Equipes pelas Missas de um mês. Está sempre em um de dois estados: Escala em montagem ou Escala publicada. A última Escala publicada é a base do mês seguinte.

**Escala em montagem**:
Escala ainda sendo preparada pelo Coordenador. Só existe uma por vez, sempre do mês seguinte ao da última Escala publicada. Pode ser excluída.
_Evite_: rascunho (é estado do Artigo)

**Escala publicada**:
Escala liberada para gerar o PDF. Continua editável (trocas no meio do mês); vale sempre a versão atual, sem versões anteriores guardadas.

**Célula**:
Um horário de Missa de uma Escala, com a sua Equipe. Célula vazia impede a geração do PDF.

**Fim de semana do mês**:
Um sábado e o domingo seguinte. Pertence ao mês do seu domingo (ex.: sábado 31/05 entra na Escala de junho). É identificado pela posição no mês (1º a 5º), não pela data.

**Período da Escala**:
Dias cobertos por uma Escala: do sábado do seu 1º Fim de semana do mês até a sexta-feira anterior ao 1º Fim de semana do mês seguinte. As Missas especiais de uma Escala caem dentro do seu Período (ex.: o 01/01 pode entrar na Escala de dezembro).

**5º fim de semana**:
Existe só nos meses com cinco domingos. É montado livremente pelo Coordenador e nunca serve de base para a cópia do mês seguinte.

**Escala fixa da semana**:
Parte da Escala que cobre as Missas de segunda a sexta: uma grade sem datas, de cinco dias por dois horários, que vale para todas as semanas do mês. É praticamente igual todos os meses.
_Evite_: escala semanal

**Missa especial**:
Celebração fora dos horários padrão, ligada a uma data do calendário litúrgico (ex.: Cinzas, Semana Santa, Natal). Tem uma data dentro do Período da Escala e um ou mais horários, cada um com a sua Equipe; o horário pode faltar (ex.: Sexta-feira Santa). Aparece no bloco de Missas especiais da Escala. Quando substitui um horário de sábado ou domingo (ex.: Sábado de Aleluia às 20h no lugar das 18h30), a própria Célula passa a mostrar o novo horário. A Escala fixa da semana nunca muda por causa dela.

**Nome litúrgico**:
Nome de cada sábado e de cada domingo da Escala no calendário litúrgico (ex.: "XIX Domingo do Tempo Comum"), em algarismos romanos. O do domingo é calculado a partir da data da Páscoa; o sábado recebe o mesmo, salvo quando ele próprio é uma data especial (ex.: "Sábado de Aleluia"). Os dois podem ser editados pelo Coordenador, separadamente.

**Data especial**:
Data do calendário litúrgico que dá nome ao sábado ou ao domingo da Escala, dispara o aviso de Missa especial, ou as duas coisas. Pode ser móvel (ligada à Páscoa, mantida pelo Admin), fixa e recorrente (mesmo dia e mês todo ano) ou avulsa (uma data de um ano só); as fixas e as avulsas podem ser incluídas pelo Coordenador.

**Rodapé da Escala**:
Frase fixa seguida dos contatos (nome e telefone) para avisar faltas. Sempre aparece no PDF. São definidos pelo Coordenador na primeira Escala montada no app e permanecem iguais até ele mudá-los. Cada Escala gerada guarda o rodapé que estava valendo quando ela foi gerada.

**Escala de partida**:
Última escala real feita fora do app (fevereiro/2027), digitada uma única vez pelo Admin na tela de montagem. Não gera PDF. É a base da primeira Escala montada no app, que já segue a cópia por posição como qualquer outro mês.
_Evite_: primeira escala

**Equipe**:
Unidade escalada numa Missa. Cada Missa recebe exatamente uma Equipe. Desativar uma Equipe não a remove das Escalas antigas; só uma Equipe que nunca foi escalada pode ser excluída. Renomear um Ministério muda o nome em todas as Escalas.
_Evite_: grupo (quando o assunto é a escala)

**Ministério**:
Equipe de três ou mais pessoas, identificada só pelo seu nome. O sistema não conhece os integrantes.

**Dupla**:
Equipe formada pelos nomes de duas pessoas. Toda nova Dupla é guardada para ser reaproveitada; a mesma dupla com os nomes em outra ordem continua sendo a mesma. Com outros nomes, é outra Dupla.

**Solista**:
Equipe de uma pessoa, identificada pelo nome dela.

**Nome de pessoa**:
Nome usado nas Duplas e nos Solistas. Dois nomes que diferem só em maiúsculas, acentos ou espaços são o mesmo nome. Quando duas pessoas têm o mesmo primeiro nome (ex.: Lucas Prado e o Lucas de "Lucas e Marina"), o nome é escrito completo.

**Responsável da Equipe**:
Conta pessoal de um Membro que representa a Equipe; não existe login compartilhado da Equipe. Uma Equipe pode ter um ou mais Responsáveis; no Solista, é a própria pessoa, e na Dupla, basta uma das duas (o desejável é que as duas tenham conta). É opcional enquanto só o Coordenador usa o sistema; depois, toda Equipe escalada deve ter ao menos um Responsável com conta ativa, e a Equipe sem Responsável é apontada ao Admin e aos Coordenadores, sem impedir a publicação da Escala. Se o Responsável sai da pastoral, a Equipe continua existindo e o Coordenador indica outro. Pode pedir a desativação da Equipe, que o Coordenador ou o Admin aprova.

## Música na Liturgia

**Música na Liturgia**:
Área pública com textos para a comunidade paroquial sobre a música na missa e nas celebrações: a função de cada canto, o seu uso e os tempos litúrgicos.
_Evite_: formação (a pastoral já usa esse nome para os seus encontros)

**Artigo**:
Texto da Música na Liturgia. Cita os Documentos em que se apoia e só é publicado depois de revisado por alguém da pastoral ou por um padre ou diácono. Está sempre em um de três estados: Rascunho, Em revisão ou Publicado.

**Rascunho**:
Artigo ainda em preparação pelo autor. Não é visível para ninguém além de quem edita.

**Em revisão**:
Artigo entregue ao revisor, que o lê pelo Link de prévia. Volta a Rascunho se precisar de correções.

**Publicado**:
Artigo aprovado pelo revisor e visível na área pública. Correções pequenas são feitas direto, com a data de atualização. Mudanças de conteúdo ou de Citação passam por nova revisão enquanto a versão publicada continua no ar; se a revisão apontar um erro grave, o Artigo sai do ar e volta a Rascunho.

**Link de prévia**:
Endereço que mostra um Artigo Em revisão exatamente como ele ficará publicado. O revisor o abre sem conta. Deixa de funcionar quando o Artigo é publicado ou volta a Rascunho.

**Revisor**:
Pessoa da pastoral, ou padre ou diácono, que aprova um Artigo antes da publicação. Confere o texto e cada Citação contra a fonte oficial. O nome e a data da revisão ficam registrados, mas não aparecem na área pública.

**Documento**:
Fonte de autoridade citada pelos Artigos (ex.: IGMR, Sacrosanctum Concilium, Estudos 79 da CNBB).

**Citação**:
Referência de um Artigo a um trecho numerado de um Documento (ex.: IGMR 47–48). Acompanha o link para a fonte oficial, para que possa ser conferida.

## Biblioteca

**Biblioteca**:
Acervo restrito aos Membros com as músicas litúrgicas que podem ser tocadas nas missas. Os próprios Membros alimentam o acervo, e o Coordenador modera.

**Música**:
Item da Biblioteca. Tem a letra, zero ou mais Cifras, links de gravação e classificação por Parte da missa, Tempo litúrgico e Evento. A mesma canção em outro tom ou com outra harmonia continua sendo a mesma Música. Uma Música sem Cifra convida os Membros a enviar uma.

**Cifra**:
Versão da letra com acordes de uma Música. Pode ser transposta para outro tom e simplificada (sem extensões nem inversões, no mesmo tom) na hora da leitura, sem alterar a Cifra guardada. Qualquer Membro pode acrescentar uma Cifra a uma Música. Editar a Cifra cabe ao seu autor, ao Coordenador e ao Admin; removê-la, só ao Coordenador e ao Admin.

**Favorita**:
Música que um Membro marcou para achar depois. Cada Membro tem as suas, e ninguém mais as vê. Não é repertório: não diz o que será tocado.

**Histórico de publicações**:
Registro de quem publicou ou alterou cada Música da Biblioteca, e quando. Usado pelo Admin e pelo Coordenador para moderar.

**Sugestões para a missa**:
Leque de Músicas da Biblioteca para uma missa, separadas por Parte da missa e filtradas pelo Tempo litúrgico da data. É só uma consulta: não registra o que a Equipe vai tocar.
_Evite_: repertório (sugere uma lista do que será tocado, que não existe)

## Classificação litúrgica

**Parte da missa**:
Momento da celebração ao qual um canto pertence: entrada, ato penitencial, glória, salmo, aclamação, ofertório, santo, cordeiro, comunhão e final.

**Evento**:
Celebração fora da missa dominical em que uma Música pode ser usada: casamento, batismo, crisma, primeira eucaristia, exéquias, terço e adoração. Classifica Músicas; não tem relação com a Escala.

**Tempo litúrgico**:
Período do ano litúrgico (Advento, Natal, Quaresma, Páscoa, Tempo Comum), com sua cor.
