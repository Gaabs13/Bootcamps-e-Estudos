export function adicionarProduto(itens, produto, quantidade = 1) {
  if (!Number.isInteger(quantidade) || quantidade < 1 || produto.estoque < 1) return itens;

  const existente = itens.find((item) => item.id === produto.id);
  const quantidadeAtual = existente?.quantidade ?? 0;
  const novaQuantidade = Math.min(quantidadeAtual + quantidade, produto.estoque);

  if (novaQuantidade <= quantidadeAtual) return itens;
  if (existente) {
    return itens.map((item) => item.id === produto.id
      ? { ...item, quantidade: novaQuantidade }
      : item);
  }

  return [...itens, { ...produto, quantidade: novaQuantidade }];
}

export function alterarQuantidadeProduto(itens, id, quantidade) {
  if (!Number.isInteger(quantidade)) return itens;
  if (quantidade <= 0) return removerProduto(itens, id);

  return itens.map((item) => item.id === id
    ? { ...item, quantidade: Math.min(quantidade, item.estoque) }
    : item);
}

export function removerProduto(itens, id) {
  return itens.filter((item) => item.id !== id);
}
