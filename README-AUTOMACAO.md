# v0.4 — Gemini, teste gratuito
- Preserve o banco atual. Não execute migrations novamente.
- Vercel: GEMINI_API_KEY (segredo), GEMINI_MODEL (opcional, padrão gemini-3.8-flash; confirme disponibilidade no AI Studio), CRON_SECRET (segredo aleatório de pelo menos 32 caracteres). O código aceita SUPABASE_SERVICE_ROLE_KEY ou SUPABASE_SECRET_KEY. Não habilite faturamento Gemini.
- Crie CRON_SECRET no servidor antes de testar. GET /api/cron/editorial?slot=daily com Authorization: Bearer <CRON_SECRET>. O cron diário é às 03 UTC, horário aproximado no Hobby. Notícias podem ser executadas manualmente com slot=news; agendamento semanal ainda não instalado.
- Pesquisa histórica: API de calendário Wikipedia, extratos recuperados e URLs conferidas contra os resultados. Notícias: RSS do Google News (somente pistas, não texto integral). Gemini não usa grounding pago. Wikimedia e Google Books consultados como candidatos; falhas não geram imagens ou livros inventados.
- Todas as edições ficam em review, inclusive quando AUTO_PUBLISH=true: ainda não há verificação independente suficiente. Revise o payload na tabela editorial_editions antes de alterar status para published. Não publique edições vazias ou com informações não verificadas. Se não houver material suficiente, pode não haver artigo.
- Uma execução por data/slot; em falha, confira logs antes de remover o registro para repetir. Não há repetição automática de 429. Não exponha segredos.
- Vercel Hobby somente para testes pessoais não comerciais. Quotas podem mudar. Não há garantia de acesso gratuito permanente nem de produção de dois artigos diariamente.
- Teste sintático do módulo, sem chamadas reais à API nem build completo. A imagem principal usa outro endereço Commons, não verificado ao vivo.
