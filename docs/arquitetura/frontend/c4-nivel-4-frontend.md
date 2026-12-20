# Arquitetura C4 — Nível 4 (Fluxos detalhados do frontend) — App da Pastoral da Música

> Detalha os fluxos mais complexos da **PWA — Área restrita**, desenhada no
> [Nível 3 do frontend](c4-nivel-3-frontend.md). Os nomes das telas, das
> stores e dos serviços são os do Nível 3; os endpoints e os erros do
> backend são os dos Níveis 4 do backend
> ([Contas](../backend/c4-nivel-4-contas.md), [Escala](../backend/c4-nivel-4-escala.md),
> [Biblioteca](../backend/c4-nivel-4-biblioteca.md)).
>
> Como no frontend do Bandejão, os fluxos usam `sequenceDiagram`, que é o
> tipo do Mermaid feito para mostrar a ordem das chamadas. A exceção é o
> Leitor de Cifra (4e), que não tem chamadas à rede: ali o que importa são as
> funções do `motorCifra`, por isso ele usa `classDiagram`, como os Níveis 4
> do backend.
>
> **Contrato com o backend.** Os códigos de resposta seguem a proposta do
> Nível 3 do frontend (401, 403, 409, 400 e 429). Os erros de regra de
> negócio chegam como **400 com um campo `codigo`** (por exemplo,
> `escala_incompleta` ou `site_bloqueou`), para que a tela trate cada um de
> um jeito. Os nomes finais dos códigos ficam no contrato OpenAPI.
> *(proposta deste diagrama)*

## Critério de escolha dos fluxos

O C4 Model recomenda o Nível 4 só onde o código concentra complexidade. Aqui
entra o fluxo que tem pelo menos dois destes três pontos, o mesmo critério
do frontend do Bandejão:

- **(a)** depende de algo fora do controle do app: outra pessoa editando ao
  mesmo tempo, a rede, um site de terceiros, o navegador ou outro app do
  aparelho;
- **(b)** trata um dado pessoal ou sensível (RNF08);
- **(c)** tem mais de um desfecho que a tela precisa tratar de forma
  diferente.

| Fluxo | (a) | (b) | (c) | Release |
|---|---|---|---|---|
| **4a** Montagem: troca de Equipe e edição simultânea | outra pessoa salvando | Nomes de pessoa | troca salva, versão desatualizada, nome repetido | R1 |
| **4b** Prévia, publicação e PDF | o navegador e o Safari do iOS | — | publicada, Células vazias, versão desatualizada, PDF com falha | R1 |
| **4c** Cadastro de Cifra com importação | o site de cifras | — | prévia, site bloqueou, cifra não encontrada, endereço proibido | R3 |
| **4d** Acervo offline e saída da conta | a rede | o acervo e as escolhas no aparelho | atualizado, sem mudança, offline, sessão encerrada | R3 |
| **4e** Leitor de Cifra | — | — | — | R3 |
| **4f** Avisar falta | o WhatsApp do aparelho | telefones do Rodapé | um contato ou vários | R4 |

O **4e** não passa no critério, mas entra porque a transposição e a
simplificação são módulos críticos do RNF07 no frontend: é o código com mais
regras da PWA (RN16, RN17). Os demais fluxos — entrar, cadastro de conta,
recuperação de senha, aprovação de contas, busca da Biblioteca, Favoritas,
moderação, relatório de visitas e Sugestões — são pedido e resposta em
linha reta e já estão cobertos pelo padrão do Nível 3 (tela → store →
`apiClient` → API).

---

## 4a — Montagem: troca de Equipe e edição simultânea (R1)

É o fluxo mais usado da R1: o Coordenador abre a Escala em montagem e troca
a Equipe das Células, às vezes ao mesmo tempo que o outro Coordenador
(RF14.2).

```mermaid
sequenceDiagram
  actor C as Coordenador
  participant MV as MontagemEscalaView
  participant ES as escalaStore
  participant AC as apiClient
  participant BE as Aplicação Django

  C->>MV: Abre a Escala em montagem
  MV->>ES: abrir(id)
  ES->>AC: GET /api/escalas/{id}/
  AC->>BE: HTTPS + cookie
  BE-->>AC: 200 com Células, Missas especiais, Rodapé e versao
  AC-->>ES: Escala
  ES-->>MV: mostra as tabelas, vazias e trocadas em destaque

  C->>MV: Toca numa Célula e digita "auro"
  MV->>ES: sugerir("auro"), 300 ms depois da última tecla
  ES->>AC: GET /api/nomes-de-pessoa/?busca=auro
  AC-->>ES: Equipes ativas e Nomes de pessoa que contêm o texto
  ES-->>MV: lista de sugestões
  C->>MV: Escolhe "Aurora" ou informa uma Dupla nova

  MV->>ES: trocar(celula, equipe ou nomes novos)
  ES->>AC: PATCH /api/escalas/{id}/celulas/ com versao e trocas
  AC->>BE: HTTPS/JSON + CSRF
  alt troca aceita
    BE-->>AC: 200 com as Células alteradas e a nova versao
    AC-->>ES: resultado
    ES-->>ES: guarda a nova versao
    ES-->>MV: Célula com a Equipe e "trocada em relação ao mês anterior"
  else outra pessoa salvou antes (RF14.2)
    BE-->>AC: 409 escala_desatualizada com o nome de quem salvou
    AC-->>ES: erro
    ES-->>MV: "Esta Escala foi alterada por outra pessoa. Recarregue para ver a versão atual."
    C->>MV: Toca em "Recarregar"
    MV->>ES: abrir(id)
  else nome novo com o mesmo primeiro nome de um existente (RN09)
    BE-->>AC: 400 primeiro_nome_repetido com o nome existente
    AC-->>ES: erro
    ES-->>MV: pergunta se é outra pessoa e pede o nome completo
    C->>MV: Confirma e informa o nome completo
    MV->>ES: trocar(celula, nomes, confirmados)
  end
```

### Notas do fluxo (4a)

- **Cada troca é salva na hora**, sem um botão "Salvar" para a Escala
  inteira. Assim a troca não se perde se a pessoa fechar o app, e a chance
  de duas pessoas mexerem em versões diferentes por muito tempo diminui. O
  endpoint aceita uma lista de trocas, para que a PWA possa juntar trocas no
  futuro sem mudar o contrato. *(proposta deste diagrama)*
- **A `escalaStore` nunca tenta de novo sozinha depois de um 409.** A troca
  da outra pessoa vale, e quem recebeu o aviso recarrega a Escala e decide
  se ainda quer trocar. A troca recusada fica escrita no aviso ("Você tentou
  pôr Aurora no sábado 06/03 às 18:30"), para a pessoa não precisar lembrar.
- **A tela espera a resposta antes de mostrar a troca.** A Célula mostra
  "salvando" até o 200; uma troca recusada nunca chega a aparecer como
  feita. É mais lento que mostrar antes e desfazer depois, mas evita que o
  Coordenador veja uma Escala que não é a gravada.
- **A busca espera a pessoa parar de digitar** (300 ms) e só começa com 2
  letras, para não fazer uma chamada por tecla. A comparação sem acentos e
  maiúsculas é feita no backend (RN09); a PWA só mostra o resultado.
- **A Dupla nova é criada na mesma troca** (RF14.1): os nomes vão no próprio
  `PATCH`, e o backend cadastra a Dupla e a põe na Célula na mesma
  transação ([Nível 4 da Escala](../backend/c4-nivel-4-escala.md), 4c).
- **Os Nomes de pessoa só existem em memória** (RNF08.2). A Escala aberta
  fica na `escalaStore` enquanto a tela está aberta e não vai para o
  IndexedDB nem para o `localStorage`; a montagem da Escala só funciona com
  internet.
- **Na Escala publicada, o fluxo é o mesmo**, com uma diferença: remover a
  Equipe de uma Célula é recusado com `400 celula_vazia_em_publicada`
  (RN04), e a tela avisa que a troca será registrada (RF41).

## 4b — Prévia, publicação e PDF (R1)

```mermaid
sequenceDiagram
  actor C as Coordenador
  participant MV as MontagemEscalaView
  participant ES as escalaStore
  participant AC as apiClient
  participant BE as Aplicação Django
  participant NAV as Navegador

  C->>MV: Toca em "Ver prévia do PDF"
  MV->>NAV: abre uma aba vazia, no próprio toque
  MV->>ES: baixarPdf(id, previa)
  ES->>AC: GET /api/escalas/{id}/pdf/?previa=1
  AC->>BE: HTTPS + cookie
  BE-->>AC: 200 application/pdf
  AC-->>ES: Blob
  ES->>NAV: põe o endereço do Blob na aba aberta
  NAV-->>C: PDF com "—" nas vazias e a marca d'água "PRÉVIA"

  C->>MV: Toca em "Publicar e baixar PDF"
  MV->>ES: publicar(id)
  ES->>AC: POST /api/escalas/{id}/publicacao/ com versao
  AC->>BE: HTTPS/JSON + CSRF
  alt publicada
    BE-->>AC: 200 com a Escala PUBLICADA
    AC-->>ES: resultado
    ES->>AC: GET /api/escalas/{id}/pdf/
    AC->>BE: HTTPS + cookie
    alt PDF gerado
      BE-->>AC: 200 application/pdf
      AC-->>ES: Blob
      ES->>NAV: salva "Escala-marco-2027.pdf" no aparelho
      ES-->>MV: "Escala publicada"
    else falha ao gerar o PDF
      BE-->>AC: 500
      ES-->>MV: "A Escala foi publicada, mas o PDF não foi baixado. Tente de novo."
    end
  else Células vazias (RN04, RI06)
    BE-->>AC: 400 escala_incompleta com a lista das Células
    AC-->>ES: erro
    ES-->>MV: destaca as Células vazias e rola até a primeira
  else outra pessoa salvou antes
    BE-->>AC: 409 escala_desatualizada
    ES-->>MV: mesmo aviso do 4a
  end
```

### Notas do fluxo (4b)

- **O botão "Publicar e baixar PDF" fica habilitado só sem Células vazias**
  (RF17.2), pela contagem que a `escalaStore` já tem. O 400
  `escala_incompleta` é a garantia no servidor: cobre, por exemplo, a Célula
  esvaziada pela outra pessoa um instante antes.
- **A publicação e o download são duas chamadas** ([Nível 4 da Escala](../backend/c4-nivel-4-escala.md),
  4d). Uma falha na geração do PDF não desfaz a publicação, e o aviso deixa
  claro que a Escala já está publicada; o botão vira "Baixar PDF", que pode
  ser usado a qualquer momento (RF17.3).
- **A aba da prévia é aberta no próprio toque, antes da chamada.** Os
  navegadores bloqueiam a abertura de uma aba que não vem direto de um toque
  da pessoa; se a PWA esperasse a resposta para abrir a aba, o Safari do iOS
  e o Chrome a bloqueariam como pop-up. A aba abre vazia, com "Gerando a
  prévia…", e recebe o PDF quando ele chega. A prévia abre numa aba, e não
  dentro da página, porque o Safari do iOS mostra mal um PDF embutido.
- **O PDF oficial é salvo com um nome legível**, montado com o mês e o ano
  ("Escala-marco-2027.pdf"), para o Coordenador achar o arquivo e enviá-lo
  no grupo de WhatsApp. No iOS, o arquivo abre na tela de compartilhamento
  do sistema.
- **A geração leva de 0,3 s a 2,5 s** na medição registrada no
  [Nível 4 da Escala](../backend/c4-nivel-4-escala.md) (4d). Mesmo assim, a
  tela mostra "Gerando o PDF…" e desabilita o botão até a resposta, para não
  disparar duas publicações.
- **O endereço do Blob é liberado** (`URL.revokeObjectURL`) depois do
  download e quando a aba da prévia é fechada, para não acumular memória no
  celular.

## 4c — Cadastro de Cifra com importação por link (R3)

```mermaid
sequenceDiagram
  actor M as Membro
  participant CV as CadastroCifraView
  participant BS as bibliotecaStore
  participant MC as motorCifra
  participant AC as apiClient
  participant BE as Aplicação Django

  M->>CV: Escolhe a Música e cola o link da cifra
  CV->>BS: importar(link)
  BS->>AC: POST /api/cifras/importacao/ com o link
  AC->>BE: HTTPS/JSON + CSRF
  alt cifra encontrada
    BE-->>AC: 200 com ChordPro, tom e título sugerido
  else site bloqueou (RF28.2)
    BE-->>AC: 400 site_bloqueou com o motivo
    AC-->>BS: erro
    BS-->>CV: explica o motivo e mostra o campo de colar a página
    M->>CV: Copia a página inteira do site e cola
    CV->>BS: importar(texto)
    BS->>AC: POST /api/cifras/importacao/ com o texto
    AC->>BE: HTTPS/JSON + CSRF
    BE-->>AC: 200 com ChordPro e tom
  else endereço proibido ou não é http(s)
    BE-->>AC: 400 endereco_proibido
    BS-->>CV: "Este link não pode ser importado. Confira o endereço."
  else nenhuma cifra na página
    BE-->>AC: 400 cifra_nao_encontrada
    BS-->>CV: "Não encontramos uma cifra nesta página." e o campo de colar
  end
  AC-->>BS: prévia
  BS-->>CV: prévia
  CV->>MC: ler e formatar o ChordPro
  MC-->>CV: Cifra formatada, como no Leitor
  M->>CV: Confere, corrige o texto, o tom e o rótulo da versão
  CV->>BS: salvar(musica, cifra)
  BS->>AC: POST /api/musicas/{id}/cifras/
  AC->>BE: HTTPS/JSON + CSRF
  BE-->>AC: 201 com a Cifra
  BS-->>CV: abre a Cifra no Leitor
```

### Notas do fluxo (4c)

- **Os dois últimos desfechos param o fluxo.** Com `endereco_proibido` ou
  `cifra_nao_encontrada`, a pessoa corrige o link ou cola a página, e o
  fluxo recomeça do primeiro pedido; só a cifra encontrada (pelo link ou pelo
  texto colado) segue para a prévia.
- **A PWA não sabe nada dos sites de cifras.** Ela manda o link e mostra o
  que o backend devolve; a busca, a proteção contra SSRF e a extração são do
  Importador de Cifras ([Nível 4 da Biblioteca](../backend/c4-nivel-4-biblioteca.md),
  4b). A PWA não tenta buscar a página por conta própria, o que também não
  funcionaria por causa das regras de CORS dos navegadores.
- **O bloqueio leva direto ao copiar e colar** (RF28.2, RI13). A mensagem
  explica o motivo em linguagem simples ("O site não permite a leitura
  automática") e abre o tutorial da tela (RF28.4), com o passo a passo para
  computador e para celular e o aviso de que o app do Cifra Club não permite
  copiar o texto. O campo de colar aceita a página inteira: quem extrai a
  cifra é o backend.
- **A prévia usa o mesmo `motorCifra` do Leitor** (4e), para que a pessoa
  veja a Cifra exatamente como ficará. O texto da prévia é editável em
  ChordPro, e a prévia é refeita a cada alteração, 300 ms depois da última
  tecla. O tom vem preenchido e pode ser trocado; o rótulo da versão é
  opcional (RF28.3).
- **A importação pode levar até 15 s** (RNF01). A tela mostra "Buscando a
  cifra…", desabilita o botão e permite cancelar; o cancelamento interrompe
  o pedido (`AbortController`), mas o backend termina a busca.
- **Música nova com a primeira Cifra.** Quando a Música ainda não existe, a
  mesma tela pede o título, as Partes da missa e os outros dados, e o
  salvamento vai para `POST /api/musicas/` com a Cifra junto. Enquanto o
  título é digitado, a `bibliotecaStore` chama
  `GET /api/musicas/titulos-parecidos/` (300 ms depois da última tecla) e
  mostra as Músicas parecidas com "adicionar uma Cifra a esta Música", sem
  bloquear o cadastro (RF27.2, RN20).
- **Só com internet** (RF35). Sem conexão, a tela mostra "Disponível só com
  internet" e não guarda o rascunho da Cifra para depois.

## 4d — Acervo offline e saída da conta (R3)

```mermaid
sequenceDiagram
  actor M as Membro
  participant APP as App (raiz)
  participant SS as sessaoStore
  participant AS as acervoOfflineStore
  participant IDB as IndexedDB
  participant AC as apiClient
  participant BE as Aplicação Django

  M->>APP: Abre a PWA
  APP->>SS: carregar()
  SS->>AC: GET /api/sessao/
  alt com internet e sessão válida
    BE-->>AC: 200 com nome, e-mail e papel
    SS->>AS: sincronizar(conta)
    AS->>IDB: lê a versão guardada e o dono do acervo
    alt acervo de outra conta
      AS->>IDB: apaga tudo antes de baixar
    end
    AS->>AC: GET /api/acervo/ com If-None-Match
    alt acervo mudou
      BE-->>AC: 200 com o pacote e o ETag
      AS->>IDB: grava o pacote novo numa transação só
    else nada mudou
      BE-->>AC: 304
    end
    AS-->>APP: "acervo atualizado em dd/mm às hh:mm"
  else sessão encerrada
    BE-->>AC: 401
    SS->>AS: apagar()
    AS->>IDB: apaga o acervo e as preferências
    SS-->>APP: leva à tela de entrar
  else sem internet
    AC-->>SS: falha de rede
    SS->>AS: temAcervo()
    AS->>IDB: lê o dono e a data
    alt há acervo guardado
      SS-->>APP: modo offline, só a Biblioteca e o Leitor
      APP-->>M: AvisoConexao "Sem conexão — acervo atualizado em dd/mm às hh:mm"
    else sem acervo
      SS-->>APP: "Sem conexão. Abra o app com internet ao menos uma vez."
    end
  end

  M->>APP: Toca em "Sair"
  APP->>SS: sair()
  SS->>AS: apagar()
  AS->>IDB: apaga o acervo e as preferências
  SS->>AC: DELETE /api/sessao/
  alt com internet
    BE-->>AC: 204
  else sem internet
    SS-->>SS: marca a saída como pendente
  end
  SS-->>APP: leva à tela de entrar
```

### Notas do fluxo (4d)

- **O acervo é apagado antes de encerrar a sessão no servidor.** Se a ordem
  fosse a inversa e a rede caísse no meio, o acervo ficaria no aparelho sem
  ninguém logado. Apagar primeiro garante o RF03.4 em qualquer caso.
- **Sair sem internet ainda encerra a sessão.** O cookie de sessão é
  `HttpOnly` e a PWA não consegue apagá-lo; por isso, quando o `DELETE` falha
  por falta de rede, a `sessaoStore` grava no `localStorage` uma marca de
  saída pendente. Na próxima abertura com internet, a primeira chamada é o
  `DELETE /api/sessao/`, antes do `GET`, e só depois a marca é apagada.
  Sem isso, a pessoa que saiu offline voltaria logada na abertura seguinte.
  *(proposta deste diagrama)*
- **O acervo guarda o seu dono.** Junto com o pacote, o IndexedDB guarda o
  id da conta que o baixou. Se outra conta entrar no mesmo aparelho, o
  acervo anterior é apagado antes do novo download, e as preferências de
  cada Cifra também.
- **Offline, a PWA confia no acervo guardado, não na sessão.** Sem internet
  não há como perguntar ao backend se a sessão vale; a PWA abre só a
  Biblioteca e o Leitor, que leem o IndexedDB, e todas as outras telas
  mostram "Disponível só com internet". Na primeira abertura com internet,
  o `GET /api/sessao/` confirma a sessão ou, com 401, apaga o acervo. É a
  regra do RF35: o acervo existe no aparelho de quem já abriu o app logado
  com internet.
- **O pacote novo substitui o antigo de uma vez.** A gravação é feita numa
  transação do IndexedDB: se a conexão cair no meio, fica o acervo anterior
  inteiro, nunca metade de cada um.
- **O 304 não baixa nada** ([Nível 4 da Biblioteca](../backend/c4-nivel-4-biblioteca.md),
  4d). A versão guardada vai no `If-None-Match`, e a data "atualizado em" é
  renovada mesmo no 304, porque o acervo foi conferido naquele momento.
- **A sincronização roda também quando a conexão volta** (evento `online`
  do navegador) e quando a PWA volta ao primeiro plano depois de muito tempo
  em segundo plano, para que um Membro que deixa o app aberto receba as
  Cifras novas.
- **O acervo é só leitura** (RF35). As Favoritas marcadas e desmarcadas
  offline não são guardadas para depois: o coração fica desabilitado sem
  internet, como as outras alterações.

## 4e — Leitor de Cifra: transposição e simplificação (R3)

```mermaid
---
title: "Nível 4e — Frontend: Leitor de Cifra"
---
classDiagram
  class LeitorCifraView {
    +cifraId: int
    +semitons: int
    +simplificada: bool
    +tamanhoFonte: int
    +subirMeioTom() void
    +descerMeioTom() void
    +escolherTom(tom: string) void
    +alternarSimplificacao() void
    +mudarTamanho(passo: int) void
  }
  class motorCifra {
    <<módulo>>
    +ler(chordpro: string) Song
    +semitonsEntre(tomOrigem: string, tomDestino: string) int
    +tomDestino(tomOrigem: string, semitons: int) string
    +grafiaDoTom(tom: string) Grafia
    +transpor(song: Song, semitons: int, grafia: Grafia) Song
    +simplificar(song: Song) Song
    +formatar(song: Song) string
  }
  class simplificadorAcorde {
    <<módulo>>
    +simplificarAcorde(acorde: string) string
  }
  class Grafia {
    <<enumeration>>
    SUSTENIDO
    BEMOL
  }
  class TONS_COM_BEMOL {
    <<constante>>
    F, Bb, Eb, Ab, Db, Gb
    Dm, Gm, Cm, Fm, Bbm, Ebm
  }
  class ChordSheetJS {
    <<biblioteca>>
    +ChordProParser
    +Chord
    +HtmlDivFormatter
  }
  class preferenciasCifraStore {
    +obter(cifraId: int) PreferenciaCifra
    +guardar(cifraId: int, preferencia: PreferenciaCifra) void
    +apagarTudo() void
  }
  class PreferenciaCifra {
    +semitons: int
    +simplificada: bool
    +tamanhoFonte: int
  }
  class acervoOfflineStore {
    +cifra(id: int) Cifra
  }
  class Cifra {
    +id: int
    +chordpro: string
    +tom: string
    +rotuloVersao: string
  }

  LeitorCifraView --> acervoOfflineStore : lê a Cifra (online ou offline)
  LeitorCifraView --> preferenciasCifraStore : lê e guarda as escolhas
  LeitorCifraView --> motorCifra : ler() → transpor() → simplificar() → formatar()
  motorCifra --> ChordSheetJS : lê o ChordPro e transpõe os acordes
  motorCifra --> simplificadorAcorde : um acorde por vez
  motorCifra --> Grafia : escolhe
  motorCifra ..> TONS_COM_BEMOL : consulta
  preferenciasCifraStore --> PreferenciaCifra : guarda no localStorage
  acervoOfflineStore --> Cifra : devolve
```

### Notas do diagrama (4e)

- **A ordem é sempre transpor e depois simplificar** (RN16). O
  `LeitorCifraView` recalcula a Cifra a cada mudança, sempre a partir do
  ChordPro original: `ler` → `transpor` → `simplificar` (se ligada) →
  `formatar`. Nunca transpõe uma Cifra já transposta, o que evita acumular
  erros de grafia.
- **A grafia segue o tom de destino** (RN17). `tomDestino` calcula o tom
  depois da transposição, e `grafiaDoTom` consulta `TONS_COM_BEMOL`: os tons
  da lista usam bemóis, os demais usam sustenidos. O baixo das inversões é
  transposto junto (D/F# um tom abaixo vira C/E). A escolha direta do tom
  ("escolherTom") só converte o tom escolhido em semitons
  (`semitonsEntre`); a Cifra continua guardada em semitons em relação ao tom
  original.
- **A simplificação é escrita no projeto, não vem do ChordSheetJS.**
  `simplificarAcorde` aplica a tabela da RN16 sobre o acorde já lido: mantém
  a fundamental e a qualidade básica (maior, menor, diminuto, aumentado),
  tira extensões, notas acrescentadas e o baixo, transforma a suspensão e o
  `5` na tríade maior e o meio-diminuto em menor. É uma função pura,
  testada com cada linha da tabela da RN16 e com acordes que não estão nela.
- **O ChordSheetJS lê o ChordPro, transpõe e formata.** Os nomes exatos das
  funções da biblioteca dependem da versão escolhida e ficam para a
  implementação; o `motorCifra` isola a biblioteca, para que uma troca de
  versão mexa só nele.
- **As escolhas ficam só no aparelho** (RF29.3). A `preferenciasCifraStore`
  guarda, por Cifra, os semitons, a simplificação e o tamanho da letra no
  `localStorage`; a Cifra guardada no servidor não muda. Guardar os semitons,
  e não o tom, mantém a escolha certa mesmo se alguém corrigir o tom da
  Cifra depois. As preferências são apagadas ao sair da conta (4d).
- **Funciona igual offline.** A Cifra vem da `acervoOfflineStore` (4d), e
  nada aqui chama a rede.
- **Módulo crítico do RNF07.** `simplificarAcorde`, `grafiaDoTom`,
  `tomDestino` e `transpor` têm testes de tabela com os exemplos da RN16 e
  da RN17 e testes de propriedade, como "subir e descer o mesmo número de
  semitons devolve a Cifra original" e "simplificar duas vezes dá o mesmo
  que simplificar uma".

## 4f — Avisar falta (R4)

```mermaid
sequenceDiagram
  actor R as Responsável da Equipe
  participant MM as MinhasMissasView
  participant AF as avisoFalta
  participant SS as sessaoStore
  participant WA as WhatsApp do aparelho

  R->>MM: Toca em "Avisar falta" numa missa futura
  MM->>AF: contatos(missa)
  alt um contato no Rodapé
    AF-->>MM: o contato
  else dois ou três contatos
    AF-->>MM: a lista
    MM-->>R: pede a escolha do contato
    R->>MM: Escolhe "Pedro"
  end
  MM->>SS: nome de quem está avisando
  SS-->>MM: "Sara"
  MM->>AF: link(contato, missa, nome)
  AF-->>MM: https://wa.me/55619xxxxxxxx?text=...
  MM->>WA: abre o link
  WA-->>R: conversa com o Pedro e a mensagem pronta
```

### Notas do fluxo (4f)

- **Nada é registrado no app** (RF38, RI08). O `avisoFalta` é um módulo de
  funções puras: monta o texto e o link com os dados que a tela Minhas
  missas já recebeu do backend ([Nível 4 da Escala](../backend/c4-nivel-4-escala.md),
  4e). A PWA não chama a API neste fluxo, e a falta não aparece na Escala.
- **A mensagem segue o RF38**: "Olá, Pedro! A Equipe Aurora não poderá tocar
  na missa de sábado, 06/03, às 18:30. — Sara", com o dia da semana, a data e
  o horário da missa e o nome da conta logada. Na Missa especial, o texto usa
  a descrição no lugar do dia da semana ("na missa da Sexta-feira Santa,
  02/04, às 15:00"). *(proposta deste diagrama para a Missa especial)*
- **O telefone vira o formato do `wa.me`**: só dígitos, com o código do
  Brasil (55) na frente do DDD ("(61) 9xxxx-xxxx" → `55619xxxxxxxx`). O texto
  vai codificado com `encodeURIComponent`.
- **O link abre o app do próprio aparelho.** No celular, o `wa.me` abre o
  WhatsApp instalado; no computador, o WhatsApp Web. A PWA não sabe se a
  mensagem foi enviada: a pessoa ainda pode editar ou desistir no WhatsApp.
- **Os telefones do Rodapé não ficam guardados** (RNF08.2). Eles chegam com
  as missas, ficam na `escalaStore` enquanto a tela está aberta e vão para o
  WhatsApp só no link que a própria pessoa abre.
- **Só missas futuras têm o botão** (RF37): as que já passaram nem aparecem
  na lista.

## Notas gerais

- Estes fluxos são uma **proposta de decomposição inicial**, não uma
  decisão de arquitetura registrada. Ajuste-os se a implementação, feita com
  TDD (RNF07), mostrar um desenho melhor.
- Os nomes das Views citadas aqui (`MontagemEscalaView`,
  `CadastroCifraView`, `LeitorCifraView`, `MinhasMissasView`) são as telas
  principais dos grupos de telas do [Nível 3a](c4-nivel-3-frontend.md); o
  `avisoFalta` e o `simplificadorAcorde` são módulos novos, que entram na
  rastreabilidade do Nível 3.
