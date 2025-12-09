import React from 'react';

const HowToPlay = ({ onNavigate }) => {
    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column' }}>
                <h2 className="title">Como Jogar</h2>

                <ol style={{ paddingLeft: '20px', fontSize: '18px', lineHeight: '1.6', marginBottom: 'var(--spacing-lg)' }}>
                    <li style={{ marginBottom: '10px' }}>Escolha uma imagem de Navegantes.</li>
                    <li style={{ marginBottom: '10px' }}>Escolha a dificuldade (Fácil, Médio ou Difícil).</li>
                    <li style={{ marginBottom: '10px' }}>Toque nas peças ao lado do espaço vazio para movê-las.</li>
                    <li style={{ marginBottom: '10px' }}>Organize as peças até formar a imagem completa!</li>
                    <li>Divirta-se conhecendo nossa cidade!</li>
                </ol>

                <button
                    onClick={() => onNavigate('menu')}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: 'var(--color-secondary)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: 'bold',
                        alignSelf: 'center'
                    }}
                >
                    Voltar ao Menu
                </button>
            </div>
        </div>
    );
};

export default HowToPlay;
