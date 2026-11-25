// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CarrinhoProvider } from '../contexts/CarrinhoContext';
import { IdiomaProvider } from '../contexts/IdiomaContext';
import Carrinho from './Carrinho';

const produtos = [
  {
    id: 1,
    nome: 'Fone Bluetooth Pulse',
    descricao: 'Som para todos os dias.',
    preco: 199.9,
    categoria: 'Áudio',
    imagem: '/fone.jpg',
    estoque: 4,
    quantidade: 1,
    perfis: ['everyday'],
  },
  {
    id: 2,
    nome: 'Teclado Mecânico Atlas',
    descricao: 'Teclas precisas para jogar.',
    preco: 349.9,
    categoria: 'Acessórios',
    imagem: '/teclado.jpg',
    estoque: 3,
    quantidade: 2,
    perfis: ['gamer'],
  },
];

function renderCart(items) {
  window.localStorage.setItem('novashop.cart', JSON.stringify(items));
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <IdiomaProvider>
        <CarrinhoProvider>
          <Carrinho />
        </CarrinhoProvider>
      </IdiomaProvider>
    </MemoryRouter>,
  );
}

describe('carrinho', () => {
  beforeEach(() => window.localStorage.clear());

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('remove um item quando a quantidade é reduzida a zero', () => {
    renderCart([produtos[0]]);

    fireEvent.click(screen.getByRole('button', { name: 'Diminuir quantidade de Fone Bluetooth Pulse' }));

    expect(screen.getByText('Seu carrinho está vazio por enquanto.')).toBeTruthy();
    expect(window.localStorage.getItem('novashop.cart')).toBe('[]');
  });

  it('limpa todos os itens do carrinho', () => {
    renderCart(produtos);

    fireEvent.click(screen.getByRole('button', { name: 'Limpar carrinho' }));

    expect(screen.getByText('Seu carrinho está vazio por enquanto.')).toBeTruthy();
    expect(window.localStorage.getItem('novashop.cart')).toBe('[]');
  });
});
