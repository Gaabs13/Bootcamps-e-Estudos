import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Carrinho from './pages/Carrinho';
import Falha from './pages/Falha';
import NaoEncontrada from './pages/NaoEncontrada';
import Pagamento from './pages/Pagamento';
import ProdutoDetalhe from './pages/ProdutoDetalhe';
import Produtos from './pages/Produtos';
import Sucesso from './pages/Sucesso';
import Layout from './components/Layout';
import RotaPrivada from './components/RotaPrivada';
import { CarrinhoProvider } from './contexts/CarrinhoContext';
import { IdiomaProvider } from './contexts/IdiomaContext';
import { TemaProvider } from './contexts/TemaContext';

// Mapa principal da aplicação: define rotas, providers globais e a navegação base do sistema.
function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <IdiomaProvider>
        <TemaProvider>
          <CarrinhoProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Navigate to="/produtos" replace />} />
                <Route path="/produtos" element={<Produtos />} />
                <Route path="/produtos/:id" element={<ProdutoDetalhe />} />
                <Route path="/carrinho" element={<Carrinho />} />
                <Route path="/pagamento" element={<RotaPrivada><Pagamento /></RotaPrivada>} />
                <Route path="/sucesso" element={<Sucesso />} />
                <Route path="/falha" element={<Falha />} />
                <Route path="*" element={<NaoEncontrada />} />
              </Route>
            </Routes>
          </CarrinhoProvider>
        </TemaProvider>
      </IdiomaProvider>
    </BrowserRouter>
  );
}

export default App;