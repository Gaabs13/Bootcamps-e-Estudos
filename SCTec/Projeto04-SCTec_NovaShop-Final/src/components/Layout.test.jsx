// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CarrinhoProvider } from '../contexts/CarrinhoContext';
import { IdiomaProvider } from '../contexts/IdiomaContext';
import { TemaProvider } from '../contexts/TemaContext';
import Layout from './Layout';

function renderLayout(initialEntry) {
  return render(
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <IdiomaProvider>
        <TemaProvider>
          <CarrinhoProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/produtos" element={<p>Catálogo</p>} />
                <Route path="/produtos/:id" element={<p>Detalhe</p>} />
                <Route path="/carrinho" element={<p>Minha compra</p>} />
                <Route path="/pagamento" element={<p>Pagamento</p>} />
              </Route>
            </Routes>
          </CarrinhoProvider>
        </TemaProvider>
      </IdiomaProvider>
    </MemoryRouter>,
  );
}

describe('cabeçalho da aplicação', () => {
  beforeEach(() => window.localStorage.clear());

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('esconde Home no catálogo e mostra o link para a página inicial nas demais rotas', () => {
    const { unmount } = renderLayout('/produtos');
    expect(screen.queryByRole('link', { name: 'Home' })).toBeNull();
    expect(screen.getByRole('link', { name: /Carrinho/ })).toBeTruthy();

    unmount();
    const detail = renderLayout('/produtos/1');
    expect(screen.queryByRole('link', { name: 'Home' })).toBeNull();

    detail.unmount();
    renderLayout('/carrinho');

    const homeLink = screen.getByRole('link', { name: 'Home' });
    expect(homeLink.getAttribute('href')).toBe('/produtos');
    const cartLink = screen.getByRole('link', { name: /Carrinho/ });
    expect(cartLink.querySelector('.cart-nav__icon')).toBeTruthy();
    expect(cartLink.querySelector('.cart-count')).toBeTruthy();

    cleanup();
    renderLayout('/pagamento');
    expect(screen.getByRole('link', { name: 'Home' }).getAttribute('href')).toBe('/produtos');
  });

  it('apresenta botões circulares para idiomas e atualiza a seleção', () => {
    renderLayout('/carrinho');

    expect(screen.queryByRole('combobox')).toBeNull();
    const portugueseButton = screen.getByRole('button', { name: 'Português do Brasil' });
    const spanishButton = screen.getByRole('button', { name: 'Espanhol da Espanha e da Argentina' });
    const englishButton = screen.getByRole('button', { name: 'Inglês dos Estados Unidos e Reino Unido' });

    expect(portugueseButton.querySelector('svg')).toBeTruthy();
    expect(spanishButton.querySelector('svg')).toBeTruthy();
    expect(englishButton.querySelector('svg')).toBeTruthy();
    expect(portugueseButton.getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(spanishButton);

    expect(spanishButton.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('link', { name: 'Inicio' }).getAttribute('href')).toBe('/produtos');
  });
});
