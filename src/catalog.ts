export type Offer = { store: string; url: string; price?: number; note?: string };
export type Book = { id: string; title: string; author: string; category: string; isbn: string; format: string; publisher: string; color: string; description: string; offers: Offer[] };
export const observedOn = '2026-12-17';
export const dateLabel = '17/12/2026';
export const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const isStale = () => Date.now() - new Date(`${observedOn}T23:59:59-03:00`).getTime() > 7 * 86400000;
export const minPrice = (b: Book) => Math.min(...b.offers.flatMap(o => o.price === undefined ? [] : [o.price]));
export const sortedOffers = (b: Book) => [...b.offers].sort((a, z) => (a.price ?? Infinity) - (z.price ?? Infinity));
const amazon = (isbn: string): Offer => ({ store: 'Amazon', url: `https://www.amazon.com.br/s?k=${isbn}`, note: 'Busca pelo ISBN. Confirme edição, vendedor e preço.' });
export const books: Book[] = [
  { id: 'biblioteca', title: 'A biblioteca da meia-noite', author: 'Matt Haig', category: 'Romance', isbn: '9786558380542', format: 'Brochura', publisher: 'Bertrand Brasil', color: '#e4e9df', description: 'Entre escolhas feitas e caminhos possíveis, Nora encontra uma biblioteca onde cada livro abre uma outra vida. Um romance sobre recomeços e o que faz uma vida valer a pena.', offers: [
    {store: 'Myre', price: 64.90, url: 'https://www.myre.com.br/a-biblioteca-da-meia-noite-9786558380542', note: 'Preço regular. Pix anunciado: R$ 61,66.'},
    {store: 'Livraria Unesp', price: 64.90, url: 'https://www.livrariaunesp.com.br/a-biblioteca-da-meianoite-matt-haig-bertrand-brasil-9786558380542/p', note: 'Preço da página indexada; confirme na loja.'}, amazon('9786558380542')] },
  { id: 'habitos', title: 'Hábitos atômicos', author: 'James Clear', category: 'Desenvolvimento', isbn: '9788550807560', format: 'Brochura', publisher: 'Alta Books', color: '#eee5d7', description: 'Pequenas ações, repetidas com intenção, podem transformar uma rotina. James Clear apresenta ferramentas para construir hábitos e tornar a mudança mais sustentável.', offers: [
    {store: 'Americanas', price: 59.99, url: 'https://www.americanas.com.br/livro-habitos-atomicos-um-metodo-facil-e-comprovado-de-criar-bons-habitos-e-se-livrar-dos-maus-1-ed-171695134-2055912/p', note: 'Vendido pela Americanas. Pix anunciado: R$ 58,19.'},
    {store: 'Alta Books', price: 60.90, url: 'https://altabooks.com.br/produto/habitos-atomicos/', note: 'Preço regular da editora.'}, amazon('9788550807560')] },
  { id: 'sofia', title: 'O mundo de Sofia', author: 'Jostein Gaarder', category: 'Filosofia', isbn: '9788535921892', format: 'Brochura', publisher: 'Companhia das Letras', color: '#e8ded5', description: 'Perguntas anônimas levam Sofia a uma viagem pela história da filosofia. Um encontro entre mistério, imaginação e as grandes questões sobre quem somos.', offers: [
    {store: 'Myre', price: 89.90, url: 'https://www.myre.com.br/o-mundo-de-sofia-romance-da-historia-da-filosofia-9788535921892', note: 'Preço regular. Pix anunciado: R$ 85,40.'}, amazon('9788535921892')] },
  { id: 'hobbit', title: 'O Hobbit', author: 'J. R. R. Tolkien', category: 'Fantasia', isbn: '9788595084742', format: 'Capa dura', publisher: 'HarperCollins Brasil', color: '#e3e7e4', description: 'Bilbo Bolseiro deixa o conforto de casa para uma aventura com anões, enigmas e um dragão. Uma porta de entrada para a Terra-média e suas histórias extraordinárias.', offers: [
    {store: 'Myre', price: 74.90, url: 'https://www.myre.com.br/o-hobbit-plus-poster-9788595084742', note: 'Edição com pôster. Preço regular, sem frete.'}, amazon('9788595084742')] },
  { id: 'orgulho', title: 'Orgulho e preconceito', author: 'Jane Austen', category: 'Romance', isbn: '9788563560155', format: 'Brochura', publisher: 'Penguin-Companhia', color: '#e9e1e7', description: 'Elizabeth Bennet e Mr. Darcy descobrem o quanto uma primeira impressão pode esconder. Um clássico de encontros, ironia e convenções sociais.', offers: [
    {store: 'Livraria Partilhando', price: 69.65, url: 'https://www.partilhando.com.br/livro-orgulho-e-preconceito-2026-09-26-17-10-49', note: 'Preço regular. Pix anunciado: R$ 66,17.'}, amazon('9788563560155')] },
  { id: '1984', title: '1984', author: 'George Orwell', category: 'Clássicos', isbn: '9788582851197', format: 'Brochura', publisher: 'Penguin-Companhia', color: '#e9dcd6', description: 'Em uma sociedade de vigilância permanente, Winston tenta preservar a própria memória e liberdade. Uma distopia sobre linguagem, verdade e poder.', offers: [
    amazon('9788582851197'), {store: 'Mercado Livre', url: 'https://www.mercadolivre.com.br/1984-orwell-george-companhia-das-letras-capa-mole/p/MLB19380664', note: 'Compare vendedores, condição e frete na loja.'}] },
];
