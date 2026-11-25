import { describe, expect, it, vi } from 'vitest';
import getProductsHandler from './produtos.js';
import getProductHandler from './produtos/[id].js';

function createResponse() {
  const response = {
    status: vi.fn(),
    json: vi.fn(),
    setHeader: vi.fn(),
  };
  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);
  return response;
}

describe('Vercel product API', () => {
  it('returns the product collection', () => {
    const response = createResponse();

    getProductsHandler({ method: 'GET' }, response);

    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json.mock.calls[0][0]).toHaveLength(16);
  });

  it('returns a product by id', () => {
    const response = createResponse();

    getProductHandler({ method: 'GET', query: { id: '1' } }, response);

    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json.mock.calls[0][0]).toMatchObject({ id: 1 });
  });

  it('returns 404 when the product does not exist', () => {
    const response = createResponse();

    getProductHandler({ method: 'GET', query: { id: 'missing' } }, response);

    expect(response.status).toHaveBeenCalledWith(404);
    expect(response.json.mock.calls[0][0]).toEqual({ error: 'Produto não encontrado.' });
  });

  it('rejects methods other than GET', () => {
    const response = createResponse();

    getProductsHandler({ method: 'POST' }, response);

    expect(response.setHeader).toHaveBeenCalledWith('Allow', 'GET');
    expect(response.status).toHaveBeenCalledWith(405);
    expect(response.json.mock.calls[0][0]).toEqual({ error: 'Método não permitido.' });
  });
});
