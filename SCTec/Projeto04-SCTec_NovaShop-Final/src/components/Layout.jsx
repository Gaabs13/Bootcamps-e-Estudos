import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import Rodape from './Rodape';
import { useCarrinho } from '../contexts/CarrinhoContext';
import { useIdioma } from '../contexts/IdiomaContext';
import { useTema } from '../contexts/TemaContext';
import reactLogo from '../assets/img/reactgif.gif';
import CarrinhoFlutuante from './CarrinhoFlutuante';
import styles from './Layout.module.css';

// Estrutura global da UI: header, navegação, alternância de tema e seleção de idioma.
function Layout() {
  const { pathname } = useLocation();
  const { quantidadeTotal } = useCarrinho();
  const { idioma, setIdioma, t } = useIdioma();
  const { tema, alternarTema } = useTema();
  const rotuloTema = tema === 'dark' ? t('switchToLightTheme') : t('switchToDarkTheme');
  const exibirHome = ['/carrinho', '/pagamento', '/falha', '/sucesso'].includes(pathname);

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/produtos" aria-label="NovaShop">
          <img className="brand-logo" src={reactLogo} alt="" />
          <span>nova<span>shop</span></span>
        </Link>
        <nav className="main-nav" aria-label={t('mainNavigation')}>
          {exibirHome && <NavLink to="/produtos">{t('navHome')}</NavLink>}
          <NavLink className="cart-nav" to="/carrinho" aria-label={t('cartAria', {
            count: quantidadeTotal,
            item: quantidadeTotal === 1 ? t('item') : t('items'),
          })}>
            <span className="cart-nav__label">{t('navCart')}</span>
            <svg className="cart-nav__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 8H6" />
              <circle cx="10" cy="20" r="1.2" />
              <circle cx="18" cy="20" r="1.2" />
            </svg>
            <span className="cart-count" aria-live="polite">{quantidadeTotal}</span>
          </NavLink>
        </nav>
        <div className={styles.controls}>
          <IconButton
            className={styles.themeToggle}
            type="button"
            onClick={alternarTema}
            aria-label={rotuloTema}
            aria-pressed={tema === 'light'}
            title={rotuloTema}
            disableRipple
            sx={{ color: 'var(--color-text)', '&:hover': { backgroundColor: 'transparent' } }}
          >
            <span aria-hidden="true">{tema === 'dark' ? '☀' : '☾'}</span>
          </IconButton>
          <div className={styles.languageSwitcher} role="group" aria-label={t('selectLanguage')}>
            <IconButton
              className={styles.languageOption}
              type="button"
              onClick={() => setIdioma('pt-BR')}
              aria-label={t('languagePortuguese')}
              aria-pressed={idioma === 'pt-BR'}
              title={t('languagePortuguese')}
              disableRipple
              sx={{ color: 'var(--color-text)', '&:hover': { backgroundColor: 'transparent' } }}
            >
              <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                <defs><clipPath id="flag-br"><circle cx="16" cy="16" r="16" /></clipPath></defs>
                <g clipPath="url(#flag-br)">
                  <path fill="#009b3a" d="M0 0h32v32H0z" />
                  <path fill="#ffdf00" d="m16 4 13 12-13 12L3 16z" />
                  <circle cx="16" cy="16" r="6.2" fill="#002776" />
                  <path d="M10.2 14.8a9 9 0 0 1 11.1 3.3" fill="none" stroke="#fff" strokeWidth="1.2" />
                </g>
              </svg>
            </IconButton>
            <IconButton
              className={styles.languageOption}
              type="button"
              onClick={() => setIdioma('es')}
              aria-label={t('languageSpanish')}
              aria-pressed={idioma === 'es'}
              title={t('languageSpanish')}
              disableRipple
              sx={{ color: 'var(--color-text)', '&:hover': { backgroundColor: 'transparent' } }}
            >
              <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                <defs>
                  <clipPath id="flag-es"><path d="M16 0a16 16 0 0 1 0 32z" /></clipPath>
                  <clipPath id="flag-ar"><path d="M16 0a16 16 0 0 0 0 32z" /></clipPath>
                </defs>
                <g clipPath="url(#flag-es)">
                  <path fill="#aa151b" d="M16 0h16v32H16z" />
                  <path fill="#f1bf00" d="M16 9h16v14H16z" />
                </g>
                <g clipPath="url(#flag-ar)">
                  <path fill="#74acdf" d="M0 0h16v32H0z" />
                  <path fill="#fff" d="M0 10.7h16v10.6H0z" />
                  <circle cx="8" cy="16" r="1.7" fill="#f6b40e" />
                </g>
              </svg>
            </IconButton>
            <IconButton
              className={styles.languageOption}
              type="button"
              onClick={() => setIdioma('en')}
              aria-label={t('languageEnglish')}
              aria-pressed={idioma === 'en'}
              title={t('languageEnglish')}
              disableRipple
              sx={{ color: 'var(--color-text)', '&:hover': { backgroundColor: 'transparent' } }}
            >
              <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                <defs>
                  <clipPath id="flag-us"><path d="M16 0a16 16 0 0 0 0 32z" /></clipPath>
                  <clipPath id="flag-uk"><path d="M16 0a16 16 0 0 1 0 32z" /></clipPath>
                </defs>
                <g clipPath="url(#flag-us)">
                  <path fill="#fff" d="M0 0h16v32H0z" />
                  <path fill="#b22234" d="M0 0h16v2.5H0zm0 5h16v2.5H0zm0 5h16v2.5H0zm0 5h16v2.5H0zm0 5h16v2.5H0zm0 5h16v2.5H0zm0 5h16v2H0z" />
                  <path fill="#3c3b6e" d="M0 0h7.5v13H0z" />
                  <g fill="#fff">
                    <circle cx="2" cy="2" r=".5" /><circle cx="5.5" cy="2" r=".5" />
                    <circle cx="3.8" cy="4.5" r=".5" /><circle cx="2" cy="7" r=".5" />
                    <circle cx="5.5" cy="7" r=".5" /><circle cx="3.8" cy="9.5" r=".5" />
                  </g>
                </g>
                <g clipPath="url(#flag-uk)">
                  <path fill="#012169" d="M16 0h16v32H16z" />
                  <path d="m16 0 16 32m0-32L16 32" stroke="#fff" strokeWidth="6" />
                  <path d="m16 0 16 32m0-32L16 32" stroke="#c8102e" strokeWidth="2.5" />
                  <path d="M24 0v32M16 16h16" stroke="#fff" strokeWidth="10" />
                  <path d="M24 0v32M16 16h16" stroke="#c8102e" strokeWidth="5" />
                </g>
              </svg>
            </IconButton>
          </div>
        </div>
      </header>
      <Outlet />
      <Rodape />
      <CarrinhoFlutuante />
    </div>
  );
}

export default Layout;
