import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCarrinho } from '../contexts/CarrinhoContext';
import { useIdioma } from '../contexts/IdiomaContext';
import { getProductById } from '../services/produtos';
import { formatarMoeda } from '../utils/produtos';

// Detalhe do produto: carregamento do item, estoque e ação de adicionar ao carrinho.
function ProdutoDetalhe() {
  const { id } = useParams();
  const { itens, adicionarItem } = useCarrinho();
  const { t, traduzirProduto, locale } = useIdioma();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [quantidade, setQuantidade] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    setProduto(null);
    setErro(null);
    setLoading(true);

    getProductById(id, controller.signal)
      .then((dados) => setProduto(dados))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setErro(error);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  const noCarrinho = itens.find((item) => String(item.id) === id)?.quantidade ?? 0;
  const disponivel = produto ? Math.max(produto.estoque - noCarrinho, 0) : 0;

  function handleAdd() {
    adicionarItem(produto, quantidade);
    setFeedback(t('productAdded'));
  }

  if (loading) return <main className="state-message" role="status">{t('productLoading')}</main>;
  if (erro) {
    const naoEncontrado = erro.status === 404;
    return (
      <main className="state-panel" role={naoEncontrado ? undefined : 'alert'}>
        <h1>{naoEncontrado ? t('productNotFound') : t('productLoadError')}</h1>
        <p>{naoEncontrado ? t('productUnavailable') : t('catalogError')}</p>
        <Link className="secondary-button" to="/produtos">{t('backCatalog')}</Link>
      </main>
    );
  }

  const produtoLocalizado = traduzirProduto(produto);
  const mensagemEstoque = disponivel === 0
    ? t('outOfStock')
    : disponivel === 1
      ? t('availableUnit')
      : t('availableUnits', { count: disponivel });

  return (
    <main className="product-detail">
      <Link className="back-link" to="/produtos">{t('backCatalog')}</Link>
      <div className="product-detail__layout">
        <div className="product-detail__media">
          <img src={produto.imagem} alt={produtoLocalizado.nome} />
        </div>
        <section className="product-detail__info" aria-labelledby="product-title">
          <p className="section-label">{produtoLocalizado.categoria}</p>
          <h1 id="product-title">{produtoLocalizado.nome}</h1>
          <p className="product-detail__description">{produtoLocalizado.descricao}</p>
          <p className="product-detail__price">{formatarMoeda(produto.preco, locale)}</p>
          <p className="stock-note">{mensagemEstoque}</p>
          <div className="detail-actions">
            <label htmlFor="quantity">{t('quantity')}</label>
            <input
              id="quantity"
              type="number"
              min="1"
              max={disponivel}
              step="1"
              value={Math.min(quantidade, Math.max(disponivel, 1))}
              onChange={(event) => setQuantidade(Math.max(1, Math.min(Math.floor(Number(event.target.value) || 1), disponivel || 1)))}
              disabled={disponivel === 0}
            />
            <button type="button" className="primary-button" onClick={handleAdd} disabled={disponivel === 0}>
              {t('addToCart')}
            </button>
          </div>
          <p className="detail-feedback" role="status" aria-live="polite">{feedback}</p>
          <p className="payment-disclaimer">{t('fakePayment')}</p>
        </section>
      </div>
    </main>
  );
}

export default ProdutoDetalhe;
