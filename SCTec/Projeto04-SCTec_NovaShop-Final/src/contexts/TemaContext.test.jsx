// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { TemaProvider, useTema } from './TemaContext';

const wrapper = ({ children }) => <TemaProvider>{children}</TemaProvider>;

describe('TemaContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    document.documentElement.style.colorScheme = '';
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    document.documentElement.style.colorScheme = '';
  });

  it('inicia no tema escuro e persiste a alternância para o tema claro', async () => {
    const { result } = renderHook(() => useTema(), { wrapper });
    expect(result.current.tema).toBe('dark');

    act(() => result.current.alternarTema());

    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe('light');
      expect(window.localStorage.getItem('novashop.theme')).toBe('light');
    });
  });
});
