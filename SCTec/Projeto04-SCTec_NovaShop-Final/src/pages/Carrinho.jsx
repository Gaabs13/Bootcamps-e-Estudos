import { Link } from 'react-router-dom';
import ItemCarrinho from '../components/ItemCarrinho';
import ResumoCompra from '../components/ResumoCompra';
import { useCarrinho } from '../contexts/CarrinhoContext';
import { useIdioma } from '../contexts/IdiomaContext';

// Carrinho de compras: lista itens, permite limpar e encaminha para pagamento.
function Carrinho() {
  const { itens, valorTotal, limparCarrinho } = useCarrinho();
  const { t } = useIdioma();

  return (
    <main className="checkout-layout cart-page">
      <section className="checkout-panel" aria-labelledby="cart-title">
        <p className="section-label">{t('cartEyebrow')}</p>
        <h1 id="cart-title">{t('cartTitle')}</h1>
        <p className="intro">{t('cartDescription')}</p>
        {itens.length === 0 ? (
          <div className="empty-cart">
            <p>{t('cartEmpty')}</p>
            <Link className="primary-button" to="/produtos">{t('exploreProducts')}</Link>
          </div>
        ) : (
          <>
            <div className="cart-actions">
              <button type="button" className="text-button clear-cart-button" onClick={limparCarrinho}>
                {t('clearCart')}
              </button>
            </div>
            <ul className="cart-list">
              {itens.map((product) => <ItemCarrinho key={product.id} product={product} />)}
            </ul>
            <Link className="primary-button" to="/pagamento">{t('continuePayment')} <span aria-hidden="true">→</span></Link>
            <Link className="back-link" to="/produtos">{t('continueShopping')}</Link>
          </>
        )}
      </section>
      {itens.length > 0 && <ResumoCompra products={itens} total={valorTotal} />}
    </main>
  );
}

export default Carrinho;