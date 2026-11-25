import { Link } from 'react-router-dom';
import ItemCarrinho from '../components/ItemCarrinho';
import Rodape from '../components/Rodape';
import ResumoCompra from '../components/ResumoCompra';
import produtos from '../data/produtos';

function Carrinho() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Nova Shop, início">
          <img src="/src/assets/img/react.png" alt="" />
          <span>nova<span>shop</span></span>
        </Link>
        <span className="secure-label"><span aria-hidden="true">●</span> Checkout seguro</span>
      </header>

      <main className="checkout-layout">
        <section className="checkout-panel" aria-labelledby="cart-title">
          <p className="section-label">SEU CARRINHO</p>
          <h1 id="cart-title">Revise seu pedido</h1>
          <p className="intro">Confira os itens antes de seguir para o pagamento.</p>
          <ul className="cart-list">
            {produtos.map((product) => <ItemCarrinho key={product.id} product={product} />)}
          </ul>
          <Link className="primary-button" to="/pagamento">Finalizar compra <span aria-hidden="true">→</span></Link>
        </section>
        <ResumoCompra products={produtos} />
      </main>

      <Rodape />
    </div>
  );
}

export default Carrinho;