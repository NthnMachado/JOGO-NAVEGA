import React from 'react';
import { useUser } from '../context/UserContext';
import logo from '../assets/logo.jpg';

const MainMenu = ({ onNavigate }) => {
    const { user } = useUser();

    const MenuButton = ({ label, onClick, color }) => (
        <button
            onClick={onClick}
            style={{
                width: '100%',
                padding: '18px',
                marginBottom: 'var(--spacing-md)',
                backgroundColor: color || 'white',
                color: color ? 'white' : 'var(--color-primary)',
                fontSize: '20px',
                fontWeight: 'bold',
                borderRadius: 'var(--radius-lg)',
                boxShadow: color ? 'var(--shadow-button)' : 'none',
                border: color ? 'none' : '2px solid var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            {label}
        </button>
    );

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '400px', textAlign: 'center' }}>
                <img src={logo} alt="Museu de Navegantes" style={{ width: '100px', marginBottom: 'var(--spacing-md)', borderRadius: 'var(--radius-md)' }} />

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h1 className="title" style={{ margin: '0 0 5px 0', fontSize: '24px' }}>Olá, {user.name || 'Visitante'}!</h1>
                    <button
                        onClick={() => onNavigate('registration')}
                        style={{
                            fontSize: '14px',
                            padding: '6px 12px',
                            backgroundColor: '#f1f1f1',
                            borderRadius: '20px',
                            color: '#666',
                            fontWeight: '600'
                        }}
                    >
                        Trocar Jogador(a)
                    </button>
                </div>

                <p style={{ marginBottom: 'var(--spacing-lg)', fontSize: '18px', color: '#555' }}>
                    Escolha um jogo para começar:
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px', marginBottom: '20px', width: '100%' }}>
                    <MenuButton
                        label="🧩 Quebra-Cabeça"
                        onClick={() => onNavigate('imageSelection')}
                        color="var(--color-primary)"
                    />
                    <MenuButton
                        label="🧠 Jogo da Memória"
                        onClick={() => alert('🚧 Em desenvolvimento! Em breve você poderá jogar o Jogo da Memória.')}
                        color="var(--color-secondary)"
                    />
                    <MenuButton
                        label="❓ Quiz Educativo"
                        onClick={() => onNavigate('quiz')}
                        color="var(--color-accent)"
                    />
                </div>

                <div style={{ width: '100%', maxWidth: '320px', margin: '0 auto', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                    <MenuButton label="RANKING" onClick={() => onNavigate('ranking')} />
                    <MenuButton label="SOBRE" onClick={() => onNavigate('about')} />
                </div>
            </div>
        </div>
    );
};

export default MainMenu;
