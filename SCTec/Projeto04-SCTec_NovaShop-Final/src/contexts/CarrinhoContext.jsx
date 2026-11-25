import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { adicionarProduto, alterarQuantidadeProduto, removerProduto } from '../utils/carrinho';
import { calcularTotal } from '../utils/produtos';

const CarrinhoContext = createContext(null);
const cartStorageKey = 'novashop.cart';

function carregarCarrinho() {
  if (typeof window === 'undefined') return [];

  try {
    const salvo = window.localStorage.getItem(cartStorageKey);
    if (!salvo) return [];

    const itens = JSON.parse(salvo);
    const itemValido = (item) => item
      && (typeof item.id === 'string' || typeof item.id === 'number')
      && typeof item.nome === 'string'
      && typeof item.descricao === 'string'
      && Number.isFinite(item.preco)
      && typeof item.categoria === 'string'
      && typeof item.imagem === 'string'
      && Number.isInteger(item.estoque)
      && item.estoque >= 0
      && Number.isInteger(item.quantidade)
      && item.quantidade > 0
      && item.quantidade <= item.estoque
      && Array.isArray(item.perfis)
      && item.perfis.every((perfil) => ['gamer', 'corporate', 'everyday'].includes(perfil));

    if (!Array.isArray(itens) || !itens.every(itemValido)) {
      throw new Error('Os dados persistidos do carrinho não possuem um formato válido.');
    }

    return itens;
  } catch (error) {
    console.error('Não foi possível restaurar o carrinho salvo.', error);
    return [];
  }
}

// Guarda o estado do carrinho, persiste itens e calcula totais em tempo real.
export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState(carregarCarrinho);

  useEffect(() => {
    try {
      window.localStorage.setItem(cartStorageKey, JSON.stringify(itens));
    } catch (error) {
      console.error('Não foi possível salvar o carrinho neste navegador.', error);
    }
  }, [itens]);

  const adicionarItem = useCallback((produto, quantidade = 1) => {
    setItens((atuais) => adicionarProduto(atuais, produto, quantidade));
  }, []);

  const alterarQuantidade = useCallback((id, quantidade) => {
    setItens((atuais) => alterarQuantidadeProduto(atuais, id, quantidade));
  }, []);

  const removerItem = useCallback((id) => {
    setItens((atuais) => removerProduto(atuais, id));
  }, []);

  const limparCarrinho = useCallback(() => setItens([]), []);

  const value = useMemo(() => ({
    itens,
    adicionarItem,
    alterarQuantidade,
    removerItem,
    limparCarrinho,
    quantidadeTotal: itens.reduce((total, item) => total + item.quantidade, 0),
    valorTotal: calcularTotal(itens),
  }), [itens, adicionarItem, alterarQuantidade, removerItem, limparCarrinho]);

  return <CarrinhoContext.Provider value={value}>{children}</CarrinhoContext.Provider>;
}

export function useCarrinho() {
  const context = useContext(CarrinhoContext);
  if (!context) throw new Error('useCarrinho deve ser utilizado dentro de CarrinhoProvider.');
  return context;
}
