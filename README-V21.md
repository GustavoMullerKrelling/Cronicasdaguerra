# Crônicas da Guerra 2.1 — atualização candidata a homologação

## Antes de atualizar

Esta versão foi construída sobre o ZIP 2.0, sem trocar o banco nem apagar o acervo. **Não está implantada nem homologada em produção.** O pacote não contém chaves. Não reinicie a ampliação existente e não importe o rascunho duplicado das Malvinas.

1. Faça backup do repositório atual (commit 9efbce9 ou a revisão efetivamente instalada) e dos registros do Supabase. Não execute novamente as migrações 001 e 002 no banco já existente.
2. No GitHub, Settings > Secrets and variables > Actions > Variables, desative temporariamente `EDITORIAL_WORKER_ENABLED` (`false`). Não compartilhe os valores dos segredos.
3. No Supabase existente, SQL Editor, execute **somente** `supabase/migrations/003_security.sql`. A migração adiciona uma tabela privada de autorizações e não altera o acervo.
4. Em Authentication > Users, crie um usuário administrativo próprio com e-mail confirmado e senha forte; desabilite cadastro público se o portal não precisar dele. Não desative a verificação de e-mail. A API verifica a identidade com o Supabase; a sessão de acesso fica em memória no navegador e exige novo login ao expirar. Não foi implementado refresh automático, recuperação de senha pelo painel nem MFA por aplicativo.
5. Na Vercel, Settings > Environment Variables, preserve todas as variáveis atuais, em especial as chaves de IA e Supabase. Defina `ADMIN_EMAIL` com o e-mail confirmado. O login antigo com `CRON_SECRET` não funciona mais. Para migração temporária, pode usar `ADMIN_SECRET` independente e forte enquanto `ADMIN_EMAIL` estiver vazio, mas isso não permite publicação por e-mail. Não reutilize a chave do cron. O `NEXT_PUBLIC_SUPABASE_ANON_KEY` deve ser a chave pública/anon do projeto correto. Não coloque a service-role no frontend.
6. Crie uma chave aleatória exclusiva `PUBLICATION_OTP_SECRET` de pelo menos 32 caracteres, armazenada apenas na Vercel. Configure `NEXT_PUBLIC_SITE_URL` com a URL real do portal, sem barra final. Crie um serviço de e-mail (Resend, plano gratuito, sem upgrade), obtenha uma chave com permissão de envio e confirme o remetente permitido e a entrega para seu endereço. Configure `RESEND_API_KEY` e `CDG_EMAIL_FROM`. Não compre domínio ou créditos sem autorização. O serviço pode restringir remetentes ou destinatários quando não há domínio verificado. Se não for possível configurar gratuitamente, não publique por esta versão até resolver o envio do código. A publicação nova fica bloqueada sem confirmação de código, intencionalmente.
7. Copie os arquivos da raiz deste ZIP para a raiz do repositório local, preservando `.git` e `.env.local`. Faça commit de teste, confira o diff no GitHub Desktop, faça push e confira o workflow Verify portal. Não aprove nem publique antes da homologação. Não compartilhe screenshots de segredos; rotacione credenciais que tenham sido expostas anteriormente.
8. Após deploy, entre com o usuário administrativo. Abra Diagnóstico > Carregar configurações. Escolha **um modelo por vez**, clique Testar modelo individualmente e confira o registro. Teste a publicação com um rascunho de teste somente após configurar o e-mail e validar a segurança. Não use um artigo real como teste irreversível.
9. Reative `EDITORIAL_WORKER_ENABLED=true` quando estiver tudo certo. Por padrão o GitHub executa de hora em hora; o modo rápido de 15 minutos exige `EDITORIAL_FAST_MODE=true` após confirmar que o orçamento gratuito comporta o uso. Para repositórios privados, verifique a franquia de execução/budget e mantenha cobrança adicional bloqueada. As execuções podem atrasar. A alternativa Cloudflare Cron está em `cloudflare-worker/`, opcional e não implantada. É possível configurar o worker com o segredo `CRON_SECRET` sem expor o endpoint a browsers; após validá-lo, mantenha GitHub desativado ou como contingência controlada. O cron da Vercel permanece como contingência. Não use múltiplos agendadores sem controlar o consumo.

## O que foi alterado

- Fila compartilhada e persistente: até 16 unidades por rodada com limite de tempo; prioriza edição atual e próximas edições antes de ampliações antigas; mantém comparação de revisão e bloqueio de concorrência. O cron retorna resumo sanitizado ao GitHub em vez de descartar resposta. A cadência efetiva depende do provedor de agendamento, das APIs e dos limites de execução.
- Monitoramento automático a cada 30 segundos no painel (consultas ao banco, não IA), progresso PT/EN, seções, estado, histórico das últimas 200 unidades, erros sanitizados, modelo, horário, ID de execução e commit quando disponível. Relatório técnico copiável e exportável. O histórico é limitado e não substitui logs completos de infraestrutura. A próxima execução é uma previsão, não confirmação do GitHub.
- Especialistas históricos: perfis de instruções distintos WW1/WW2 dentro do coordenador compartilhado. Contexto editorial recuperado de até oito artigos aprovados da mesma guerra, para coerência e evitar duplicação; não usado como evidência histórica independente. Não há fine-tuning, vector database completo ou processos independentes permanentemente ativos. Pesquisador, redator, tradutor, descoberta de fotos e validação estrutural são etapas; a verificação de fatos, fontes e licenças continua humana.
- Notícias atuais: busca RSS diária nas fontes existentes para ambas as guerras; repetição limitada quando falhar e registros no painel. O resultado é uma pauta, não uma notícia verificada/publicada; novas fontes institucionais, confirmação primária e geração automática de notícias completas precisam de evolução adicional.
- Reserva de até sete dias futuros: prepara uma data ausente por rodada, além da edição do dia. A entrega de 14 artigos completos ainda deve ser comprovada em produção; alguns dias podem não ter evidência suficiente ou uma das guerras pode faltar.
- Aba Aguardando revisão: inclui textos finalizados pelo agente mesmo se ainda houver pendências, e rascunhos manuais que passam critérios. Exibe texto PT/EN, fotos principais e opções complementares com créditos/licenças, fontes, controles de edição/pausa e aprovação. Fotos complementares selecionáveis e exibidas no artigo publicado. As referências e livros já existentes continuam no portal; seleção automática de livros por artigo não foi adicionada. A revisão humana é obrigatória. Não confundir conteúdo aguardando revisão com conteúdo apto a publicar.
- E-mails: código de envio para artigo aguardando revisão (explicita pendências), resumo diário após horário configurado (06:00 por padrão, Brasília), incidente persistente, confirmação de publicação imediata e agendada. Deduplicação persistente por chave, mais chave de idempotência do serviço. Erros de entrega aparecem no relatório da manutenção quando detectados. Não há garantia de entrega; confirmação imediata pode falhar após publicação. Não se publica automaticamente por falha de e-mail.
- Segurança: login individual Supabase com lista de um e-mail autorizado, separação entre cron/admin, autorização de publicação e agendamento com código de seis dígitos, HMAC, 5 minutos, uso único, 5 tentativas, intervalo de 60 segundos e máximo de 5 envios/hora por revisão, vínculo à revisão e ação. A tabela de códigos tem RLS e acesso de service-role. A migração não altera autorizações antigas de artigos já agendados. A sessão não é armazenada em localStorage; novo login após expirar. Não houve auditoria profissional independente.
- CDG Tech: diagnóstico determinístico e recuperação de fila com backoff, modelos temporariamente suspensos, registros e relatórios. Não altera o código, credenciais ou produção por conta própria e não contrata serviços. Sugestões de correção baseadas nos códigos de erro; não é um agente com acesso irrestrito a GitHub/Vercel.

## Modelos e controle financeiro

Cloudflare: `@cf/meta/llama-3.3-70b-instruct-fp8-fast`, `@cf/openai/gpt-oss-120b`, `@cf/openai/gpt-oss-20b`. GPT-OSS utiliza a rota de chat compatível. Llama preserva o adaptador original. Cloudflare tem franquia compartilhada, por isso o gerenciador usa teto preventivo de 40 chamadas/dia e reserva local conservadora de até 9000 neurônios; estimativa não substitui painel de consumo, e outras aplicações podem consumir a mesma conta. Mantenha o plano Workers Free.

Gemini: `gemini-3.8-flash`, `gemini-3.5-flash-lite`. Tetos preventivos 18 e 400 chamadas/dia, respectivamente, abaixo dos limites de 20 e 500 mostrados no painel do usuário em 09/12/2026. Espaçamento mínimo entre chamadas de cada modelo, data de reset no fuso do Pacífico. Mantenha o projeto no nível gratuito. Não use ferramentas pagas de grounding.

OpenRouter: `openrouter/free`, `meta/muse-ember-1.1:free`, `nvidia/nemotron-3-ultra-550b-a55b:free`, `google/gemma-4-26b-a4b-it:free`. Limite compartilhado preventivo de 45 chamadas/dia. O parâmetro de preço máximo é zero e o código rejeita IDs que não sejam `:free` ou roteador gratuito. O catálogo pode mudar. Modelos adicionais explícitos podem ser cadastrados em `OPENROUTER_FREE_MODELS` (separados por vírgula). Não é necessário trocar chaves se as existentes forem válidas. Meta direta e OpenAI oficial não foram integradas por ausência de franquia/credenciais confirmadas. Groq e SambaNova ficam fora da política 2.1.

Os testes locais usam mocks; não foram feitas requisições reais com as chaves do usuário. O código não sabe o saldo financeiro real nem consegue impedir cobrança se o usuário mudar o plano Cloudflare/Gemini para pago. Não altere faturamento. Valide cada provedor e confirme seu limite antes de ativar o processamento intensivo. A Vercel Hobby deve ser usada apenas para testes não comerciais; antes de monetização, escolha hospedagem compatível com uso comercial.

## Homologação obrigatória

1. `npm install`, `npm test`, `npx next build` em ambiente com rede/dependências.
2. Confirmar que os três artigos da fila antiga preservaram as seções e que o acervo publicado não mudou.
3. Testar os modelos individuais e conferir os contadores de uso reais nos três painéis.
4. Confirmar uma execução agendada real; verificar progresso e logs sem IA pelo monitor.
5. Validar publicação em ambiente de teste: código incorreto, expirado, reenviado, repetido, revisão alterada, duas tentativas concorrentes, envio de e-mail indisponível; nenhum deve permitir publicação indevida. Confirmar login inválido, usuário diferente e CRON_SECRET sem acesso administrativo.
6. Confirmar entrega de e-mail, geração de relatório, fotos complementares, reserva e recuperação de erro simulado.
7. Após 24–48h de medição real, avaliar produtividade/consumo e ajustar. Não prometer dois artigos diários até medir.

## Rollback

Desative as automações antes de rollback. Reverta o commit pelo GitHub Desktop ou redeploy da versão anterior; não exclua a tabela 003 nem o banco, pois é uma migração aditiva. Restaure o ambiente somente se necessário. A versão 2.0 não exige OTP e permite a credencial anterior; portanto rollback reintroduz essa limitação de segurança. Não use publicação antiga sem controles enquanto investiga. Backup deve anteceder a implantação.

## Referências técnicas (consultadas em 09/12/2026)
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/
- https://developers.cloudflare.com/workers/runtime-apis/handlers/scheduled/
- https://openrouter.ai/collections/free-models/
- https://openrouter.ai/pricing
- https://ai.google.dev/gemini-api/docs/pricing/
- https://supabase.com/docs/guides/auth/passwords
- https://resend.com/pricing
- https://docs.github.com/en/actions/concepts/billing-and-usage
