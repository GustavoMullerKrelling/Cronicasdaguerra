# Crônicas da Guerra — Versão 0.9

## Principais melhorias

- correção do destaque “Neste dia”, deixando-o como foco principal da home;
- manutenção de créditos e referências nas imagens e nos artigos;
- reforço dos artigos-base com ensaios editoriais mais longos e seção de fontes;
- criação do **Atlas Interativo** (`/[locale]/atlas`), com:
  - alternância entre Primeira e Segunda Guerra;
  - navegação por ano;
  - mapa arrastável;
  - marcadores de batalhas clicáveis;
  - painéis laterais com imagem e resumo;
  - indicação visual de territórios dominados por blocos/regimes da época;
  - destaque para Europa, Norte da África e Pacífico;
- links do atlas integrados ao cabeçalho e às páginas de cronologia anual;
- manutenção da página **Biblioteca** com lista de livros recomendados.

## Observações importantes

- O atlas desta versão é uma **representação editorial e interativa**, não um mapa geopolítico de precisão cartográfica.
- Para manter o projeto leve e estável, os “territórios” foram representados em camadas estilizadas e não como fronteiras GIS detalhadas.
- As marcas territoriais e referências a regimes são usadas **somente em contexto histórico e educacional**.
- Algumas fotografias do atlas dependem de URLs públicas externas. Se alguma imagem cair, basta substituir o URL no arquivo `data/war-map.js`.
- Não foi validado build final com `npm install && npm run build` dentro deste ambiente, porque a instalação dos pacotes excedeu o tempo disponível do container.
