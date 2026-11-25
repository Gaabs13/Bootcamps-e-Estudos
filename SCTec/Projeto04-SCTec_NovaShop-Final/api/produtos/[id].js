import { getProductById, methodNotAllowed } from '../_lib/produtos.js';

export default function handler(request, response) {
  if (methodNotAllowed(request, response)) {
    return;
  }

  const product = getProductById(request.query.id);
  if (!product) {
    return response.status(404).json({ error: 'Produto não encontrado.' });
  }

  return response.status(200).json(product);
}
