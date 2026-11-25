import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCarrinho } from '../contexts/CarrinhoContext';
import { useIdioma } from '../contexts/IdiomaContext';

function Sucesso() {
  const { t } = useIdioma();
  const { limparCarrinho } = useCarrinho();

  useEffect(() => {
    limparCarrinho();
  }, [limparCarrinho]);

  return (
      <main className="result-panel success-panel" aria-labelledby="success-title">
        <div className="result-icon" aria-hidden="true">✓</div>
        <p className="section-label">{t('successEyebrow')}</p>
        <h1 id="success-title">{t('successTitle')}</h1>
        <p>{t('successDescription')}</p>
        <Link className="primary-button" to="/produtos">{t('backToCatalog')}</Link>
      </main>
  );
}

export default Sucesso;