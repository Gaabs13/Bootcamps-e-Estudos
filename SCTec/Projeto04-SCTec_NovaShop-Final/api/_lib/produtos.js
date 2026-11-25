import database from '../../db.json' with { type: 'json' };

export function getProducts() {
  return database.produtos;
}

export function getProductById(id) {
  return database.produtos.find((product) => String(product.id) === String(id));
}

export function methodNotAllowed(request, response) {
  if (request.method === 'GET') {
    return false;
  }

  response.setHeader('Allow', 'GET');
  response.status(405).json({ error: 'Método não permitido.' });
  return true;
}
