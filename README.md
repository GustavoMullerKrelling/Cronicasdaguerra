> **Pacote consolidado 2.2.1 (10/12/2026):** instruções prioritárias em [README-V221.md](README-V221.md) e [matriz de validação](docs/MATRIZ-V221-CONSOLIDADA.md). Não utilizar os ZIPs 2.2/2.2.1 anteriores. Build e homologação ainda pendentes.

# Crônicas da Guerra — v0.5

Esta pasta transforma o protótipo HTML em uma base de aplicação preparada para produção.

## O que já foi preservado/melhorado
- identidade visual de revista histórica;
- PT/EN com URLs próprias (`/pt` e `/en`);
- seção “Neste dia na história” ligada a dados estruturados;
- artigos relacionados ao evento;
- seletores independentes WWI 1914–1918 e WWII 1939–1945;
- páginas indexáveis por artigo, guerra e ano;
- livro recomendado com atributo de link patrocinado;
- `robots` e `sitemap` básicos;
- schema PostgreSQL/Supabase;
- endpoint de cron seguro em modo placeholder que **não autopublica**;
- protótipo original preservado em `/original`.

## Rodar localmente
Requer Node.js 20.9+.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Abra `http://localhost:3000` (redireciona para `/pt`).

## Banco
Crie um projeto Supabase e execute `supabase/migrations/001_initial.sql` no SQL Editor. Depois configure as variáveis do `.env.local`.

## Importante
Os dados em `data/demo.js` ainda são demonstrativos. A etapa seguinte é trocar esse arquivo por consultas ao Supabase e criar o painel editorial.

Leia `docs/ARQUITETURA.md` para o plano de produção.


## Atualização 0.5
O acervo inicial bilíngue é sempre combinado com edições publicadas. A automação pode retomar edições failed atomicamente; running, review e published continuam protegidas contra duplicação. A publicação continua manual por segurança.

## Versão 2.0
Consulte [README-V20.md](README-V20.md) para instalação, automação, validação e rollback.

## Versão 2.1 (candidata a homologação)
Comece por [README-V21.md](README-V21.md). A atualização requer configuração de segurança e uma migração aditiva, além de validação em ambiente real antes de publicar.

## Atualização 2.2.1
Consulte [README-V221.md](README-V221.md) e [validação](docs/VALIDACAO-V221.txt).
