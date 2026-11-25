import { Link } from 'react-router-dom';
import { useIdioma } from '../contexts/IdiomaContext';

function Falha() {
  const { t } = useIdioma();

  return (
      <main className="result-panel failure-panel" aria-labelledby="failure-title">
        <div className="result-icon" aria-hidden="true">!</div>
        <p className="section-label">{t('failureEyebrow')}</p>
        <h1 id="failure-title">{t('failureTitle')}</h1>
        <p>{t('failureDescription')}</p>
        <div className="result-actions">
          <Link className="primary-button" to="/pagamento">{t('tryAgain')}</Link>
          <Link className="back-link" to="/produtos">{t('backToCatalog')}</Link>
        </div>
      </main>
  );
}

export default Falha;