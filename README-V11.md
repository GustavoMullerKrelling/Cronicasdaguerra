# Crônicas da Guerra 1.1

Atualização sobre a versão 1.0. Copie o conteúdo da pasta extraída para a raiz do repositório; preserve .git. Não há migração SQL obrigatória.

- Home: data em America/Sao_Paulo, seleção apenas dos eventos correspondentes, sem reaproveitar a manchete de ontem. Calendário local de datas exatas da cronologia existente, acrescido de 8/12/1941 (National Archives). Fotografia de Pearl Harbor é contextual, de 7/12, e não da declaração de guerra. Se não carregar, exibe acesso ao acervo. Datas sem registro exibem mensagem explícita.
- /pt/calendario e /en/calendario: 366 dias navegáveis; o preenchimento factual ainda é parcial.
- /pt/busca e /en/busca: pesquisa por artigos, eventos datados e catálogo de livros.
- /pt/admin e /en/admin: painel editorial básico, autenticado por CRON_SECRET na API, sem persistir a senha no navegador. Consulte tarefas, leia rascunhos e aprove uma edição inteira após revisão humana. Não compartilhe o segredo; troque o valor exposto anteriormente na Vercel e reimplante. Não há sistema de contas individuais.
- Gemini: recuperação de falhas mantida, tentativa de modelo alternativo em falhas temporárias, descarte de artigos reprovados pela IA e de listas de fontes alteradas. Não há garantia de disponibilidade ou de aprovação de textos. Nenhum teste real com credenciais foi realizado.
- Cron diário existente preservado (03:00 UTC = meia-noite de Brasília); notícias podem ser solicitadas pelo painel. Agendamento semanal separado não habilitado. Publicação automática irrestrita permanece desativada.
- Atlas, biblioteca, cronologias e artigos existentes preservados. Nenhuma alegação de cobertura integral das guerras.

Teste: após o push, confirme Ready na Vercel e acesse /pt, /pt/calendario?date=12-08, /pt/busca?q=Pearl, /pt/atlas e /pt/admin. Use a senha CRON_SECRET no painel, não no chat. Verifique a lista de tarefas e execute uma vez se necessário. Antes de aprovar, confira fontes, imagens e ambos os idiomas.

Limitações: fontes gerais do calendário herdado não são auditoria individual de cada evento; preencher datas faltantes requer pesquisa. Instalação de dependências e compilação Next.js não foram executadas neste ambiente. Fotografias dependem da disponibilidade dos acervos. Os planos gratuitos e as regras de uso comercial devem ser respeitados.
