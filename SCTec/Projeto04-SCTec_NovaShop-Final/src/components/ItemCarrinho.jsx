import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { useCarrinho } from '../contexts/CarrinhoContext';
import { useIdioma } from '../contexts/IdiomaContext';
import { formatarMoeda } from '../utils/produtos';
import styles from './ItemCarrinho.module.css';

function ItemCarrinho({ product }) {
  const { alterarQuantidade, removerItem } = useCarrinho();
  const { t, traduzirProduto, locale } = useIdioma();
  const produtoLocalizado = traduzirProduto(product);

  return (
    <li className={styles.item}>
      <img className={styles.thumbnail} src={product.imagem} alt="" />
      <div className={styles.info}>
        <h2>{produtoLocalizado.nome}</h2>
        <p>{t('unitPrice', { price: formatarMoeda(product.preco, locale) })}</p>
        <Button
          type="button"
          className={styles.removeButton}
          variant="text"
          size="small"
          onClick={() => removerItem(product.id)}
          sx={{ minHeight: 36, padding: 0, color: 'var(--color-accent)', fontSize: 12, textTransform: 'none' }}
        >
          {t('remove')}
        </Button>
      </div>
      <div className={styles.quantityControl} aria-label={`${t('quantity')} — ${produtoLocalizado.nome}`}>
        <IconButton
          className={styles.quantityButton}
          size="small"
          disableRipple
          type="button"
          aria-label={t('decreaseQuantity', { name: produtoLocalizado.nome })}
          onClick={() => alterarQuantidade(product.id, product.quantidade - 1)}
          sx={{
            width: 32,
            height: 32,
            padding: 0,
            border: '1px solid var(--color-border)',
            borderRadius: '7px',
            color: 'var(--color-text)',
            backgroundColor: 'var(--color-surface)',
            '&:hover': { borderColor: 'var(--color-accent)', color: 'var(--color-accent)', backgroundColor: 'var(--color-surface)' },
          }}
        >−</IconButton>
        <span className={styles.quantityValue} aria-live="polite">{product.quantidade}</span>
        <IconButton
          className={styles.quantityButton}
          size="small"
          disableRipple
          type="button"
          aria-label={t('increaseQuantity', { name: produtoLocalizado.nome })}
          onClick={() => alterarQuantidade(product.id, product.quantidade + 1)}
          disabled={product.quantidade >= product.estoque}
          sx={{
            width: 32,
            height: 32,
            padding: 0,
            border: '1px solid var(--color-border)',
            borderRadius: '7px',
            color: 'var(--color-text)',
            backgroundColor: 'var(--color-surface)',
            '&:hover': { borderColor: 'var(--color-accent)', color: 'var(--color-accent)', backgroundColor: 'var(--color-surface)' },
            '&.Mui-disabled': { opacity: 0.45 },
          }}
        >+</IconButton>
      </div>
      <strong className={styles.subtotal}>{formatarMoeda(product.preco * product.quantidade, locale)}</strong>
    </li>
  );
}

export default ItemCarrinho;