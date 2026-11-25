// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CarrinhoProvider } from '../contexts/CarrinhoContext';
import { IdiomaProvider } from '../contexts/IdiomaContext';
import Falha from './Falha';
import Pagamento from './Pagamento';
import Sucesso from './Sucesso';

const cartItems = [{
  id: 1,
  nome: 'Fone Bluetooth Pulse',
  descricao: 'Som para todos os dias.',
  preco: 199.9,
  categoria: 'Áudio',
  imagem: '/fone.jpg',
  estoque: 4,
  quantidade: 1,
  perfis: ['everyday'],
}];

function renderCheckout() {
  window.localStorage.setItem('novashop.cart', JSON.stringify(cartItems));

  return render(
    <MemoryRouter
      initialEntries={['/pagamento']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <IdiomaProvider>
        <CarrinhoProvider>
          <Routes>
            <Route path="/pagamento" element={<Pagamento />} />
            <Route path="/falha" element={<Falha />} />
            <Route path="/sucesso" element={<Sucesso />} />
          </Routes>
        </CarrinhoProvider>
      </IdiomaProvider>
    </MemoryRouter>,
  );
}

function fillPaymentForm({ holder = 'Pessoa Teste', card, expiry = '12/30', cvv = '123' }) {
  fireEvent.change(screen.getByRole('textbox', { name: 'Titular do cartão' }), {
    target: { value: holder },
  });
  fireEvent.change(screen.getByRole('textbox', { name: 'Número do cartão' }), {
    target: { value: card },
  });
  fireEvent.change(screen.getByRole('textbox', { name: 'Validade' }), {
    target: { value: expiry },
  });
  fireEvent.change(screen.getByRole('textbox', { name: 'CVV' }), {
    target: { value: cvv },
  });
}

describe('checkout de pagamento', () => {
  beforeEach(() => window.localStorage.clear());

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('exibe erros quando os dados do cartão são inválidos', async () => {
    renderCheckout();
    fillPaymentForm({ holder: ' ', card: '1234 5678 9012 345', expiry: '13/30', cvv: '12' });

    fireEvent.click(screen.getByRole('button', { name: 'Pagar agora' }));

    expect(await screen.findByText('Informe o nome do titular.')).toBeTruthy();
    expect(screen.getByText('O cartão deve possuir 16 dígitos.')).toBeTruthy();
    expect(screen.getByText('Informe uma validade válida no formato MM/AA.')).toBeTruthy();
    expect(screen.getByText('O CVV deve possuir 3 dígitos.')).toBeTruthy();
  });

  it('aceita espaços e hífens no cartão e conclui a compra', async () => {
    renderCheckout();
    fillPaymentForm({ card: '4111-1111-1111-1111' });

    fireEvent.click(screen.getByRole('button', { name: 'Pagar agora' }));

    expect(await screen.findByRole('heading', { name: 'Compra aprovada!' }, { timeout: 2000 })).toBeTruthy();
    expect(JSON.parse(window.localStorage.getItem('novashop.cart'))).toEqual([]);
  });

  it('recusa cartões com 16 dígitos iguais e preserva o carrinho', async () => {
    renderCheckout();
    fillPaymentForm({ card: '1111 1111 1111 1111' });

    fireEvent.click(screen.getByRole('button', { name: 'Pagar agora' }));

    expect(await screen.findByRole('heading', { name: 'Tentativa de Golpe' }, { timeout: 2000 })).toBeTruthy();
    expect(JSON.parse(window.localStorage.getItem('novashop.cart'))).toEqual(cartItems);
  });
});
