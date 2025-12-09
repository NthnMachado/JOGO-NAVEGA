import React from 'react';

const About = ({ onNavigate }) => {
    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column' }}>
                <h2 className="title">Sobre Navegantes</h2>

                <div style={{ maxHeight: '60vh', overflowY: 'auto', marginBottom: 'var(--spacing-lg)' }}>
                    <p style={{ marginBottom: '10px' }}>
                        <strong>Navegantes</strong> é uma cidade encantadora no litoral de Santa Catarina.
                    </p>
                    <p style={{ marginBottom: '10px' }}>
                        Conhecida por seu povo acolhedor, suas praias limpas e pelo Aeroporto Internacional, a cidade
                        também abriga um dos portos mais importantes do Brasil.
                    </p>
                    <p style={{ marginBottom: '10px' }}>
                        Nossa cultura é marcada pela pesca e pela devoção a Nossa Senhora dos Navegantes,
                        cuja festa reúne milhares de pessoas todos os anos.
                    </p>
                    <p>
                        Este jogo foi criado para você se divertir enquanto aprende mais sobre as belezas da nossa terra!
                    </p>
                </div>

                <button
                    onClick={() => onNavigate('menu')}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: 'var(--color-secondary)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: 'bold',
                        alignSelf: 'center',
                        marginBottom: '20px'
                    }}
                >
                    Voltar ao Menu
                </button>

                <div style={{ textAlign: 'center', marginTop: '10px' }}>
                    <button
                        onClick={() => onNavigate('admin')}
                        style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '10px',
                            color: '#ccc',
                            cursor: 'default'
                        }}
                    >
                        🔒 Área Restrita
                    </button>
                </div>
            </div>
        </div>
    );
};

export default About;
