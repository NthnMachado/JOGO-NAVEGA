import React, { useState } from 'react';
import PuzzleBoard from '../components/PuzzleBoard';
import WinScreen from './WinScreen';

const Game = ({ puzzle, difficulty, onNavigate }) => {
    const [moves, setMoves] = useState(0);
    const [isWon, setIsWon] = useState(false);
    const [showPreview, setShowPreview] = useState(false);

    // If no puzzle selected, go back (safety)
    if (!puzzle) {
        onNavigate('imageSelection');
        return null;
    }

    const handleMove = () => {
        setMoves(m => m + 1);
    };

    const handleWin = () => {
        setIsWon(true);
    };

    if (isWon) {
        return (
            <WinScreen
                puzzle={puzzle}
                moves={moves}
                difficulty={difficulty}
                onMenu={() => onNavigate('menu')}
                onReplay={() => {
                    setIsWon(false);
                    setMoves(0);
                }}
            />
        );
    }

    return (
        <div className="container" style={{ padding: '10px' }}>
            <div className="card" style={{ maxWidth: '450px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    marginBottom: '10px',
                    alignItems: 'center'
                }}>
                    <button onClick={() => onNavigate('difficulty')} style={{ background: 'none', color: 'var(--color-primary)', fontWeight: 'bold', border: '1px solid currentColor', padding: '5px 10px', borderRadius: '15px' }}>
                        ← Voltar
                    </button>
                    <h2 style={{ fontSize: '18px', margin: 0, color: 'var(--color-text)' }}>{puzzle.title}</h2>
                    <div style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>Moves: {moves}</div>
                </div>

                <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
                    <PuzzleBoard
                        image={puzzle.image}
                        difficulty={difficulty}
                        onMove={handleMove}
                        onWin={handleWin}
                    />

                    {/* Preview overlay */}
                    {showPreview && (
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            backgroundImage: `url(${puzzle.image})`,
                            backgroundSize: 'cover',
                            zIndex: 10,
                            border: '4px solid var(--color-accent)',
                            boxSizing: 'border-box'
                        }} />
                    )}
                </div>

                <div style={{ marginTop: '20px', display: 'flex', gap: '20px' }}>
                    <button
                        onMouseDown={() => setShowPreview(true)}
                        onMouseUp={() => setShowPreview(false)}
                        onTouchStart={() => setShowPreview(true)}
                        onTouchEnd={() => setShowPreview(false)}
                        style={{
                            padding: '12px 24px',
                            backgroundColor: 'var(--color-accent)',
                            color: 'var(--color-text)',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: 'bold',
                            boxShadow: 'var(--shadow-button)'
                        }}
                    >
                        👁️ Espiar Imagem
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Game;
