import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('publica o valor somente depois do atraso e cancela valores intermediários', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 200), {
      initialProps: { value: 'inicial' },
    });

    rerender({ value: 'intermediário' });
    rerender({ value: 'final' });
    expect(result.current).toBe('inicial');

    act(() => vi.advanceTimersByTime(199));
    expect(result.current).toBe('inicial');

    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe('final');
  });
});
