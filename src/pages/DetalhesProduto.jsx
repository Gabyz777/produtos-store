import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function DetalhesProduto() {
    const { id } = useParams();
    const [produto, setProduto] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((resposta) => {
                if (!resposta.ok) throw new Error('Produto não encontrado');
                return resposta.json();
            })
            .then((dados) => {
                if (!dados) throw new Error('Produto inexistente');
                setProduto(dados);
                setCarregando(false);
            })
            .catch(() => {
                setErro(true);
                setCarregando(false);
            });
    }, [id]);

    if (carregando)
        return (
            <h2 style={{ color: '#fff', textAlign: 'center', marginTop: '50px' }}>
                Buscando detalhes... 📦
            </h2>
        );

    if (erro || !produto) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px', color: '#fff' }}>
                <h2>Produto não encontrado! 🚫</h2>
                <Link to="/" style={{ color: '#b284fc' }}>
                    Voltar para a loja
                </Link>
            </div>
        );
    }

    return (
        <div
            style={{
                backgroundColor: '#2e005d',
                minHeight: '100vh',
                padding: '40px 20px',
                color: '#fff',
                fontFamily: 'sans-serif',
            }}>
            <div
                style={{
                    maxWidth: '900px',
                    margin: '0 auto',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '40px',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}>
                {/* Lado Esquerdo: Imagem com moldura */}
                <div
                    style={{
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '12px',
                        padding: '20px',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        flex: '1',
                        minWidth: '300px',
                        display: 'flex',
                        justifyContent: 'center',
                    }}>
                    <img
                        src={produto.image}
                        alt={produto.title}
                        style={{
                            width: '100%',
                            maxHeight: '450px',
                            objectFit: 'contain'
                        }}
                    />
                </div>

                {/* Lado Direito: Informações */}
                <div style={{
                    flex: '1.2',
                    minWidth: '300px',
                    textAlign: 'center'
                }}>
                    <p
                        style={{
                            textTransform: 'uppercase',
                            color: '#aaa',
                            fontSize: '14px',
                            letterSpacing: '1px',
                        }}>
                        {produto.category}
                    </p>

                    {/* Título com Degradê e sem limite de altura */}
                    <h1
                        style={{
                            fontSize: '42px',
                            margin: '10px 0',
                            backgroundImage: 'linear-gradient(90deg, #b284fc, #7c3aed)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            fontWeight: 'bold',
                            lineHeight: '1.2', // Ajustado para não cortar as letras
                        }}>
                        {produto.title}
                    </h1>

                    <h2 style={{ color: '#b284fc', fontSize: '48px', margin: '20px 0' }}>
                        R$ {produto.price.toFixed(2)}
                    </h2>

                    <p
                        style={{
                            lineHeight: '1.6',
                            fontSize: '18px',
                            marginBottom: '20px',
                            color: '#eee',
                        }}>
                        {produto.description}
                    </p>

                    <p style={{ color: '#888', marginBottom: '30px' }}>
                        <strong>Avaliação:</strong> {produto.rating?.rate} / 5 (
                        {produto.rating?.count} avaliações)
                    </p>

                    <Link
                        to="/"
                        style={{
                            textDecoration: 'none',
                            background: '#b284fc',
                            color: '#2e005d',
                            padding: '12px 30px',
                            borderRadius: '8px',
                            fontWeight: 'bold',
                            fontSize: '18px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                        }}>
                        ⬅ Voltar para a Loja
                    </Link>
                </div>
            </div>
            {/* Footer removido daqui para não duplicar com o do seu App.js */}
        </div>
    );
}

export default DetalhesProduto;
