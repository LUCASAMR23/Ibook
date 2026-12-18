# ibook

Uma livraria editorial com livros em perspectiva 3D, busca por título, autor ou ISBN, filtros por gênero, favoritos, comparação de lojas e carrinho persistente.

**Site:** https://lucasamr23.github.io/Ibook/

## Rodar localmente

Node.js 24 e npm:

```sh
npm ci
npm run dev
```

Abra o endereço informado pelo Vite (normalmente http://127.0.0.1:5173).

```sh
npm run build
npx playwright install chromium
npm test
```

No Windows com Edge, também é possível executar os testes com `$env:PLAYWRIGHT_CHANNEL='msedge'; npm test` no PowerShell.

## O que funciona

- Layout responsivo, menu lateral expansível, navegação por teclado e movimento reduzido.
- Busca sem distinção de acentos, gêneros, ordenação e estado vazio.
- Capas locais, livros com perspectiva CSS, detalhes e comparação por ISBN.
- Carrinho com quantidades de 1 a 20, remoção e subtotal de referência.
- Favoritos e nome de perfil salvos no navegador, com opção de apagar dados.
- Links para lojas reais, incluindo pesquisa por ISBN na Amazon.

## Catálogo e compras

O catálogo inicial tem seis livros. Os preços são um **registro manual da consulta em 17/12/2026**, não uma integração em tempo real. Preços sem verificação não são inventados. O aplicativo sinaliza registros com mais de sete dias. Os links e notas de cada oferta estão em `src/catalog.ts`; as fontes das capas estão em `public/covers/sources.json`. Consulte [SOURCES.md](SOURCES.md).

O ibook não tem estoque próprio, pagamento, autenticação ou servidor de pedidos. Seu carrinho organiza a compra, concluída separadamente nos sites dos vendedores. O subtotal usa o menor preço regular registrado, sem frete ou desconto de Pix; livros sem preço não entram no subtotal. Não há integração de carrinho com as lojas nem garantia de estoque. O perfil é local, não uma conta autenticada.

Para evoluir para venda própria, serão necessários catálogo/estoque do vendedor, backend de pedidos, provedor de pagamento, cálculo de frete e atendimento. Atualização automática de ofertas requer APIs ou feeds autorizados das lojas; não há raspagem agendada nesta versão.

## Publicação

GitHub Actions executa TypeScript, build e testes Playwright. O workflow Pages publica `dist` a cada push em `main`. React 19, TypeScript, Vite e Lucide; CSS 3D sem WebGL. Fontes DM Sans e DM Serif Display via Google Fonts, com alternativas locais do sistema.
