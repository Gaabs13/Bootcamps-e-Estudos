// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { CarrinhoProvider } from '../contexts/CarrinhoContext';
import { IdiomaProvider } from '../contexts/IdiomaContext';
import { getProducts } from '../services/produtos';
import Produtos from './Produtos';

vi.mock('../services/produtos', () => ({ getProducts: vi.fn() }));

const products = [
  {
    id: 1,
    nome: 'Fone Bluetooth Pulse',
    descricao: 'Som imersivo para o cotidiano.',
    preco: 199.9,
    categoria: 'Áudio',
    imagem: '/fone.jpg',
    estoque: 4,
    perfis: ['everyday'],
  },
  {
    id: 9,
    nome: 'Caixa de Som Wave',
    descricao: 'Áudio portátil.',
    preco: 149.9,
    categoria: 'Áudio',
    imagem: '/caixa.jpg',
    estoque: 3,
    perfis: ['everyday'],
  },
  {
    id: 2,
    nome: 'Teclado Mecânico Atlas',
    descricao: 'Teclas precisas para jogos.',
    preco: 349.9,
    categoria: 'Acessórios',
    imagem: '/teclado.jpg',
    estoque: 2,
    perfis: ['gamer', 'corporate'],
  },
];

function LocationProbe() {
  const location = useLocation();
  return <output data-testid="location">{location.search}</output>;
}

function renderCatalog(initialEntry = '/produtos') {
  return render(
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <IdiomaProvider>
        <CarrinhoProvider>
          <Produtos />
          <LocationProbe />
        </CarrinhoProvider>
      </IdiomaProvider>
    </MemoryRouter>,
  );
}

function catalogProductNames(container) {
  return [...container.querySelectorAll('.product-card h2 a')].map((link) => link.textContent);
}

describe('catálogo de produtos', () => {
  beforeEach(() => {
    window.localStorage.clear();
    getProducts.mockResolvedValue(products);
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('sincroniza a busca com a URL e aplica perfil e termo ao catálogo', async () => {
    const { container } = renderCatalog('/produtos?perfil=everyday');

    await screen.findByRole('heading', { name: 'Widgets e dispositivos' });
    expect(container.querySelectorAll('.product-card')).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: 'Todos os estilos' }));
    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar produtos' }), {
      target: { value: 'Pulse' },
    });

    await waitFor(() => expect(screen.getByTestId('location').textContent).toBe('?busca=Pulse'));
    await waitFor(() => expect(catalogProductNames(container)).toEqual(['Fone Bluetooth Pulse']));
  });

  it('lê categoria e ordenação da URL e atualiza a ordem selecionada', async () => {
    const { container } = renderCatalog('/produtos?categoria=%C3%81udio&ordem=price-asc');

    await screen.findByRole('heading', { name: 'Todos os estilos' });
    await waitFor(() => {
      expect(catalogProductNames(container)).toEqual(['Caixa de Som Wave', 'Fone Bluetooth Pulse']);
    });

    fireEvent.change(screen.getByRole('combobox', { name: 'Ordenar por' }), {
      target: { value: 'price-desc' },
    });

    await waitFor(() => {
      expect(screen.getByTestId('location').textContent).toBe('?categoria=%C3%81udio&ordem=price-desc');
      expect(catalogProductNames(container)).toEqual(['Fone Bluetooth Pulse', 'Caixa de Som Wave']);
    });
  });

  it('substitui adicionar pelo indicador no carrinho e permite remover do card', async () => {
    renderCatalog('/produtos?busca=Pulse');

    const addButton = await screen.findByRole('button', { name: 'Adicionar' });
    fireEvent.click(addButton);

    expect(await screen.findByText('Item no carrinho · 1')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Adicionar' })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Remover Fone Bluetooth Pulse do carrinho' }));

    expect(await screen.findByRole('button', { name: 'Adicionar' })).toBeTruthy();
    expect(screen.queryByText('Item no carrinho · 1')).toBeNull();
  });
});
