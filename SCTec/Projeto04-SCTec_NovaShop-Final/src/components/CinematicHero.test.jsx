// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { IdiomaProvider } from '../contexts/IdiomaContext';
import CinematicHero from './CinematicHero';

const originalMatchMedia = window.matchMedia;

function renderHero() {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <IdiomaProvider>
        <CinematicHero />
      </IdiomaProvider>
    </MemoryRouter>,
  );
}

describe('CinematicHero', () => {
  beforeEach(() => {
    window.localStorage.clear();
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: true }),
    });
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    window.localStorage.clear();
    if (originalMatchMedia) {
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: originalMatchMedia,
      });
    } else {
      delete window.matchMedia;
    }
  });

  it('reproduz os vídeos e alterna as cenas mesmo com movimento reduzido ativo', () => {
    const { container } = renderHero();
    const firstVideo = container.querySelector('video');

    expect(window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true);
    expect(firstVideo.autoplay).toBe(true);
    expect(firstVideo.muted).toBe(true);
    expect(firstVideo.loop).toBe(true);
    expect(firstVideo.playsInline).toBe(true);

    act(() => {
      vi.advanceTimersByTime(7000);
    });

    expect(container.querySelector('.cinematic-hero__scene-label').textContent)
      .toBe('TRABALHO EM NOVA PERSPECTIVA');
    expect(container.querySelector('video').getAttribute('src')).toContain('/35331904/');

    act(() => {
      vi.advanceTimersByTime(4 * 7000);
    });

    expect(container.querySelector('.cinematic-hero__scene-label').textContent).toBe('ENTRE NO JOGO');
    expect(container.querySelector('video').getAttribute('src')).toContain('/7914824/');

    fireEvent.click(screen.getAllByRole('button', { name: /cena 5/i })[0]);

    expect(container.querySelector('.cinematic-hero__scene-label').textContent)
      .toBe('OTIMIZE SEU TRABALHO');
    expect(container.querySelector('video').getAttribute('src')).toContain('/39645503/');
    expect(container.querySelector('video').autoplay).toBe(true);
  });
});
