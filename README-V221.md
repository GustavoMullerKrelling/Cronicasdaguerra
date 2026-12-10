# Crônicas da Guerra 2.2.1 — pacote consolidado

Revisão de 10/12/2026. Substitui o ZIP 2.2.1 anteriormente entregue. Pacote integral, derivado do ZIP 2.2.1 enviado pelo administrador, que continha a atualização 2.2. O repositório em produção mostrado pelo administrador ainda estava na versão 2.1. Não é necessário instalar 2.2 separadamente.

## Alterações

- Prioridade editorial: edição atual antes da futura; vencidas não impedem a produção diária. A reserva respeita a configuração de até sete dias. Pautas antigas só retornam à produção quando selecionadas pelo editor ou em fluxos de revisão elegíveis. Mantém a alternância entre guerras e bloqueios de concorrência.
- Lixeira reversível: somente rascunhos automáticos novos, vencidos, com origem inequívoca, sem edição humana, aprovação, pausa manual, conclusão ou execução em curso. Textos, imagens, fontes e progresso preservados. Registros legados cuja origem não está identificada ficam intactos. A restauração protege contra nova retirada automática. Nunca há exclusão definitiva automática.
- Relevância: validação preliminar determinística da relação textual com a guerra, data, descrição e fontes de pautas externas; calendário local curado tem prioridade. Duplicidades continuam bloqueadas. A auditoria de pautas existentes é informativa, sem apagar ou reclassificar automaticamente. Não é verificação historiográfica completa: causas/consequências fora dos anos da guerra exigem curadoria; não se abriu geração automática irrestrita fora do período.
- Pesquisa: integra Library of Congress, OpenAlex e Europeana no fluxo de pesquisa inicial, complementar e pesquisa manual. Mantém os índices de citação, registra resultados, status por fonte e reutiliza os registros dos acervos por seis horas. Metadados relevantes são apresentados como pistas não verificadas; registros apenas com título não são tratados como prova dos fatos. O painel mostra os links e descrições. Não baixa documentos integrais ou resolve licenças automaticamente. Wikipédia permanece uma pista complementar. Não usa IA para pesquisar estes catálogos.
- Groq: IDs oficiais `openai/gpt-oss-120b` e `openai/gpt-oss-20b`, integrados ao pool já existente quando a conta gratuita for confirmada explicitamente. Compartilham limite local de 24 chamadas/dia, respeitando a política geral e cooldown. OpenRouter permanece restrito a modelos grátis. Mantidos Cloudflare, Gemini e os limites existentes. SambaNova permanece excluída do pool. Respostas truncadas de redação podem ser aproveitadas se terminarem em frase e passarem pelas validações existentes; traduções truncadas continuam recusadas. A política de retentativas e pesquisa complementar da 2.2 é mantida; não garante recuperação de toda resposta ou conclusão sem evidência.
- CDG Tech: painel com as seis funções operacionais, seus controles persistidos de pausa/retomada automática, estados inferidos da fila/histórico, última atividade identificável, próxima elegibilidade, auditoria de pautas, métricas de modelos e atividade recente por artigo. São papéis do mesmo executor coordenado, não seis processos independentes. Pausa não interrompe uma requisição que já iniciou; aplica-se à próxima etapa automática. A pausa de CDG Tech suprime alertas não essenciais, nunca desativa segurança, monitoramento, OTP ou limites de orçamento. Ações manuais permanecem possíveis.
- E-mails: texto e HTML em português, links HTTPS clicáveis, escape de conteúdo, relatório diário com falhas agrupadas, limite preventivo e alerta de franquia a 80% do limite local. Aviso de agendador principal quando a contingência GitHub realmente estiver em operação; se todos os executores estiverem fora do ar, o próprio portal não consegue enviar um alerta. Incidentes persistentes consolidados em um envio por dia, com detalhes no histórico técnico. Notificações de artigo pronto e publicação mantêm idempotência e retentativas, dependentes do ciclo do agendador e do Resend. Não equivalem a envio instantâneo garantido.
- Segurança: preservadas a autenticação, autorização OTP de cinco minutos vinculada à revisão, aprovação humana, publicação agendada autorizada, CAS, leases, exportação de relatórios e orçamento preventivo. Sem novas migrações SQL. Nenhuma alteração de banco/serviço externo foi feita durante a criação deste pacote.

## Configuração das novas APIs

Library of Congress e OpenAlex anônimo são públicos e habilitados por padrão; `CDG_LOC_ENABLED=false` ou `CDG_OPENALEX_ENABLED=false` desabilitam as respectivas consultas. A disponibilidade e limites podem variar. As integrações com chave abaixo permanecem inativas por padrão:

| Serviço | Variáveis exclusivamente no servidor (Vercel) |
|---|---|
| OpenAlex com chave | `OPENALEX_API_KEY`, `CDG_OPENALEX_FREE_CONFIRMED=true` |
| Europeana | `EUROPEANA_API_KEY`, `CDG_EUROPEANA_FREE_CONFIRMED=true` |
| Groq | `GROQ_API_KEY`, `CDG_GROQ_FREE_CONFIRMED=true` |

Só configurar após verificar conta gratuita, limites reais e ausência de cobrança automática ou créditos comprados. A flag é uma confirmação humana, não uma consulta ao faturamento. Não colocar segredos no GitHub, no código ou em variáveis `NEXT_PUBLIC_*`. Os limites locais não são garantia de custo zero se a conta externa tiver faturamento habilitado. Não habilitar modelo pago, não contratar plano ou cadastrar cartão. Não é necessário ativar nenhuma das três chaves para testar o portal.

Documentação técnica consultada em 10/12/2026:
- https://www.loc.gov/apis/json-and-yaml/requests/endpoints/
- https://help.openalex.org/api/authentication/
- https://help.openalex.org/access/pricing/
- https://europeana.atlassian.net/wiki/spaces/EF/pages/2385739812
- https://www.europeana.eu/en/how-to-register-for-and-manage-an-api-key
- https://console.groq.com/docs/model/openai/gpt-oss-120b
- https://console.groq.com/docs/model/openai/gpt-oss-20b
- https://console.groq.com/docs/rate-limits

## Instalação segura: 2.1 → 2.2.1 consolidada

1. Não use os ZIPs anteriores. Preserve o commit de produção da 2.1 e exporte o banco Supabase, inclusive as tabelas editoriais. Confirme que as migrações 001–003 existentes estão aplicadas. Não execute novamente SQL destrutivo. Não é necessária migração 004.
2. Crie uma branch de homologação `versao-2.2.1` a partir da principal no GitHub. Faça o upload da árvore completa do ZIP, incluindo `.github`, `.gitignore` e `.env.example`, sem copiar `.git`, `.env` real ou arquivos de backup para o repositório. Preferir GitHub Desktop para preservar diretórios. Compare o diff antes de confirmar. Não altere ainda a branch de produção.
3. Confirme o workflow `Verify portal` (Node 22, instalação, testes, build). Localmente: `npm install --no-audit --no-fund`, `npm test`, `node scripts/audit-source.cjs` (requer TypeScript disponível) e `npx next build`. Build vermelho bloqueia a implantação.
4. Valide a prévia Vercel, se houver ambiente de homologação isolado e autorizado. **Não execute rotas administrativas ou cron da prévia contra o Supabase de produção.** A prévia não deve ter CRON_SECRET nem credenciais de escrita de produção. Não copiar o banco de produção para ambiente público.
5. Antes da promoção, suspenda temporariamente o gatilho Cron do Worker Cloudflare (`*/15 * * * *`), mantenha GitHub/Vercel Cron desativados e confirme que não há ciclo em execução. Não exclua o Worker nem segredos. Faça backup final. Verifique as configurações existentes e o plano gratuito dos serviços.
6. Só após testes e revisão, incorpore a branch à principal. Confirme Vercel Production Ready, acesso ao painel e preservação dos artigos/contagens de progresso. Confira especificamente as pautas Jerusalém, declarações de guerra e Normandia, e o artigo publicado das Malvinas. A comparação usa os dados reais do banco, não os números do ZIP.
7. Reative apenas o gatilho Cloudflare depois de validar o endpoint. O Worker 2.1/2.2 compatível pode ser mantido; o arquivo opcional `cloudflare-worker/worker.mjs` identifica explicitamente a origem. O GitHub de contingência é opcional e exige verificação separada; não reative também o Cron Vercel. Observe o primeiro ciclo, relatório, lixeira e evolução da fila. HTTP 200 não significa artigo concluído.
8. Valide em homologação/produção autorizada: pesquisa pública, respostas de APIs, cotas, ambos os historiadores, pausa/retomada, lixeira, revisão, OTP, agendamento, notificações Resend, cron e recuperação. Somente depois testar um modelo/chave opcional por vez e monitorar o faturamento. Não habilitar pagamento.
9. Em caso de erro, suspenda automação e reverta o commit à versão anterior. Não restaure o banco cegamente nem apague rascunhos produzidos depois do backup. Itens na lixeira podem ser restaurados individualmente.

## Resultado desta validação

90 testes Node passaram (80 do ZIP de origem, mais 10 específicos desta revisão); 87 arquivos de código analisados e 237 imports relativos resolvidos, sem erros sintáticos. Dois testes históricos de pesquisa Wikimedia foram isolados explicitamente das novas APIs simuladas; nenhuma expectativa de segurança foi removida. A validação das novas APIs é por respostas simuladas e documentação oficial, não chamadas reais. O build completo não foi executado: `npm install --offline` falhou com ENOTCACHED para @supabase/supabase-js. Portanto é uma candidata consolidada para homologação, não uma versão certificada em produção. Leia `docs/MATRIZ-V221-CONSOLIDADA.md` e `docs/VALIDACAO-V221.txt`.
