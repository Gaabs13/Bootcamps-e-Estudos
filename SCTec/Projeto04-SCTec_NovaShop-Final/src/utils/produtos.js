export function filtrarProdutos(produtos, busca) {
  const termo = busca.trim().toLocaleLowerCase('pt-BR');

  if (!termo) return produtos;

  return produtos.filter((produto) =>
    [produto.nome, produto.categoria, produto.descricao]
      .some((valor) => valor.toLocaleLowerCase('pt-BR').includes(termo)),
  );
}

export function filtrarPorPerfil(produtos, perfil) {
  if (perfil === 'all') return produtos;
  return produtos.filter((produto) => produto.perfis.includes(perfil));
}

export function filtrarPorCategoria(produtos, categoria) {
  if (!categoria || categoria === 'all') return produtos;
  return produtos.filter((produto) => produto.categoria === categoria);
}

export function ordenarPorPreco(produtos, ordem = 'relevance') {
  if (ordem !== 'price-asc' && ordem !== 'price-desc') return produtos;

  const direcao = ordem === 'price-asc' ? 1 : -1;
  return [...produtos].sort((a, b) => (a.preco - b.preco) * direcao);
}

export function formatarMoeda(valor, locale = 'pt-BR') {
  const currencyLocale = {
    'pt-BR': 'pt-BR',
    en: 'en-US',
    es: 'es-ES',
  }[locale] ?? locale;
  return new Intl.NumberFormat(currencyLocale, {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

export function calcularTotal(itens) {
  return itens.reduce((total, item) => total + item.preco * item.quantidade, 0);
}
