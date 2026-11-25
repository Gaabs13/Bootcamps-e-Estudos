import { getProducts, methodNotAllowed } from './_lib/produtos.js';

export default function handler(request, response) {
  if (methodNotAllowed(request, response)) {
    return;
  }

  return response.status(200).json(getProducts());
}
