# Matriz de requisitos e validação — 2.2.1 consolidada

10/12/2026. Escopo obtido das instruções coladas pelo administrador e da recuperação parcial do histórico do chat Projetos. O histórico integral e os e-mails originais não foram recuperados; não se presumiu seu conteúdo. Base: ZIP 2.2.1 anterior. Status local não é homologação em produção.

| Requisito | Implementação / evidência local | Limite ou validação externa |
|---|---|---|
| Prioridade da edição atual e reserva | `queue22.mjs`, `editorial.mjs`; testes de fila e reserva anteriores + pausa | Verificar banco/cron real e volume diário |
| Rascunhos vencidos | `expiry221.mjs`; proteção/retomada testadas | Legados ambíguos são preservados; revisar manualmente |
| Preservação de publicações, textos e edição manual | `lifecycle`, `revision`, `expiry221`; testes locais | Backup e verificação real do acervo |
| Relevância, data e duplicidade | `topics22`, `editorial`; testes de exclusão preliminar e auditoria | Heurística conservadora, não validação histórica semântica. Causas/consequências fora do período exigem curadoria. |
| Auditoria das pautas existentes | Avisos no monitor, sem alterações automáticas | Revisão humana do passivo |
| Library of Congress | `archive-research`, `research`; teste de endpoint, parsing e fallback | Consulta real pendente |
| OpenAlex | Anônimo padrão; chave somente após confirmação explícita; teste | Franquia/conta real pendentes |
| Europeana | Chave e confirmação explícita; teste simulado de resultados | Requer chave gratuita válida e teste real |
| Reutilização de pesquisa | `archiveResearch` no JSON de revisão, cache de seis horas, teste de persistência | Metadados e resumos são pistas; verificação do original obrigatória; consultas wiki ainda podem repetir na pesquisa complementar |
| GPT-OSS-120B e 20B no Groq | IDs oficiais, pool opcional, compartilhamento de cap e cooldown; testes | Cadastro bloqueado anteriormente; chave e teste real pendentes |
| Seleção por tarefa e desempenho | `providers`, histórico de sucessos/falhas e ranking por tarefa; testes | Não é treinamento autônomo ou otimização garantida; histórico limitado |
| Tratamento 429/503/timeouts | Cooldown por provedor/modelo, fallback, retentativas; preservação de blocos testada na base | A adaptação de tamanho de tarefa existente é limitada; não há ajuste dinâmico de timeout por erro em todos os caminhos |
| Texto curto e evidência insuficiente | Complementação por blocos e pesquisa adicional na base; validação de bloco | Não gera sem evidência suficiente; não garante prazo |
| Resposta incompleta | Aproveitamento de redação terminada em frase e validada, sem aceitar tradução truncada; teste | Respostas incompletas não aproveitáveis são recusadas |
| Recuperação de pausas técnicas | `recoverable`, `advance`; testes anteriores | Pausas manuais respeitadas; legados sem origem segura não removidos nem retomados indiscriminadamente |
| Seis agentes, estado, tarefas, controle | `agents221`, `queue22`, painel, persistência CAS; teste da lógica de pausa | Papéis no mesmo executor; controles automáticos apenas, não seis serviços; não interrompem etapa já iniciada. Histórico e exportação compartilhados, sem histórico independente completo por agente. |
| Indicadores de desempenho | Métricas de taxa de sucesso e duração por tentativa; atividade por artigo, palavras e volume | Histórico de até 200 eventos; não há medição completa de tempo total nem custo faturado por artigo; estatísticas são observações locais |
| Relatório diário 06h | `operations21`; horário São Paulo existente, conteúdo ampliado | Depende de cron disponível; não é garantia de execução exatamente às 06h |
| E-mails profissionais, deduplicação e alertas | `mail221`, `security21`, `operations21`; teste HTML, incidentes, limites; persistência de notificações da base | Resend real pendente; consolidação por dia pode atrasar incidente novo; publicação/pronto dependem do próximo ciclo |
| Agendador indisponível | Alerta ao acionar contingência GitHub; não há alerta autônomo se todos os executores caírem | Teste externo de fallback, cron e entrega |
| Proteção de dias sem conteúdo | Contingência editorial da base, teste de artigos aprovados | Verificar página pública em ausência de pauta |
| Reserva, dois artigos/dia, 1.500–2.500 palavras por idioma | Regras e validação mantidas; meta de 14 artigos | Sem garantia de capacidade gratuita ou conclusão diária |
| Aprovação humana, OTP, agendamento, autenticação | Base 2.1–2.2 mantida, testes existentes | Login real, Resend OTP, revisão e publicação autorizada pendentes |
| Investimento adicional R$ 0,00 | Sem contratação, chamadas pagas ou deploy; chaves opcionais desativadas por padrão | Planos gratuitos e ausência de pagamento precisam ser confirmados no painel de cada serviço. Nenhuma garantia de gratuidade permanente. |
| Segurança, regressão e compilação | 90/90 testes, 87 arquivos, 237 imports, zero erros estáticos | Build Next.js pendente; ENOTCACHED; produção não homologada |

## Critérios antes de promover a produção

- [ ] Backup do repositório e do Supabase; migrações existentes verificadas.
- [ ] GitHub Actions verde, incluindo build Next.js.
- [ ] Prévia isolada, sem acesso de escrita ao banco de produção.
- [ ] Verificação de contas gratuitas e variáveis de ambiente sem vazamento de segredos.
- [ ] Teste de pesquisa real, um provedor opcional por vez; conferência das fontes e licenças.
- [ ] Testes de painel, lixeira, pausa/retomada, revisão, OTP, agendamento, notificações e contingência.
- [ ] Confirmação de preservação do acervo e progresso; nenhuma publicação não autorizada.
- [ ] Agendador principal único, sem concorrência desnecessária; monitoramento dos primeiros ciclos.
