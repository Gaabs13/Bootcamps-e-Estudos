import { formatarMoeda } from '../utils/produtos';
import { useIdioma } from '../contexts/IdiomaContext';

function ResumoCompra({ products, total }) {
  const { t, traduzirProduto, locale } = useIdioma();

  return (
    <aside className="order-summary" aria-label={t('summary')}>
      <p className="section-label">{t('summary')}</p>
      <h2>{t('yourOrder')}</h2>
      <div className="summary-lines">
        {products.map((product) => {
          const localizedProduct = traduzirProduto(product);
          return (
            <div className="summary-line" key={product.id}>
              <span className="summary-product">
                <img src={product.imagem} alt="" />
                <span>{localizedProduct.nome} <small>x{product.quantidade}</small></span>
              </span>
              <strong>{formatarMoeda(product.preco * product.quantidade, locale)}</strong>
            </div>
          );
        })}
      </div>
      <div className="summary-total">
        <span>{t('total')}</span>
        <strong>{formatarMoeda(total, locale)}</strong>
      </div>
      <p className="summary-note">{t('fakePayment')}</p>
    </aside>
  );
}

export default ResumoCompra;