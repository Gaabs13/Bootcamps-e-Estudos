import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const TemaContext = createContext(null);
const themeStorageKey = 'novashop.theme';
const supportedThemes = ['dark', 'light'];

function carregarTema() {
  if (typeof window === 'undefined') return 'dark';

  try {
    const salvo = window.localStorage.getItem(themeStorageKey);
    return supportedThemes.includes(salvo) ? salvo : 'dark';
  } catch (error) {
    console.error('Não foi possível restaurar o tema salvo.', error);
    return 'dark';
  }
}

// Gerencia o tema atual da aplicação e persiste a preferência do usuário no navegador.
export function TemaProvider({ children }) {
  const [tema, setTema] = useState(carregarTema);
  const alternarTema = useCallback(() => {
    setTema((atual) => (atual === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    document.documentElement.style.colorScheme = tema;

    try {
      window.localStorage.setItem(themeStorageKey, tema);
    } catch (error) {
      console.error('Não foi possível salvar o tema neste navegador.', error);
    }
  }, [tema]);

  const value = useMemo(() => ({ tema, alternarTema }), [tema, alternarTema]);
  return <TemaContext.Provider value={value}>{children}</TemaContext.Provider>;
}

export function useTema() {
  const context = useContext(TemaContext);
  if (!context) throw new Error('useTema deve ser utilizado dentro de TemaProvider.');
  return context;
}
