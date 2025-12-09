import React from 'react';

const DifficultySelection = ({ onNavigate, onSelectDifficulty }) => {
    const levels = [
        { label: 'FÁCIL', grid: 2, color: '#4cc9f0' },
        { label: 'MÉDIO', grid: 3, color: '#4361ee' },
        { label: 'DIFÍCIL', grid: 4, color: '#3a0ca3' }
    ];

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2 className="title">Escolha a Dificuldade</h2>
                <p style={{ marginBottom: 'var(--spacing-lg)' }}>Quantas peças você quer?</p>

                <div style={{ width: '100%' }}>
                    {levels.map((level) => (
                        <button
                            key={level.grid}
                            onClick={() => {
                                onSelectDifficulty(level.grid);
                                onNavigate('game');
                            }}
                            style={{
                                width: '100%',
                                padding: '24px',
                                marginBottom: 'var(--spacing-md)',
                                backgroundColor: level.color,
                                color: 'white',
                                fontSize: '24px',
                                fontWeight: 'bold',
                                borderRadius: 'var(--radius-lg)',
                                boxShadow: 'var(--shadow-button)',
                                border: 'none',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}
                        >
                            <span>{level.label}</span>
                            <span style={{ fontSize: '16px', opacity: 0.8 }}>{level.grid}x{level.grid}</span>
                        </button>
                    ))}
                </div>

                <button
                    onClick={() => onNavigate('imageSelection')}
                    style={{
                        marginTop: 'var(--spacing-lg)',
                        padding: '12px 24px',
                        backgroundColor: 'var(--color-secondary)', // Changed from gray to match theme
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: 'bold'
                    }}
                >
                    Voltar
                </button>
            </div>
        </div>
    );
};

export default DifficultySelection;
