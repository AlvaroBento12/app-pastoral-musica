# ADR 0005 — Backup diário com pg_dump, age e rclone, num container próprio

- **Status:** aceita
- **Data:** 29/12/2026

## Contexto

O backup é diário (RPO de 24 h), fica guardado por 30 dias e é criptografado antes de sair do servidor. Ele vai para o Google Drive de uma conta própria do projeto, com acesso só aos arquivos que o próprio backup criou. O Admin recebe um e-mail com o motivo quando o backup falha, e o restore é testado todo mês num banco limpo (RF40, RNF02, RNF08.3, Visão 4.4). Perder o histórico de Escalas quebra a cópia do mês seguinte (L16).

Além do banco, o servidor guarda as **imagens de capa dos Artigos** no volume de mídia (R2, ADR 0009). O `pg_dump` não cobre esse volume.

As alternativas consideradas foram:

- **Comando do Django (`manage.py fazer_backup`) com a API do Google Drive em Python:** reaproveita a configuração do Django. Em troca, a imagem da aplicação, que já tem o WeasyPrint, ganha o cliente do PostgreSQL e as bibliotecas do Google. Um erro na aplicação também pode impedir o backup.
- **Script de shell num container próprio, com `pg_dump`, `age` e `rclone`:** ferramentas pequenas e conhecidas, cada uma com uma tarefa, separadas da aplicação.
- **Criptografia simétrica (senha do `rclone crypt` ou `gpg -c`):** a mesma chave que cifra também decifra. Ela fica na VM, e quem invadir a VM lê todos os backups do Drive.
- **Criptografia com chave pública (`age`):** a VM guarda só a chave pública, que cifra mas não decifra. A chave privada fica fora da VM.

## Decisão

- **Container `backup`:** construído sobre a **mesma imagem oficial do PostgreSQL** usada pelo banco, para o `pg_dump` ter sempre a mesma versão do servidor, com `age`, `rclone` e `msmtp` instalados. Ele roda só quando é chamado, pelo cron da VM, **todo dia às 03:00** (`America/Sao_Paulo`), com `docker compose run --rm backup`.
- **O que o script faz, nesta ordem:**
  1. avisa o Healthchecks.io do início (ADR 0007);
  2. exporta o banco com `pg_dump --format=custom`;
  3. empacota o volume de mídia com `tar`;
  4. cifra os dois arquivos com `age`, usando a **chave pública** do projeto. Nenhum arquivo sem criptografia sai da VM nem fica no disco depois do envio;
  5. envia os arquivos ao Google Drive com `rclone`, numa pasta do backup, com nomes datados (`AAAA-MM-DD`);
  6. apaga do Drive os backups com mais de 30 dias (`rclone delete --min-age 30d`);
  7. avisa o Healthchecks.io do sucesso.

  Se qualquer passo falha, o script para, manda ao Admin um **e-mail com o passo que falhou e as últimas linhas do log**, pelo SMTP do Brevo com `msmtp` (ADR 0006), e avisa o Healthchecks.io da falha.
- **Chave privada do `age`:** gerada fora da VM. Fica no gerenciador de senhas do Admin, com uma cópia offline. Ela nunca entra na VM, no repositório nem no CI.
- **Google Drive:** o `rclone` usa o escopo **`drive.file`**, que só vê os arquivos que ele mesmo criou, e um **cliente OAuth próprio**, num projeto do Google Cloud da conta do projeto. O cliente OAuth compartilhado do `rclone` deixa de funcionar em 2026. A tela de consentimento fica **publicada** (em produção), porque no modo de teste o token de acesso vence em 7 dias. O escopo `drive.file` não exige a verificação do app pelo Google.
- **Restore** (teste mensal e recuperação), documentado no README técnico:
  1. baixar os arquivos do dia com `rclone`;
  2. decifrar com `age -d` e a chave privada, fora da VM ou numa sessão SSH que não grava a chave em disco;
  3. criar um banco limpo e restaurar com `pg_restore`;
  4. extrair a mídia com `tar`;
  5. subir o app e conferir as Escalas, as contas e o acervo;
  6. anotar o resultado no checklist de operação (RF40).

## Consequências

- **Invadir a VM não abre os backups.** A VM só tem a chave pública e o token do `drive.file`. Esse token só alcança os arquivos do próprio backup, e não o resto do Drive da conta do projeto.
- **Perder a chave privada torna todos os backups inúteis.** Por isso ela tem duas cópias fora da VM, e o teste mensal de restore também prova que a chave está à mão.
- A Rotina de Backup continua sendo **um container** no Nível 2, separado da Aplicação Django. Um erro no Django não impede o backup, e a imagem da aplicação não muda.
- O backup cobre o banco **e** as imagens de capa. Assim, um restore traz de volta também os Artigos publicados com capa.
- A retenção (30 dias) e o horário (03:00) ficam no script e no cron da Rotina de Backup, fora do `settings` do Django (Nível 3 do backend).
- Um mês de backups ocupa pouco espaço dos 15 GB gratuitos da conta Google, que o Gmail da conta também usa.
- O e-mail de falha só sai se o script chegar a rodar. Se o cron ou a VM pararem, quem avisa é o Healthchecks.io, porque o aviso de sucesso não chega (ADR 0007).
- Os dados de uma conta excluída somem dos backups em até 30 dias (RNF08.4).
