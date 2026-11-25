import { Link } from 'react-router-dom';
import Rodape from '../components/Rodape';

function Falha() {
  return (
    <div className="app-shell result-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Nova Shop, início"><img src="/src/assets/img/react.png" alt="" /><span>nova<span>shop</span></span></Link>
        <span className="secure-label"><span aria-hidden="true">●</span> Checkout seguro</span>
      </header>
      <main className="result-panel failure-panel" aria-labelledby="failure-title">
        <div className="result-icon" aria-hidden="true">!</div>
        <p className="section-label">PAGAMENTO RECUSADO</p>
        <h1 id="failure-title">Tentativa de Golpe</h1>
        <p>Não foi possível aprovar esta transação.</p>
        <Link className="primary-button" to="/pagamento">Tentar novamente</Link>
      </main>
      <Rodape />
    </div>
  );
}

export default Falha;