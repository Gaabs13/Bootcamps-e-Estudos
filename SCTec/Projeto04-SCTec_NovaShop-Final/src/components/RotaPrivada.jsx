import { Navigate } from 'react-router-dom';
import { useCarrinho } from '../contexts/CarrinhoContext';

// Protege rotas sensíveis e redireciona para o carrinho quando ainda não há itens válidos.
function RotaPrivada({ children }) {
  const { itens } = useCarrinho();
  return itens.length > 0 ? children : <Navigate to="/carrinho" replace />;
}

export default RotaPrivada;
