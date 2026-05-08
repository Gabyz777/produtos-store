import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer/Footer';

import ListaProdutos from './components/Lista/ListaProdutos';
import DetalhesProduto from './pages/DetalhesProduto';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <div style={{  fontFamily: 'system-ui, sans-serif' }}>
                <Routes>
                    {/* Rota da vitrine */}
                    <Route path="/" element={<ListaProdutos />} />

                    {/* Rota dinâmica para os detalhes do produto */}
                    <Route path="/produtos/:id" element={<DetalhesProduto />} />
                </Routes>
            </div>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
