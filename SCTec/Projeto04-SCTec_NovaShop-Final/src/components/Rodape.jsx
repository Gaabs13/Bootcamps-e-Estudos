import { useIdioma } from '../contexts/IdiomaContext';

// Rodapé institucional do projeto com aviso de uso acadêmico e perfil do autor.
function Rodape() {
  const { t } = useIdioma();

  return (
    <footer className="site-footer">
      {t('footerDisclaimer')} {t('footerBy')}{' '}
      <a href="https://www.linkedin.com/in/gabrielc-souza/" target="_blank" rel="noreferrer">
        Gabriel Carlos de Souza
      </a>.
    </footer>
  );
}

export default Rodape;
