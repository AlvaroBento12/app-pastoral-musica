# ADR 0007 — Monitoramento com UptimeRobot e Healthchecks.io

- **Status:** aceita
- **Data:** 29/12/2026

## Contexto

O Admin precisa saber quando o site cai e quando o backup não roda. Isso exige um monitor **externo**: se o app cai, ele não consegue avisar a própria queda (RF42, Nível 1). Só uma pessoa opera o sistema (L11), e a meta de disponibilidade é de 95%, no melhor esforço (RNF02). Tudo precisa ser gratuito (Visão 4.4).

O e-mail que a Rotina de Backup manda quando falha (ADR 0005) só cobre a falha **dentro** do script. Se o cron não roda, se a VM para ou se o script trava sem terminar, nenhum e-mail sai.

As alternativas consideradas foram:

- **Só o UptimeRobot:** um serviço a menos, mas o backup que nem chegou a rodar passa sem aviso.
- **UptimeRobot para o site e Healthchecks.io para o backup:** dois planos gratuitos, cada um com uma tarefa. O Healthchecks.io avisa quando um aviso esperado **não chega**.
- **Monitor próprio, num segundo servidor:** é mais uma máquina para manter, e ela pode cair junto com a primeira.

## Decisão

- **UptimeRobot**, plano gratuito (até 50 monitores, checagem a cada 5 minutos): um monitor HTTPS da **página inicial** da área pública. Ela é renderizada pelo Django e lê o banco, então uma falha do Gunicorn, do Django, do banco ou do Caddy derruba a checagem. O aviso vai por e-mail ao Admin. O uso é não comercial, de acordo com os termos do plano gratuito.
- **Healthchecks.io**, plano gratuito (até 20 checks), com dois checks:
  - **`backup-diario`:** período de 1 dia e tolerância de 2 horas. A Rotina de Backup avisa o início, o sucesso e a falha (ADR 0005);
  - **`tarefas-diarias`:** período de 1 dia. O cron avisa depois de rodar os comandos diários do Django (ADR 0009).

  Se o aviso de sucesso não chega no prazo, ou se chega um aviso de falha, o Healthchecks.io manda e-mail ao Admin.
- As duas contas ficam no **e-mail da conta do projeto**, e não num e-mail pessoal (L11). Os alertas vão para o e-mail do Admin.
- Os endereços de aviso do Healthchecks.io ficam em variáveis de ambiente na VM, fora do repositório.

## Consequências

- O Admin fica sabendo de três falhas diferentes: o site fora do ar, o backup que falhou e o backup ou as tarefas diárias que nem rodaram.
- Com checagem a cada 5 minutos, uma queda curta pode passar sem aviso. Isso basta para a meta de 95%.
- São dois serviços externos a mais, ambos gratuitos e sem cartão de crédito. Se um deles mudar o plano gratuito, a troca é só de configuração: outro monitor HTTPS, ou outra URL de aviso no script e no cron.
- O Healthchecks.io aparece como sistema externo nos Níveis 1 e 2 do C4, ao lado do monitor de disponibilidade.
- A página inicial só existe a partir da R2. Até lá, o monitor checa a página de login do Django Admin, que passa pelo Caddy, pelo Gunicorn e pelo Django. O banco só entra na checagem quando o monitor passar para a página inicial.
