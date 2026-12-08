# Crônicas da Guerra 1.3

Atualização sobre o ZIP 1.2 enviado pelo usuário. Não exige alteração no schema existente (`editorial_editions`). Preserve `.git` e variáveis de ambiente. Extraia o ZIP e copie os arquivos da raiz para o repositório.

## Operação
1. Vercel: confirme Ready e abra /pt/admin. Informe CRON_SECRET (não compartilhe).
2. Testar APIs: chamada pequena por provedor configurado. Ordem de geração: OpenRouter (roteador exclusivamente gratuito), Cloudflare (modelo fixo), Gemini (modelo configurado), Groq opcional. Cloudflare/Gemini/Groq precisam estar em contas gratuitas sem faturamento habilitado; não é possível impor franquia dessas contas pelo aplicativo. Limite zero do OpenRouter pode bloquear a chave; diagnóstico deve verificar. Não habilite recarga automática.
3. Gerar edição diária: pesquisa eventos por data, prepara rascunhos PT e EN em chamadas separadas; fontes insuficientes podem resultar em edição parcial ou falha. Leia os erros no histórico. Trabalhos interrompidos por mais de dez minutos podem ser repetidos. Cron existente permanece, mas produz rascunhos, não publicação automática.
4. Rascunhos e histórico: leia os textos, verifique todas as fontes e selecione imagem candidata somente depois de confirmar identidade e licença. Aprove para publicar. Não há revisão factual independente automatizada nesta versão.
5. Pesquisar notícias: selecione uma pauta para preencher o editor manual, consulte a matéria original e escreva conteúdo próprio em ambos os idiomas. Salve o rascunho e aprove. É possível cadastrar artigos manualmente sem IA. Imagens exigem créditos, licença e fonte. Nenhuma notícia é publicada apenas a partir de uma manchete RSS.

## Alterações
- Página inicial separa acontecimentos do dia nas duas guerras, artigos do dia, acervo e notícias. Incluído registro de Malvinas em 8/12/1914, sem foto não validada comercialmente.
- Um seletor de data para ambas as guerras, usa 2024 como referência de mês/dia inclusive 29/02. Não é o ano do evento.
- Ajustes de proporção das imagens e controles do atlas (velocidade, territórios, filtro mensal, escala de marcadores). Mantidos os 146 eventos e 12 livros.
- Preservadas capas reais via Open Library; a entrega não inclui cópias locais nem confirma carregamento/licença comercial.
- Não há chaves reais no ZIP. Não há modelo pago no roteador OpenRouter; demais provedores dependem do plano da conta.

## Testes e limites
10 testes Node aprovados (inclui falha simulada OpenRouter e fallback Cloudflare, validação de rascunho, dados, RSS, data). Parser TypeScript: 44 módulos JS/MJS sem erros sintáticos. Não equivale a build Next.js. Não testados: compilação integral, credenciais reais, renderização visual em navegador, execução cron/Vercel e publicação real no Supabase. O acervo não é exaustivo; calendário parcial, fronteiras esquemáticas e 2.5D, não modelos militares 3D. A meta de 1500 palavras por idioma depende da suficiência das fontes e revisão humana. Fotos ausentes são sinalizadas; não são substituídas por imagens de outro evento. Não alterar planos para pagos; Vercel Hobby somente para testes não comerciais.
