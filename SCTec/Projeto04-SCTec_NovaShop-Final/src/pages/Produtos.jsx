import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import CinematicHero from '../components/CinematicHero';
import ProdutoCard from '../components/ProdutoCard';
import { useIdioma } from '../contexts/IdiomaContext';
import { useDebounce } from '../hooks/useDebounce';
import { getProducts } from '../services/produtos';
import {
  filtrarPorCategoria,
  filtrarPorPerfil,
  filtrarProdutos,
  ordenarPorPreco,
} from '../utils/produtos';

const profileOrder = ['gamer', 'corporate', 'everyday'];
const sortOptions = ['relevance', 'price-asc', 'price-desc'];
const featuredIds = [1, 2, 4, 6, 7, 9, 10, 12, 13, 15];

function ProductsRail({ products, label }) {
  if (products.length === 0) return null;

  return (
    <div className="featured-rail" aria-label={label}>
      {products.map((product, index) => (
        <Link className="featured-tile" to={`/produtos/${product.id}`} key={product.id}>
          <img src={product.imagem} alt="" loading="lazy" />
          <span className="featured-tile__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <span className="featured-tile__caption">
            <span>{product.categoria}</span>
            <strong>{product.nome}</strong>
          </span>
        </Link>
      ))}
    </div>
  );
}

// Catálogo principal: busca, filtros, ordenação e seleção por perfil de estilo de vida.
function Produtos() {
  const { t, traduzirProduto, traducaoPerfil } = useIdioma();
  const [searchParams, setSearchParams] = useSearchParams();
  const [produtos, setProdutos] = useState([]);
  const buscaUrl = searchParams.get('busca') ?? '';
  const perfilParametro = searchParams.get('perfil');
  const categoriaParametro = searchParams.get('categoria') ?? 'all';
  const ordemParametro = searchParams.get('ordem') ?? 'relevance';
  const perfilSelecionado = profileOrder.includes(perfilParametro) ? perfilParametro : 'all';
  const categoriaSelecionada = categoriaParametro === 'all' ? 'all' : categoriaParametro;
  const ordemSelecionada = sortOptions.includes(ordemParametro) ? ordemParametro : 'relevance';
  const [busca, setBusca] = useState(buscaUrl);
  const buscaDebounced = useDebounce(busca);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  const atualizarParametro = useCallback((chave, valor, padrao = 'all', replace = false) => {
    setSearchParams((atuais) => {
      const proximos = new URLSearchParams(atuais);
      if (!valor || valor === padrao) proximos.delete(chave);
      else proximos.set(chave, valor);
      return proximos;
    }, { replace });
  }, [setSearchParams]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setErro(false);

    getProducts(controller.signal)
      .then(setProdutos)
      .catch((error) => {
        if (error.name !== 'AbortError') setErro(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [tentativa]);

  useEffect(() => {
    setBusca(buscaUrl);
  }, [buscaUrl]);

  const categorias = useMemo(
    () => [...new Set(produtos.map((produto) => produto.categoria))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [produtos],
  );

  useEffect(() => {
    if (perfilParametro && !profileOrder.includes(perfilParametro)) {
      atualizarParametro('perfil', 'all');
    }
    if (!sortOptions.includes(ordemParametro)) {
      atualizarParametro('ordem', 'relevance', 'relevance');
    }
    if (!loading && !erro && categoriaParametro !== 'all' && !categorias.includes(categoriaParametro)) {
      atualizarParametro('categoria', 'all');
    }
  }, [perfilParametro, ordemParametro, categoriaParametro, categorias, loading, erro, atualizarParametro]);

  const produtosLocalizados = useMemo(
    () => filtrarPorCategoria(produtos, categoriaSelecionada).map((produto) => traduzirProduto(produto)),
    [produtos, categoriaSelecionada, traduzirProduto],
  );
  const produtosBuscados = useMemo(
    () => filtrarProdutos(produtosLocalizados, buscaDebounced),
    [produtosLocalizados, buscaDebounced],
  );
  const produtosVisiveis = useMemo(
    () => ordenarPorPreco(filtrarPorPerfil(produtosBuscados, perfilSelecionado), ordemSelecionada),
    [produtosBuscados, perfilSelecionado, ordemSelecionada],
  );
  const destaques = useMemo(
    () => produtosLocalizados.filter((produto) => featuredIds.includes(Number(produto.id))),
    [produtosLocalizados],
  );

  function selecionarPerfil(perfil) {
    atualizarParametro('perfil', perfil);
    document.getElementById('lifestyle-catalog')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }

  const temResultados = produtosVisiveis.length > 0;
  const perfilAtivo = perfilSelecionado === 'all' ? null : traducaoPerfil(perfilSelecionado);
  const produtosDaColecao = produtosVisiveis;
  return (
    <main className="catalog-page">
      <CinematicHero />

      <section className="featured-section" aria-labelledby="featured-title">
        <div className="featured-heading">
          <div>
            <p className="section-label">{t('featuredLabel')}</p>
            <h2 id="featured-title">{t('featuredTitle')}</h2>
            <p>{t('featuredDescription')}</p>
          </div>
          <span className="rail-hint" aria-hidden="true">←　→</span>
        </div>
        {loading
          ? <p className="state-message" role="status">{t('loadingProducts')}</p>
          : <ProductsRail products={destaques} label={t('featuredTitle')} />}
      </section>

      <section className="catalog-content lifestyle-catalog" id="lifestyle-catalog" aria-labelledby="lifestyle-title">
        <div className="lifestyle-heading">
          <p className="section-label">{t('catalogEyebrow')}</p>
          <h2 id="lifestyle-title">{t('catalogTitle')}</h2>
          <p>{t('catalogDescription')}</p>
        </div>

        <div className="catalog-toolbar lifestyle-toolbar">
          <div className="profile-selector" role="group" aria-label={t('profileLabel')}>
            <span className="profile-selector__label">{t('profileLabel')}</span>
            <div className="profile-chips">
              <button
                type="button"
                className={`profile-chip${perfilSelecionado === 'all' ? ' is-active' : ''}`}
                aria-pressed={perfilSelecionado === 'all'}
                onClick={() => selecionarPerfil('all')}
              >{t('allProfiles')}</button>
              {profileOrder.map((perfil) => (
                <button
                  type="button"
                  className={`profile-chip${perfilSelecionado === perfil ? ' is-active' : ''}`}
                  aria-pressed={perfilSelecionado === perfil}
                  key={perfil}
                  onClick={() => selecionarPerfil(perfil)}
                >{traducaoPerfil(perfil).title}</button>
              ))}
            </div>
          </div>
          <div className="search-field">
            <label className="sr-only" htmlFor="product-search">{t('searchLabel')}</label>
            <input
              id="product-search"
              type="search"
              value={busca}
              onChange={(event) => {
                const valor = event.target.value;
                setBusca(valor);
                atualizarParametro('busca', valor, '', true);
              }}
              placeholder={t('searchPlaceholder')}
            />
            {busca && (
              <button
                type="button"
                onClick={() => {
                  setBusca('');
                  atualizarParametro('busca', '', '', true);
                }}
                aria-label={t('clear')}
              >
                {t('clear')}
              </button>
            )}
          </div>
          <label className="filter-control">
            <span>{t('categoryFilter')}</span>
            <select
              value={categoriaSelecionada}
              onChange={(event) => atualizarParametro('categoria', event.target.value)}
              aria-label={t('categoryFilter')}
            >
              <option value="all">{t('allCategories')}</option>
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {t(`productCategories.${categoria}`)}
                </option>
              ))}
            </select>
          </label>
          <label className="filter-control">
            <span>{t('sortLabel')}</span>
            <select
              value={ordemSelecionada}
              onChange={(event) => atualizarParametro('ordem', event.target.value, 'relevance')}
              aria-label={t('sortLabel')}
            >
              <option value="relevance">{t('sortRelevance')}</option>
              <option value="price-asc">{t('sortPriceAsc')}</option>
              <option value="price-desc">{t('sortPriceDesc')}</option>
            </select>
          </label>
        </div>

        {loading && <p className="state-message" role="status">{t('loadingProducts')}</p>}
        {erro && (
          <div className="state-panel" role="alert">
            <h2>{t('catalogErrorTitle')}</h2>
            <p>{t('catalogError')} {t('apiStartHint')}</p>
            <button type="button" className="text-button" onClick={() => setTentativa((atual) => atual + 1)}>
              {t('retry')}
            </button>
          </div>
        )}
        {!loading && !erro && produtos.length === 0 && <p className="state-message">{t('noProducts')}</p>}
        {!loading && !erro && !temResultados && produtos.length > 0 && (
          <div className="state-panel">
            <h2>{t(buscaDebounced ? 'noResults' : 'noFilterResults', { query: buscaDebounced })}</h2>
            <p>{t('noResultsDescription')}</p>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setBusca('');
                setSearchParams({}, { replace: true });
              }}
            >{t('clear')}</button>
          </div>
        )}

        {!loading && !erro && temResultados && (
          <section className="lifestyle-section" aria-labelledby="selected-profile-title">
            <div className="lifestyle-section__heading">
              <div>
                <p className="section-label">{perfilAtivo ? t('profileLabel') : t('categoryCatalog')}</p>
                <h3 id="selected-profile-title">{perfilAtivo?.title ?? t('allProfiles')}</h3>
                <p>{perfilAtivo?.description ?? t('catalogDescription')}</p>
              </div>
            </div>
            <div className="product-grid">
              {produtosDaColecao.map((produto) => (
                <ProdutoCard key={produto.id} produto={produto} />
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default Produtos;
