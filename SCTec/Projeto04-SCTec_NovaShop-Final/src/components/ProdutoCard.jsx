import Button from '@mui/material/Button';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useCarrinho } from '../contexts/CarrinhoContext';
import { useIdioma } from '../contexts/IdiomaContext';
import { formatarMoeda } from '../utils/produtos';
import styles from './ProdutoCard.module.css';

function ProdutoCard({ produto }) {
  const { itens, adicionarItem, removerItem } = useCarrinho();
  const { t, traduzirProduto, locale } = useIdioma();
  const produtoLocalizado = traduzirProduto(produto);
  const quantidadeNoCarrinho = itens.find((item) => String(item.id) === String(produto.id))?.quantidade ?? 0;
  const esgotado = quantidadeNoCarrinho >= produto.estoque;

  return (
    <article className="product-card">
      <Link className="product-card__image-link" to={`/produtos/${produto.id}`} aria-label={t('productDetails', { name: produtoLocalizado.nome })}>
        <img className="product-card__image" src={produto.imagem} alt={produtoLocalizado.nome} loading="lazy" />
      </Link>
      <div className="product-card__content">
        <p className="product-category">{produtoLocalizado.categoria}</p>
        <h2><Link to={`/produtos/${produto.id}`}>{produtoLocalizado.nome}</Link></h2>
        <p className="product-description">{produtoLocalizado.descricao}</p>
        <div className="product-card__bottom">
          <strong className="product-price">{formatarMoeda(produto.preco, locale)}</strong>
          {quantidadeNoCarrinho > 0 ? (
            <div className={styles.cartActions}>
              <span className="cart-item-indicator" role="status">
                {t('itemInCart', { count: quantidadeNoCarrinho })}
              </span>
              <Button
                type="button"
                className={styles.removeButton}
                size="small"
                variant="text"
                onClick={() => removerItem(produto.id)}
                aria-label={t('removeProductFromCart', { name: produtoLocalizado.nome })}
                sx={{
                  minHeight: 32,
                  padding: '4px 6px',
                  color: 'var(--color-muted)',
                  fontSize: 12,
                  textTransform: 'none',
                  '&:hover': { color: 'var(--color-danger)', backgroundColor: 'transparent' },
                }}
              >
                {t('remove')}
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              className={styles.addButton}
              size="small"
              variant="outlined"
              onClick={() => adicionarItem(produto)}
              disabled={esgotado}
              sx={{
                minHeight: 40,
                padding: '9px 12px',
                borderColor: 'var(--color-accent)',
                borderRadius: '8px',
                color: 'var(--color-accent)',
                fontSize: 12,
                fontWeight: 700,
                lineHeight: 1.2,
                textTransform: 'none',
                '&:hover': {
                  borderColor: 'var(--color-accent)',
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-bg)',
                },
                '&.Mui-disabled': {
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-muted)',
                },
              }}
            >
              {esgotado ? t('stockReachedButton') : t('add')}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

ProdutoCard.propTypes = {
  produto: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    nome: PropTypes.string.isRequired,
    descricao: PropTypes.string.isRequired,
    preco: PropTypes.number.isRequired,
    categoria: PropTypes.string.isRequired,
    imagem: PropTypes.string.isRequired,
    estoque: PropTypes.number.isRequired,
    perfis: PropTypes.arrayOf(PropTypes.oneOf(['gamer', 'corporate', 'everyday'])).isRequired,
  }).isRequired,
};

export default ProdutoCard;
