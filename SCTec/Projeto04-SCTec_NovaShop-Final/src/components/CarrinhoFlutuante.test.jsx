// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CarrinhoProvider, useCarrinho } from '../contexts/CarrinhoContext';
import { IdiomaProvider } from '../contexts/IdiomaContext';
import CarrinhoFlutuante from './CarrinhoFlutuante';

const product = {
  id: 1,
  nome: 'Fone Bluetooth Pulse',
  descricao: 'Som para todos os dias.',
  preco: 199.9,
  categoria: 'Áudio',
  imagem: '/fone.jpg',
  estoque: 4,
  quantidade: 1,
  perfis: ['everyday'],
};
const secondProduct = {
  ...product,
  id: 2,
  nome: 'Teclado Mecânico Atlas',
  categoria: 'Acessórios',
  perfis: ['gamer'],
};

function AddProductButton() {
  const { adicionarItem } = useCarrinho();
  return (
    <>
      <button type="button" onClick={() => adicionarItem(product)}>Adicionar produto</button>
      <button type="button" onClick={() => adicionarItem(secondProduct)}>Adicionar outro produto</button>
    </>
  );
}

function LocationProbe() {
  const location = useLocation();
  return <output data-testid="location">{location.pathname}</output>;
}

function renderCartShortcut() {
  return render(
    <MemoryRouter initialEntries={['/produtos']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <IdiomaProvider>
        <CarrinhoProvider>
          <AddProductButton />
          <CarrinhoFlutuante />
          <Routes>
            <Route path="/produtos" element={<p>Catálogo</p>} />
            <Route path="/carrinho" element={<p>Minha compra</p>} />
          </Routes>
          <LocationProbe />
        </CarrinhoProvider>
      </IdiomaProvider>
    </MemoryRouter>,
  );
}

describe('atalho flutuante do carrinho', () => {
  beforeEach(() => window.localStorage.clear());

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('só aparece com itens e continua disponível para navegar ao carrinho', () => {
    renderCartShortcut();

    expect(screen.queryByRole('link', { name: 'Abrir carrinho, 1 item' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Adicionar produto' }));

    fireEvent.click(screen.getByRole('button', { name: 'Adicionar outro produto' }));

    const cartLink = screen.getByRole('link', { name: 'Abrir carrinho, 2 itens' });
    expect(cartLink.querySelector('svg')).toBeTruthy();
    expect(cartLink.textContent).toContain('2');

    fireEvent.click(cartLink);
    expect(screen.getByTestId('location').textContent).toBe('/carrinho');
    expect(screen.getByRole('link', { name: 'Abrir carrinho, 2 itens' })).toBeTruthy();
  });
});
