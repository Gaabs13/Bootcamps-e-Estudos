import { Link } from 'react-router-dom';
import { useIdioma } from '../contexts/IdiomaContext';

function NaoEncontrada() {
  const { t } = useIdioma();

  return (
    <main className="state-panel not-found" aria-labelledby="not-found-title">
      <p className="section-label">{t('notFoundEyebrow')}</p>
      <h1 id="not-found-title">{t('notFoundTitle')}</h1>
      <p>{t('notFoundDescription')}</p>
      <Link className="primary-button" to="/produtos">{t('backToCatalog')}</Link>
    </main>
  );
}

export default NaoEncontrada;
