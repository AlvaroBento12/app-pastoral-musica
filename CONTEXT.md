# Pastoral da Música — Glossário do domínio

Linguagem comum do app da Pastoral da Música da Paróquia São Sebastião (Gama, Brasília-DF). Este arquivo é só um glossário: não descreve implementação.

## Pessoas e acesso

**Admin**:
Quem mantém o sistema. Aprova contas e tem acesso total.

**Coordenador**:
Responsável pela pastoral. Monta as Escalas, aprova contas de membros e modera o conteúdo. A pastoral tem dois coordenadores.
_Evite_: líder, gestor

**Membro**:
Músico da pastoral com conta aprovada. Tem acesso ao conteúdo restrito.
_Evite_: usuário (genérico demais), músico (quando o assunto é a conta)

**Conta pendente**:
Conta cadastrada que ainda não foi aprovada por um Admin ou Coordenador. Não vê conteúdo restrito.

**Conta desativada**:
Conta de quem saiu da pastoral. O acesso acaba imediatamente.

## Escala

**Escala**:
Distribuição mensal das Equipes pelas Missas de um mês. Fica no histórico depois de gerada e serve de base para o mês seguinte.

**Fim de semana do mês**:
Um sábado e o domingo seguinte. Pertence ao mês do seu domingo (ex.: sábado 31/05 entra na Escala de junho). É identificado pela posição no mês (1º a 5º), não pela data.

**5º fim de semana**:
Existe só nos meses com cinco domingos. É montado livremente pelo Coordenador e nunca serve de base para a cópia do mês seguinte.

**Escala fixa da semana**:
Parte da Escala que cobre as Missas de segunda a sexta. É praticamente igual todos os meses.
_Evite_: escala semanal

**Missa especial**:
Missa fora dos horários padrão, ligada a uma data do calendário litúrgico (ex.: Cinzas, Semana Santa, Natal). Pode substituir um horário padrão (ex.: Sábado de Aleluia às 20h no lugar das 18h30). Aparece no bloco de observações da Escala.

**Nome litúrgico**:
Nome do domingo no calendário litúrgico (ex.: "XIX Domingo do Tempo Comum"). É calculado a partir da data da Páscoa e pode ser editado pelo Coordenador.

**Rodapé da Escala**:
Contatos para avisar faltas. São definidos pelo Coordenador na primeira Escala montada no app e permanecem iguais até ele mudá-los. Cada Escala gerada guarda o rodapé que estava valendo quando ela foi gerada.

**Escala de partida**:
Última escala real feita fora do app, carregada uma única vez no histórico. É a base da primeira Escala montada no app, que já segue a cópia por posição como qualquer outro mês.
_Evite_: primeira escala

**Equipe**:
Unidade escalada numa Missa. Cada Missa recebe exatamente uma Equipe. Desativar uma Equipe não a remove das Escalas antigas.
_Evite_: grupo (quando o assunto é a escala)

**Ministério**:
Equipe de três ou mais pessoas, identificada só pelo seu nome. O sistema não conhece os integrantes.

**Dupla**:
Equipe formada pelos nomes de duas pessoas. Toda nova Dupla é guardada para ser reaproveitada; a mesma dupla com os nomes em outra ordem continua sendo a mesma.

**Solista**:
Equipe de uma pessoa, identificada pelo nome dela.

**Responsável da Equipe**:
Conta de um Membro que representa a Equipe. Basta uma conta por Equipe. É opcional enquanto só o Coordenador usa o sistema. Se o Responsável sai da pastoral, a Equipe continua existindo e o Coordenador indica outro.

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
Artigo aprovado pelo revisor e visível na área pública.

**Link de prévia**:
Endereço que mostra um Artigo Em revisão exatamente como ele ficará publicado. O revisor o abre sem conta. Deixa de funcionar quando o Artigo é publicado ou volta a Rascunho.

**Revisor**:
Pessoa da pastoral, ou padre ou diácono, que aprova um Artigo antes da publicação. Confere o texto e cada Citação contra a fonte oficial.

**Documento**:
Fonte de autoridade citada pelos Artigos (ex.: IGMR, Sacrosanctum Concilium, Estudos 79 da CNBB).

**Citação**:
Referência de um Artigo a um trecho numerado de um Documento (ex.: IGMR 47–48). Acompanha o link para a fonte oficial, para que possa ser conferida.

## Biblioteca

**Biblioteca**:
Acervo restrito aos Membros com as músicas litúrgicas que podem ser tocadas nas missas. Os próprios Membros alimentam o acervo, e o Coordenador modera.

**Música**:
Item da Biblioteca. Tem uma ou mais Cifras, links de gravação e classificação por Parte da missa e Tempo litúrgico. A mesma canção em outro tom ou com outra harmonia continua sendo a mesma Música.

**Cifra**:
Versão da letra com acordes de uma Música. Pode ser transposta para outro tom na hora da leitura. Qualquer Membro pode acrescentar uma Cifra a uma Música. Editar a Cifra cabe ao seu autor, ao Coordenador e ao Admin; removê-la, só ao Coordenador e ao Admin.

**Histórico de publicações**:
Registro de quem publicou ou alterou cada Música da Biblioteca, e quando. Usado pelo Admin e pelo Coordenador para moderar.

**Sugestões para a missa**:
Leque de Músicas da Biblioteca para uma missa, separadas por Parte da missa e filtradas pelo Tempo litúrgico da data. É só uma consulta: não registra o que a Equipe vai tocar.
_Evite_: repertório (sugere uma lista do que será tocado, que não existe)

## Classificação litúrgica

**Parte da missa**:
Momento da celebração ao qual um canto pertence: entrada, ato penitencial, glória, salmo, aclamação, ofertório, santo, cordeiro, comunhão e final.

**Tempo litúrgico**:
Período do ano litúrgico (Advento, Natal, Quaresma, Páscoa, Tempo Comum), com sua cor.
