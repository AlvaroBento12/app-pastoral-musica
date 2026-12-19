# Arquitetura C4 — Nível 4 (Contas) — App da Pastoral da Música

> Detalha, em diagrama de classes, o app **Contas**, desenhado no
> [Nível 3 do backend](c4-nivel-3-backend.md): o componente **Contas e
> Permissões** e o módulo **Registro de Ações**. Cobre o Épico 1 (Contas e
> acesso) inteiro — cadastro (RF01), aprovação (RF02), entrada e saída
> (RF03), recuperação de senha (RF04), dados da conta (RF05), papéis (RF06),
> desativação (RF07) e exclusão (RF08) — e o registro de ações
> administrativas (RF41). Todos são da R1.
>
> A classe `Conta` destes diagramas é o model de usuário do projeto
> (`AUTH_USER_MODEL`), com o e-mail como login. As classes de permissão
> `EhCoordenador` e `EhAdmin` (4c) são usadas por todos os outros apps; é a
> dependência que o Nível 3 não desenhou. Este app só é chamado por outros
> num ponto: o `RegistroAcoesService`, chamado pelo app Escala.
>
> A sessão é a do próprio Django, em cookie `HttpOnly`, `Secure` e
> `SameSite`, com proteção contra CSRF (RNF05). Os três papéis e os três
> estados da conta seguem o [glossário](../../../CONTEXT.md) e a RN12.
>
> **Endpoints deste app:**
>
> | Endpoint | Acesso | View |
> |---|---|---|
> | `POST /api/contas/` | Público | `CadastroView` |
> | `GET /api/contas/pendentes/` | Coordenador | `ContasPendentesView` |
> | `POST /api/contas/{id}/aprovacao/` | Coordenador | `AprovacaoView` (aprovar) |
> | `DELETE /api/contas/{id}/aprovacao/` | Coordenador | `AprovacaoView` (recusar) |
> | `POST /api/sessao/` | Público | `SessaoView` (entrar) |
> | `GET /api/sessao/` | Logado | `SessaoView` ("quem sou eu") |
> | `DELETE /api/sessao/` | Logado | `SessaoView` (sair) |
> | `POST /api/senha/redefinicao/` | Público | `SolicitarRedefinicaoView` |
> | `POST /api/senha/redefinicao/confirmacao/` | Público | `RedefinirSenhaView` |
> | `GET`, `PATCH`, `DELETE /api/conta/` | Logado | `MinhaContaView` (ver, alterar nome e senha, excluir) |
> | `GET /api/contas/` | Coordenador | `ContasView` |
> | `POST`, `DELETE /api/contas/{id}/desativacao/` | Coordenador | `DesativacaoView` (desativar, reativar) |
> | `GET /api/registro-acoes/` | Admin | `RegistroAcoesView` |
>
> A troca de papel (RF06) e a troca de e-mail pelo Admin (RF05.2) não têm
> endpoint: passam pelo Django Admin (`ContaAdmin`, 4c).

Há três diagramas: **4a** cadastro e aprovação, **4b** entrada, sessão e
recuperação de senha e **4c** gestão de contas, exclusão e registro de ações.
Cada diagrama tem no máximo 20 elementos e um título próprio, seguindo a
skill c4-architecture; classes compartilhadas (como `Conta` ou as
configurações) aparecem em mais de um diagrama.

## Nível 4a — Cadastro e aprovação

```mermaid
---
title: "Nível 4a — Contas: cadastro e aprovação"
---
classDiagram
  class CadastroView {
    +post(request) Response
  }
  class LimitePorIpThrottle {
    +allow_request(request, view) bool
  }
  class CadastroService {
    +cadastrar(nome: str, email: str, senha: str, cienciaPrivacidade: bool) Conta
  }
  class EmailNormalizer {
    +normalizar(email: str) str
  }
  class SenhaValidator {
    +validar(senha: str, conta: Conta) void
  }
  class EmailJaCadastradoError
  class CienciaPrivacidadeAusenteError
  class ContasPendentesView {
    +get(request) Response
  }
  class AprovacaoView {
    +post(request, id: int) Response
    +delete(request, id: int) Response
  }
  class AprovacaoService {
    +aprovar(ator: Conta, conta: Conta) Conta
    +recusar(ator: Conta, conta: Conta) void
  }
  class ContaJaDecididaError
  class EmailContaService {
    +avisarCadastroPendente(conta: Conta) void
    +avisarAprovacao(conta: Conta) void
    +avisarRecusa(email: str, nome: str) void
    +enviarRedefinicao(conta: Conta, link: str) void
  }
  class ExpirarPendentesCommand {
    +handle() void
  }
  class Conta {
    +id: int
    +nome: str
    +email: str
    +papel: Papel
    +estado: EstadoConta
    +cienciaPrivacidadeEm: datetime
    +criadaEm: datetime
  }
  class EstadoConta {
    <<enumeration>>
    PENDENTE
    ATIVA
    DESATIVADA
  }
  class RegistroAcoesService {
    <<Registro de Ações>>
    +registrar(ator: Conta, tipo: TipoAcao, alvo: str, antes: dict, depois: dict) void
  }
  class ParametrosContasConfig {
    +prazo_conta_pendente: timedelta = 30 dias
    +limite_cadastro_por_ip: str = 10/hora
  }

  CadastroView --> LimitePorIpThrottle : limita por IP
  CadastroView --> CadastroService : cadastrar()
  CadastroService --> EmailNormalizer : normaliza o e-mail
  CadastroService ..> EmailJaCadastradoError : lança se o e-mail já existe
  CadastroService --> SenhaValidator : valida a senha
  CadastroService ..> CienciaPrivacidadeAusenteError : lança sem a ciência
  CadastroService --> Conta : cria como PENDENTE
  CadastroService --> EmailContaService : avisa os aprovadores
  ContasPendentesView ..> Conta : lista as PENDENTES
  AprovacaoView --> AprovacaoService : aprovar() / recusar()
  AprovacaoService ..> ContaJaDecididaError : lança se não está PENDENTE
  AprovacaoService --> Conta : torna ATIVA ou exclui
  AprovacaoService --> EmailContaService : avisa a pessoa
  AprovacaoService --> RegistroAcoesService : registra a decisão
  ExpirarPendentesCommand ..> Conta : exclui as PENDENTES vencidas
  ExpirarPendentesCommand ..> ParametrosContasConfig : lê o prazo
  Conta --> EstadoConta : tem
  LimitePorIpThrottle ..> ParametrosContasConfig : lê o limite
```

### Notas do diagrama (4a)

- **Sem confirmação de e-mail.** A aprovação por um Coordenador ou pelo
  Admin é o único passo depois do cadastro (RF01). Por isso o
  `CadastroService` já cria a `Conta` como `PENDENTE` e avisa os aprovadores
  na mesma requisição (RF02.1).
- **O e-mail único é garantido no banco.** O `EmailNormalizer` tira os
  espaços das pontas e passa o e-mail para minúsculas antes de gravar, e a
  coluna `email` é `UNIQUE` (RF01.2). Duas tentativas simultâneas com o mesmo
  e-mail não criam duas contas: a segunda bate na constraint e vira
  `EmailJaCadastradoError`. A conta desativada continua com o e-mail (RF07);
  a recusada e a excluída o liberam, porque a linha é apagada.
- **`SenhaValidator` usa os validadores do próprio Django**
  (`AUTH_PASSWORD_VALIDATORS`), com o tamanho mínimo do Anexo A. O mesmo
  validador serve à redefinição (4b) e à troca de senha (4c).
- **A ciência do aviso de privacidade é obrigatória** e fica gravada com a
  data em `cienciaPrivacidadeEm` (RNF08.1). Sem ela, o cadastro é recusado.
- **Aprovar e recusar travam a linha da conta** (`select_for_update`). Se os
  dois Coordenadores decidirem a mesma conta ao mesmo tempo, o segundo recebe
  `ContaJaDecididaError` ("Esta conta já foi decidida"), e a pessoa recebe um
  e-mail só.
- **A recusa apaga a conta** e manda um e-mail neutro (RF02.3). O
  `EmailContaService.avisarRecusa` recebe o e-mail e o nome, e não a `Conta`,
  porque a linha já não existe quando o e-mail sai.
- **`EmailContaService` concentra os quatro e-mails do sistema** (Anexo A),
  todos em português e sem senhas nem dados de formulário (RNF09, RF42). O
  envio usa o `send_mail` do Django, pelo SMTP do Brevo. Se o Serviço de
  E-mail falhar, a conta é criada ou decidida mesmo assim e o erro vai para o
  log (RNF02); o aviso aos aprovadores não é reenviado, mas a tela de Contas
  pendentes continua mostrando a conta.
- **`ExpirarPendentesCommand` é um comando `manage.py`**, chamado uma vez
  por dia pelo agendador da VM (Nível 3). Ele exclui as Contas pendentes
  criadas há mais tempo que o prazo do Anexo A (RF02.4, RNF08.3), sem avisar
  a pessoa.
- **`LimitePorIpThrottle` é um throttle do Django REST Framework.** Ele
  guarda os contadores no cache do Django, configurado como
  `DatabaseCache` (no PostgreSQL), para que os vários workers do Gunicorn
  vejam o mesmo contador. O mesmo throttle, com outros limites, protege o
  login e a redefinição de senha (4b). *(proposta deste diagrama)*

## Nível 4b — Entrada, sessão e recuperação de senha

```mermaid
---
title: "Nível 4b — Contas: entrada, sessão e recuperação de senha"
---
classDiagram
  class SessaoView {
    +post(request) Response
    +get(request) Response
    +delete(request) Response
  }
  class LimitePorIpThrottle {
    +allow_request(request, view) bool
  }
  class LoginService {
    +entrar(request, email: str, senha: str) Conta
    +sair(request) void
  }
  class TentativaLoginTracker {
    +estaBloqueada(email: str, agora: datetime) bool
    +registrarFalha(email: str, agora: datetime) void
    +limpar(email: str) void
  }
  class TentativaLogin {
    +email: str
    +momento: datetime
  }
  class CredenciaisInvalidasError
  class ContaBloqueadaError
  class ContaNaoAtivaError {
    +estado: EstadoConta
  }
  class SolicitarRedefinicaoView {
    +post(request) Response
  }
  class RedefinirSenhaView {
    +post(request) Response
  }
  class RedefinicaoSenhaService {
    +solicitar(email: str) void
    +redefinir(uid: str, token: str, novaSenha: str) void
  }
  class SolicitacaoRedefinicaoTracker {
    +podeSolicitar(email: str, agora: datetime) bool
  }
  class TokenRedefinicaoGenerator {
    +make_token(conta: Conta) str
    +check_token(conta: Conta, token: str) bool
  }
  class LinkInvalidoError
  class SenhaValidator {
    +validar(senha: str, conta: Conta) void
  }
  class EmailContaService {
    +enviarRedefinicao(conta: Conta, link: str) void
  }
  class Conta {
    +id: int
    +email: str
    +password: str
    +estado: EstadoConta
    +last_login: datetime
  }
  class ParametrosContasConfig {
    +login_max_tentativas: int = 5
    +login_janela: timedelta = 10 min
    +login_bloqueio: timedelta = 10 min
    +validade_redefinicao: timedelta = 1 hora
    +redefinicao_max_por_email: int = 3
  }

  SessaoView --> LimitePorIpThrottle : limita por IP
  SessaoView --> LoginService : entrar() / sair()
  LoginService --> TentativaLoginTracker : confere e registra falhas
  TentativaLoginTracker ..> TentativaLogin : grava/lê
  LoginService ..> ContaBloqueadaError : lança se bloqueada
  LoginService ..> CredenciaisInvalidasError : lança sem revelar se o e-mail existe
  LoginService ..> ContaNaoAtivaError : lança só com a senha certa
  LoginService ..> Conta : autentica
  SolicitarRedefinicaoView --> RedefinicaoSenhaService : solicitar()
  RedefinirSenhaView --> RedefinicaoSenhaService : redefinir()
  RedefinicaoSenhaService --> SolicitacaoRedefinicaoTracker : limita por e-mail
  RedefinicaoSenhaService --> TokenRedefinicaoGenerator : gera e confere o token
  RedefinicaoSenhaService ..> LinkInvalidoError : lança se vencido ou usado
  RedefinicaoSenhaService --> SenhaValidator : valida a nova senha
  RedefinicaoSenhaService --> EmailContaService : envia o link
  RedefinicaoSenhaService ..> Conta : troca a senha
  TentativaLoginTracker ..> ParametrosContasConfig : lê o bloqueio
  TokenRedefinicaoGenerator ..> ParametrosContasConfig : lê a validade
```

### Notas do diagrama (4b)

- **A ordem das verificações no login protege o e-mail** (RF03.1, RF03.2).
  O `LoginService` confere, nesta ordem: o bloqueio da conta; a senha; e só
  então o estado. Com a senha errada, a resposta é sempre
  `CredenciaisInvalidasError` ("E-mail ou senha incorretos"), exista ou não a
  conta. Só com a senha certa a resposta diz que a conta está pendente ou
  desativada (`ContaNaoAtivaError`), sem iniciar a sessão. O
  `authenticate()` do Django recusa contas inativas, por isso o
  `LoginService` confere a senha com `check_password` antes de olhar o
  estado.
- **O bloqueio é por conta, não por IP** (RF03.3). O `TentativaLoginTracker`
  grava cada falha em `TentativaLogin`, com o e-mail normalizado, e bloqueia
  a conta por 10 minutos depois de 5 falhas em 10 minutos (Anexo A). O
  bloqueio vale também para a senha certa: quem está bloqueado recebe
  `ContaBloqueadaError` até o prazo acabar. Um login certo limpa as falhas.
  O limite por IP (`LimitePorIpThrottle`, 60 por hora) é uma proteção à
  parte, contra quem testa muitos e-mails (RNF05). As tentativas antigas são
  apagadas pelo mesmo comando diário das Contas pendentes.
- **A sessão dura 30 dias e é renovada a cada uso** (Anexo A):
  `SESSION_COOKIE_AGE` de 30 dias e `SESSION_SAVE_EVERY_REQUEST = True`.
  `GET /api/sessao/` devolve nome, e-mail e papel, que a PWA usa para montar
  o menu; as permissões continuam conferidas no servidor (RN12).
- **Encerrar as sessões não precisa de uma classe própria.** O Django já
  invalida a sessão nos três casos do Anexo A: a troca de senha muda o hash
  que a sessão guarda (RF04.2, RF05.1); a conta desativada deixa de ser
  aceita pelo backend de autenticação na requisição seguinte (RF07.1); e a
  conta excluída deixa de existir (RF08). Na troca de senha pela própria
  pessoa, a sessão atual é mantida com `update_session_auth_hash`, e as
  outras terminam.
- **`TokenRedefinicaoGenerator` é o `PasswordResetTokenGenerator` do
  Django**, com `PASSWORD_RESET_TIMEOUT` de 1 hora. O token é de uso único
  sem precisar de tabela: ele depende do hash da senha e do `last_login`, e
  deixa de valer quando a senha muda (RF04.2, RNF05).
- **A solicitação nunca revela se a conta existe** (RF04.1). A resposta é
  sempre a mesma; o e-mail só sai se houver conta `ATIVA` com o endereço e se
  o `SolicitacaoRedefinicaoTracker` permitir (3 por hora por e-mail). As
  solicitações ficam guardadas no cache do Django, como os throttles.
- **O link de redefinição abre na PWA**, que lê o `uid` e o `token` do
  endereço e os envia ao `RedefinirSenhaView` com a nova senha.

## Nível 4c — Gestão de contas, exclusão e registro de ações

```mermaid
---
title: "Nível 4c — Contas: gestão, exclusão e registro de ações"
---
classDiagram
  class MinhaContaView {
    +get(request) Response
    +patch(request) Response
    +delete(request) Response
  }
  class ContasView {
    +get(request) Response
  }
  class DesativacaoView {
    +post(request, id: int) Response
    +delete(request, id: int) Response
  }
  class ContaAdmin {
    <<Django Admin>>
    +save_model(request, conta, form, change) void
  }
  class ContaGestaoService {
    +alterarDados(conta: Conta, nome: str, senhaAtual: str, novaSenha: str) Conta
    +desativar(ator: Conta, alvo: Conta) void
    +reativar(ator: Conta, alvo: Conta) void
    +trocarPapel(ator: Conta, alvo: Conta, papel: Papel) void
    +trocarEmail(ator: Conta, alvo: Conta, email: str) void
  }
  class HierarquiaPapeis {
    +podeGerir(ator: Conta, alvo: Conta) bool
  }
  class AcaoNaoPermitidaError
  class ExclusaoContaService {
    +excluir(conta: Conta, senha: str) void
  }
  class CriarAdminCommand {
    +handle(email: str, nome: str) void
  }
  class EhCoordenador {
    +has_permission(request, view) bool
  }
  class EhAdmin {
    +has_permission(request, view) bool
  }
  class Conta {
    +id: int
    +nome: str
    +email: str
    +papel: Papel
    +estado: EstadoConta
  }
  class Papel {
    <<enumeration>>
    MEMBRO
    COORDENADOR
    ADMIN
  }
  class RegistroAcoesService {
    +registrar(ator: Conta, tipo: TipoAcao, alvo: str, antes: dict, depois: dict) void
  }
  class AcaoAdministrativa {
    +id: int
    +atorId: int
    +atorNome: str
    +tipo: TipoAcao
    +alvo: str
    +antes: dict
    +depois: dict
    +momento: datetime
  }
  class TipoAcao {
    <<enumeration>>
    APROVACAO
    RECUSA
    DESATIVACAO
    REATIVACAO
    TROCA_DE_PAPEL
    TROCA_DE_EMAIL
    PUBLICACAO_DE_ESCALA
    EDICAO_DE_ESCALA_PUBLICADA
    DESATIVACAO_DE_EQUIPE
  }
  class RegistroAcoesView {
    +get(request) Response
  }

  MinhaContaView --> ContaGestaoService : alterarDados()
  MinhaContaView --> ExclusaoContaService : excluir()
  ContasView ..> Conta : lista
  DesativacaoView --> ContaGestaoService : desativar() / reativar()
  ContaAdmin --> ContaGestaoService : trocarPapel() / trocarEmail()
  ContaGestaoService --> HierarquiaPapeis : confere quem pode
  HierarquiaPapeis ..> AcaoNaoPermitidaError : lança se não pode
  ContaGestaoService --> RegistroAcoesService : registra a ação
  ContaGestaoService ..> Conta : altera
  ExclusaoContaService ..> Conta : apaga
  CriarAdminCommand ..> Conta : cria o único ADMIN
  Conta --> Papel : tem
  RegistroAcoesService --> AcaoAdministrativa : grava
  AcaoAdministrativa --> TipoAcao : tem
  RegistroAcoesView ..> AcaoAdministrativa : lista
  RegistroAcoesView --> EhAdmin : só o Admin
  DesativacaoView --> EhCoordenador : Coordenador ou Admin
```

### Notas do diagrama (4c)

- **`HierarquiaPapeis` concentra as regras de quem pode o quê sobre outra
  conta** (RN12, RI10): o Coordenador desativa e reativa só Membros; o Admin
  desativa e reativa Membros e Coordenadores; só o Admin troca papéis e
  e-mails; e ninguém desativa, exclui ou rebaixa o Admin. A regra fica numa
  classe só, testável sem requisição, e é conferida no servidor mesmo quando
  a PWA já esconde o botão (RNF05).
- **A troca de papel e de e-mail pelo Django Admin passa pelo mesmo
  serviço.** O `ContaAdmin` não grava a `Conta` direto: chama o
  `ContaGestaoService`, para que a troca seja registrada no RF41 como as
  outras ações. A troca de e-mail usa o mesmo `EmailNormalizer` e a mesma
  unicidade do cadastro (RF05.2, RF01.2) e não pede confirmação.
- **`EhCoordenador` e `EhAdmin` são as classes de permissão de todo o
  backend.** Como os papéis são hierárquicos (Admin ⊃ Coordenador ⊃ Membro),
  `EhCoordenador` aceita o Coordenador e o Admin. A conta só é aceita se
  estiver `ATIVA` (RI04). Os outros apps usam essas duas classes e o
  `IsAuthenticated` do Django REST Framework, que basta para o Membro.
- **O Admin é único e criado por comando** (RF06). O `CriarAdminCommand`
  recusa a criação se já existir uma conta `ADMIN`, e o `trocarPapel` não
  aceita `ADMIN` como destino. Uma constraint parcial no banco (`UNIQUE` em
  `papel` quando `papel = 'ADMIN'`) garante que não haja dois.
- **A exclusão da própria conta pede a senha e é imediata** (RF08,
  RNF08.4). O `ExclusaoContaService` apaga a linha da `Conta` numa
  transação. As outras tabelas reagem pelas chaves estrangeiras:
  - os vínculos de Responsável da Equipe somem (`CASCADE`), sem excluir a
    Equipe (RF20, R4);
  - as Músicas, as Cifras e o Histórico de publicações ficam com a chave
    nula (`SET_NULL`) e mantêm o nome de quem incluiu, guardado como texto
    no próprio registro (R3, ver o [Nível 4 da Biblioteca](c4-nivel-4-biblioteca.md));
  - as Favoritas da pessoa são apagadas (`CASCADE`).
  O Admin não tem a opção de excluir a própria conta.
- **`AcaoAdministrativa` guarda o nome do autor como texto** (`atorNome`),
  além da chave (`atorId`, `SET_NULL`), para que o registro continue legível
  quando um Coordenador exclui a própria conta. O `alvo` também é texto (a
  conta, a Escala ou a Equipe afetada), e `antes` e `depois` guardam só o
  que mudou, como na troca de Equipe de uma Célula (RF41). O registro nunca é
  editado nem apagado pela aplicação. *(proposta deste diagrama)*
- **O app Escala chama o `RegistroAcoesService`** para os três últimos tipos
  de `TipoAcao` (ver o [Nível 4 da Escala](c4-nivel-4-escala.md)). É a única
  chamada que outro app faz a este.

## Parâmetros configuráveis do app Contas

Os valores do Anexo A usados por este app ficam em `ParametrosContasConfig`,
no módulo `contas/parametros.py`, lidos das configurações do projeto
(`settings`). Os nomes das classes seguem os diagramas; no Python, os
atributos usam `snake_case`. *(proposta deste diagrama)*

| Atributo | Valor inicial | Consumidor |
|---|---|---|
| `prazo_conta_pendente` | 30 dias | `ExpirarPendentesCommand` |
| `tamanho_minimo_senha` | 8 caracteres | `SenhaValidator` (via `AUTH_PASSWORD_VALIDATORS`) |
| `login_max_tentativas` | 5 | `TentativaLoginTracker` |
| `login_janela` | 10 minutos | `TentativaLoginTracker` |
| `login_bloqueio` | 10 minutos | `TentativaLoginTracker` |
| `duracao_sessao` | 30 dias, renovada a cada uso | `SESSION_COOKIE_AGE` |
| `validade_redefinicao` | 1 hora | `TokenRedefinicaoGenerator` (via `PASSWORD_RESET_TIMEOUT`) |
| `redefinicao_max_por_email` | 3 por hora | `SolicitacaoRedefinicaoTracker` |
| `limite_cadastro_por_ip` | 10 por hora | `LimitePorIpThrottle` |
| `limite_login_por_ip` | 60 por hora | `LimitePorIpThrottle` |
| `limite_redefinicao_por_ip` | 10 por hora | `LimitePorIpThrottle` |

O projeto usa `USE_TZ = True` e `TIME_ZONE = "America/Sao_Paulo"` (RNF09).

## Notas gerais

- Estes diagramas são uma **proposta de decomposição inicial**, não uma
  decisão de arquitetura registrada. Ajuste-os se a implementação, feita
  com TDD (RNF07), mostrar um desenho de classes melhor.
- Contas e permissões é um dos módulos críticos do RNF07: os testes de
  `HierarquiaPapeis`, do `LoginService` e da exclusão entram na meta de
  cobertura e, no Backlog, na mutação e na sabotagem.
