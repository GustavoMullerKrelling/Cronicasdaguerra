# Crônicas da Guerra 1.2 — revisão de engenharia

Substitua o conteúdo do repositório com este ZIP (preserve .git e variáveis Vercel). Nenhuma migração obrigatória. Commit, push, confira o deploy. Não exponha CRON_SECRET.

## Mudanças
- Foto de 8/12: registro da assinatura da declaração de guerra, separado de Pearl Harbor. Fonte: https://commons.wikimedia.org/wiki/File:Franklin_Roosevelt_signing_declaration_of_war_against_Japan.jpg
- Cards com tratamento explícito de imagem indisponível, sem imagem genérica de outra batalha. Imagens novas geradas não reutilizam as já registradas nas últimas 30 edições publicadas.
- 12 edições identificadas no catálogo Open Library, com capas remotas e referência à edição (https://openlibrary.org/dev/docs/api/covers). Disponibilidade e direitos de exibição comercial precisam ser confirmados; não são capas artificiais. Se ausentes, mostra aviso.
- Google News e Bing News consultados de forma independente. Pesquisa retorna pautas e diagnóstico por fonte, sem IA e sem publicar manchetes como artigos. Produção de notícias completas ainda necessita coleta de fontes e revisão.
- 146 fichas de acontecimentos em PT/EN, links do atlas, busca e sitemap; fichas são índices para pesquisa, não dossiês completos. Mapas territoriais aproximados, sem modelos 3D reais.
- Ajustes de espaçamento, tipografia, miniaturas, biblioteca, navegação móvel, foco acessível e central editorial. Novidades históricas e notícias separadas.
- Proteção de arquivos .env via .gitignore. Banco indisponível pode manter acervo local.

## Testes
`npm test`: sete testes locais, incluindo falha 503 simulada, deduplicação, data de Brasília, dados do atlas e identificadores de livros. Sintaxe JSX/JS verificada com TypeScript instalado no ambiente. Sem acesso DNS ao registro npm, não foi possível executar npm install, build Next.js ou teste visual no navegador. Não foram validados endpoints reais, disponibilidade das capas, credenciais Gemini ou publicação Vercel.

## Limitações
Calendário não cobre todos os dias; geração Gemini segue sujeita à API e à revisão humana. A pesquisa RSS não substitui apuração; nenhuma publicação automática de notícia a partir de manchete. Atlas não cobre todas as batalhas nem fronteiras cartográficas exatas. Não use Vercel Hobby comercialmente sem verificar condições. Não há garantia de ausência de bugs.
