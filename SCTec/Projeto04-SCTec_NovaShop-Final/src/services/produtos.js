const API_URL = (
  import.meta.env.VITE_API_URL
  || (import.meta.env.PROD ? '/api' : 'http://localhost:3001')
).replace(/\/+$/, '');

function isProduct(value) {
  return value
    && (typeof value.id === 'string' || typeof value.id === 'number')
    && typeof value.nome === 'string'
    && typeof value.descricao === 'string'
    && Number.isFinite(value.preco)
    && typeof value.categoria === 'string'
    && typeof value.imagem === 'string'
    && Number.isInteger(value.estoque)
    && value.estoque >= 0
    && Array.isArray(value.perfis)
    && value.perfis.every((profile) => ['gamer', 'corporate', 'everyday'].includes(profile));
}

async function requestProducts(path, signal) {
  const response = await fetch(`${API_URL}${path}`, { signal });

  if (!response.ok) {
    const error = new Error(`Não foi possível carregar os produtos (HTTP ${response.status}).`);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  if (path === '/produtos') {
    if (!Array.isArray(data) || !data.every(isProduct)) {
      throw new Error('A resposta da API de produtos é inválida.');
    }
  } else if (!isProduct(data)) {
    throw new Error('A resposta da API para este produto é inválida.');
  }

  return data;
}

export function getProducts(signal) {
  return requestProducts('/produtos', signal);
}

export function getProductById(id, signal) {
  return requestProducts(`/produtos/${encodeURIComponent(id)}`, signal);
}
