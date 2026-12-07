# Arquitetura de produção — Crônicas da Guerra

## Stack recomendada
- Frontend/SSR/SEO: Next.js 16 (App Router).
- Hosting/CDN: Vercel.
- Banco, autenticação do painel, storage inicial e jobs: Supabase/PostgreSQL.
- Imagens históricas: armazenar metadados de origem/licença; usar Wikimedia Commons, Imperial War Museums, Library of Congress e outras coleções somente conforme licença/termos.
- Automação: Cron -> função editorial -> pesquisa em fontes permitidas -> rascunho -> verificação -> fila `review` -> publicação.
- Analytics/SEO: Google Search Console + GA4 (consentimento quando aplicável).
- Monetização: AdSense depois de conteúdo editorial suficiente; links afiliados com `rel="sponsored nofollow"`.

## Regra editorial da IA
A IA não deve publicar fatos históricos inéditos sem fonte. Cada artigo precisa manter:
1. URLs/referências das fontes;
2. status de verificação;
3. licença/crédito de imagem;
4. autor/revisor;
5. versão PT e EN;
6. log do job que originou o rascunho.

Pipeline sugerido: `idea -> research -> draft -> review -> scheduled -> published`.

## Rotas
- `/pt` e `/en`
- `/{locale}/artigos/{slug}`
- `/{locale}/guerra/ww1/{1914..1918}`
- `/{locale}/guerra/ww2/{1939..1945}`
- futuro: `/{locale}/neste-dia/{mes}/{dia}`
- futuro: `/{locale}/biblioteca/{slug}`

## Neste dia na história
Consultar `historical_events` por mês/dia, retornar somente `verified=true`, ordenar por `importance`, e buscar artigos associados em `event_articles`. Se não houver evento verificado, mostrar estado vazio; nunca inventar evento para preencher espaço.

## SEO bilíngue
Cada tradução terá URL própria, canonical, `hreflang`, sitemap, dados estruturados `Article`, Open Graph e metadados independentes. A tradução em inglês não deve ser somente uma troca visual via JS.

## AdSense e privacidade
Antes do pedido de aprovação: conteúdo original substancial, páginas Sobre/Contato/Política de Privacidade/Política Editorial, navegação completa, domínio próprio, sem páginas vazias. Preparar CMP/consentimento para os territórios aplicáveis e documentação de LGPD para usuários do Brasil.

## Próximas fases
1. Infraestrutura: domínio, Vercel, Supabase e repositório Git.
2. Migrar o layout para componentes e conectar o banco.
3. Painel editorial protegido.
4. Calendário histórico inicial com fontes verificadas.
5. Pipeline de IA em modo rascunho/revisão.
6. Biblioteca e afiliados.
7. SEO técnico, Search Console e analytics.
8. AdSense após o site estar editorialmente maduro.
