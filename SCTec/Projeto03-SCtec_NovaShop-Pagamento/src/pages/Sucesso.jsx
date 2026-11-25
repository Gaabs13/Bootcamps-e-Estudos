import { Link } from 'react-router-dom';
import Rodape from '../components/Rodape';

function Sucesso() {
  return (
    <div className="app-shell result-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Nova Shop, início"><img src="/src/assets/img/react.png" alt="" /><span>nova<span>shop</span></span></Link>
        <span className="secure-label"><span aria-hidden="true">●</span> Checkout seguro</span>
      </header>
      <main className="result-panel success-panel" aria-labelledby="success-title">
        <div className="result-icon" aria-hidden="true">✓</div>
        <p className="section-label">PAGAMENTO APROVADO</p>
        <h1 id="success-title">Compra realizada!</h1>
        <p>Seu pedido foi confirmado e já está sendo preparado.</p>
        <Link className="primary-button" to="/">Voltar ao início</Link>
      </main>
      <Rodape />
    </div>
  );
}

export default Sucesso;