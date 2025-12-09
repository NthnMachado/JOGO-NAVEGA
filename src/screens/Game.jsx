import React, { useState } from 'react';
import PuzzleBoard from '../components/PuzzleBoard';
import WinScreen from './WinScreen';

const Game = ({ puzzle, difficulty, onNavigate }) => {
    const [moves, setMoves] = useState(0);
    const [isWon, setIsWon] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [timeLeft, setTimeLeft] = useState(() => {
        if (difficulty === 2) return 30;
        if (difficulty === 4) return 180;
        return 90; // Default for 3 (Medium)
    });
    const [isGameOver, setIsGameOver] = useState(false);

    // If no puzzle selected, go back (safety)
    if (!puzzle) {
        onNavigate('imageSelection');
        return null;
    }

    React.useEffect(() => {
        if (!isWon && !isGameOver && timeLeft > 0) {
            const timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0) {
            setIsGameOver(true);
        }
    }, [isWon, isGameOver, timeLeft]);

    const handleMove = () => {
        if (!isGameOver) {
            setMoves(m => m + 1);
        }
    };

    const handleWin = () => {
        setIsWon(true);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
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
                    setTimeLeft(difficulty === 2 ? 30 : difficulty === 4 ? 180 : 90);
                    setIsGameOver(false);
                }}
            />
        );
    }

    if (isGameOver) {
        return (
            <div className="container">
                <div className="card" style={{ maxWidth: '400px', textAlign: 'center' }}>
                    <h1 style={{ color: 'var(--color-error)', fontSize: '36px', marginBottom: '10px' }}>FIM DE JOGO ⏳</h1>
                    <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>O tempo acabou. Tente ser mais rápido na próxima!</p>

                    <button
                        onClick={() => {
                            setIsGameOver(false);
                            setMoves(0);
                            setTimeLeft(difficulty === 2 ? 30 : difficulty === 4 ? 180 : 90);
                        }}
                        style={{
                            padding: '12px 24px',
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: 'bold',
                            border: 'none',
                            fontSize: '16px',
                            marginBottom: '10px',
                            width: '100%'
                        }}
                    >
                        Tentar Novamente
                    </button>
                    <button
                        onClick={() => onNavigate('menu')}
                        style={{
                            padding: '12px 24px',
                            backgroundColor: '#ccc',
                            color: '#333',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: 'bold',
                            border: 'none',
                            fontSize: '16px',
                            width: '100%'
                        }}
                    >
                        Voltar ao Menu
                    </button>
                </div>
            </div>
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
                    {/* Top Back Button removed as requested to move it below */}
                    <div style={{ fontWeight: 'bold', color: timeLeft < 10 ? 'var(--color-error)' : 'var(--color-primary)', fontSize: '18px' }}>
                        ⏱ {formatTime(timeLeft)}
                    </div>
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

                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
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
                            boxShadow: 'var(--shadow-button)',
                            border: 'none',
                            width: '100%',
                            cursor: 'pointer'
                        }}
                    >
                        Espiar Imagem
                    </button>

                    <button
                        onClick={() => onNavigate('difficulty')}
                        style={{
                            padding: '12px 24px',
                            backgroundColor: '#f1f1f1',
                            color: '#666',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: 'bold',
                            border: 'none',
                            width: '100%',
                            cursor: 'pointer'
                        }}
                    >
                        Voltar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Game;
