import { Link } from 'react-router-dom';
import { useCarrinho } from '../contexts/CarrinhoContext';
import { useIdioma } from '../contexts/IdiomaContext';

function CarrinhoFlutuante() {
  const { itens, quantidadeTotal } = useCarrinho();
  const { t } = useIdioma();

  if (itens.length === 0) return null;

  return (
    <Link
      className="floating-cart"
      to="/carrinho"
      aria-label={t('floatingCartAria', {
        count: quantidadeTotal,
        item: quantidadeTotal === 1 ? t('item') : t('items'),
      })}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 8H6" />
        <circle cx="10" cy="20" r="1.2" />
        <circle cx="18" cy="20" r="1.2" />
      </svg>
      <span className="floating-cart__count" aria-hidden="true">{quantidadeTotal}</span>
    </Link>
  );
}

export default CarrinhoFlutuante;
