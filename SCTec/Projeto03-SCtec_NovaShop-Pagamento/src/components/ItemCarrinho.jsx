import { calculateSubtotal } from '../utils/pagamento';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function ItemCarrinho({ product }) {
  return (
    <li className="cart-item">
      <img className="product-thumbnail" src={product.image} alt={`Demonstração do ${product.name}`} />
      <div className="cart-item__info">
        <h2>{product.name}</h2>
        <p>{currency.format(product.price)} por unidade</p>
      </div>
      <span className="cart-item__quantity">Qtd. {product.quantity}</span>
      <strong>{currency.format(calculateSubtotal(product))}</strong>
    </li>
  );
}

export default ItemCarrinho;