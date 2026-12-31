# ADR 0006 — E-mail pelo SMTP do Brevo, na porta 587

- **Status:** aceita
- **Data:** 29/12/2026

## Contexto

O app manda quatro e-mails de conta (cadastro pendente aos Coordenadores e ao Admin, aprovação, recusa e redefinição de senha) e os alertas ao Admin: erro interno do servidor e falha de backup (RF02, RF04, RF40, RF42, Anexo A). O serviço é o **Brevo, no plano gratuito** (Visão 4.4), com limite de **300 e-mails por dia**, muito acima do uso previsto. A falha do e-mail não pode derrubar o app (RNF02), e os e-mails não levam senhas nem dados de formulário (RF42).

A Oracle bloqueia a saída pela porta 25 nas contas novas, mas não bloqueia as portas 465 e 587 (ADR 0004). O Azure, que substituiu a Oracle, faz o mesmo (ADR 0009).

As alternativas consideradas foram:

- **API HTTP do Brevo, com o `django-anymail`:** o envio vai por HTTPS, sem risco de bloqueio de porta em qualquer nuvem, e os erros vêm mais claros. Em troca, o projeto ganha uma dependência a mais.
- **SMTP do Brevo, com o backend de e-mail que já vem no Django:** nenhuma dependência nova. Trocar de provedor é só mudar as variáveis de ambiente. A Rotina de Backup, que é um script de shell, usa o mesmo caminho.

## Decisão

- A Aplicação Django usa o **backend SMTP do próprio Django**, com `smtp-relay.brevo.com`, **porta 587 e STARTTLS**.
- O usuário e a chave SMTP do Brevo ficam em **variáveis de ambiente** na VM, fora do repositório. A Rotina de Backup usa as mesmas credenciais, com `msmtp` (ADR 0005).
- O envio tem **tempo limite de 10 s** (`EMAIL_TIMEOUT`). O e-mail sai depois de a operação ser gravada no banco, e uma falha de envio vai para o log sem desfazer a operação nem mostrar erro 500 ao usuário (RNF02).
- Os erros internos chegam ao Admin pelo mecanismo do Django (`ADMINS` e `mail_admins`), sem dados de formulário (RF42).
- O **remetente** é um endereço no domínio `.com.br` do projeto. O domínio é autenticado no Brevo com **SPF, DKIM e DMARC** no DNS.

## Consequências

- O domínio precisa estar comprado e autenticado no Brevo **antes de a R1 entrar em produção**. Sem isso, os e-mails de cadastro tendem a cair no spam (ADR 0009).
- Não há dependência nova. O provedor pode ser trocado só pela configuração, sem mudar código.
- Se um dia a porta 587 for bloqueada (por exemplo, no plano B), a troca para a API HTTP com o `django-anymail` muda só o backend de e-mail no `settings`.
- O limite de 300 por dia só seria atingido numa rajada de erros 500. Nesse caso os alertas param de chegar até o dia seguinte, mas os erros continuam no log da VM.
- Nos testes e no CI, o backend é o de memória do Django (`locmem`), sem envio de verdade.
