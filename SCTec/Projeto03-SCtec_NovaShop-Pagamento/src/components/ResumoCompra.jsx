import { calculateCartTotal, calculateSubtotal } from '../utils/pagamento';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function ResumoCompra({ products }) {
  const total = calculateCartTotal(products);

  return (
    <aside className="order-summary" aria-label="Resumo da compra">
      <p className="section-label">RESUMO</p>
      <h2>Sua compra</h2>
      <div className="summary-lines">
        {products.map((product) => (
          <div className="summary-line" key={product.id}>
            <span className="summary-product">
              <img src={product.image} alt="" />
              <span>{product.name} <small>x{product.quantity}</small></span>
            </span>
            <strong>{currency.format(calculateSubtotal(product))}</strong>
          </div>
        ))}
      </div>
      <div className="summary-total">
        <span>Total</span>
        <strong>{currency.format(total)}</strong>
      </div>
      <p className="summary-note">Pagamento processado com segurança no navegador.</p>
    </aside>
  );
}

export default ResumoCompra;