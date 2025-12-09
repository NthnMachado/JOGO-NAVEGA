import React from 'react';
import { puzzles } from '../data/puzzles';

const ImageSelection = ({ onNavigate, onSelectImage }) => {
    return (
        <div className="container">
            <div className="card" style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2 className="title">Escolha uma Imagem</h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 'var(--spacing-md)',
                    width: '100%',
                    overflowY: 'auto',
                    maxHeight: '60vh',
                    padding: '10px'
                }}>
                    {puzzles.map(puzzle => (
                        <button
                            key={puzzle.id}
                            onClick={() => {
                                onSelectImage(puzzle);
                                onNavigate('difficulty');
                            }}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                backgroundColor: '#ebebeb', // Contrast against white card
                                borderRadius: 'var(--radius-md)',
                                padding: '10px',
                                border: 'none',
                                boxShadow: 'var(--shadow-card)',
                                cursor: 'pointer',
                                transform: 'none', /* Disable hover animation */
                                transition: 'none'
                            }}
                        >
                            <img
                                src={puzzle.image}
                                alt={puzzle.title}
                                style={{
                                    width: '100%',
                                    aspectRatio: '4/3',
                                    objectFit: 'cover',
                                    borderRadius: '8px',
                                    marginBottom: '8px'
                                }}
                            />
                            <span style={{
                                fontWeight: 'bold',
                                color: 'var(--color-text)',
                                fontSize: '16px'
                            }}>
                                {puzzle.title}
                            </span>
                        </button>
                    ))}
                </div>

                <button
                    onClick={() => onNavigate('menu')}
                    style={{
                        marginTop: 'var(--spacing-lg)',
                        padding: '12px 24px',
                        backgroundColor: 'var(--color-secondary)',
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

export default ImageSelection;
