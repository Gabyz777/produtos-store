// Você vai construir essa parte
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ListaProdutos() {
    const [ produtos, setProdutos ] = useState([]);
    const [carregando, setCarregando] = useState();

    useEffect(() => {
        fetch('https://fakestoreapi.com/products/')
        .then((resposta) => resposta.json())
        .then((dados) => {
            setProdutos(dados);
            setCarregando(false);
        });
    }, []);

    if (carregando) {
        return <p>Carregando produtos...</p>;
    }

  return (
      <div>
          <h1
              style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  height: '60px',
                  overflow: 'hidden',
                  backgroundImage: 'linear-gradient(90deg, #bd97fc, #4e13ac)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
              }}>
              ⋙ Nossa Loja Virtual ⋘
          </h1>
          {/* Estilo em grid para simular uma vitrine */}
          <div
              style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '20px',
              }}>
              {produtos.map((produto) => (
                  <div
                      key={produto.id}
                      style={{
                          backgroundColor: '#fff',
                          border: '1px solid #e2e8f0',
                          padding: '20px',
                          borderRadius: '16px',
                          textAlign: 'center',
                          display: 'flex',
                          flexDirection: 'column',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                      }}>
                      <div
                          style={{
                              height: '150px',
                              marginBottom: '15px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                          }}>
                          <img
                              src={produto.image}
                              alt={produto.title}
                              style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                          />
                      </div>

                      <h3
                          style={{
                              fontSize: '15px',
                              height: '135px',
                              overflow: 'hidden',
                              margin: '10px 0',
                              color: '#475569',
                          }}>
                          {produto.title}
                      </h3>
                      <p
                          style={{
                              fontWeight: 'bold',
                              color: '#b284fc',
                          }}>
                          R$ {produto.price.toFixed(2)}
                      </p>
                      {/* Rota dinâmica passando o ID do produto */}
                      <Link
                          to={`/produtos/${produto.id}`}
                          style={{
                              display: 'block',
                              marginTop: '10px',
                              textDecoration: 'none',
                              background: '#330480',
                              color: '#c5bfcf',
                              padding: '8px',
                              borderRadius: '4px',
                          }}>
                          Ver Detalhes
                      </Link>
                  </div>
              ))}
          </div>
      </div>
  );
}

export default ListaProdutos;
