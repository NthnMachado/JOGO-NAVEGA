import React, { useEffect, useState } from 'react';
import Confetti from 'react-canvas-confetti';
import { saveScore } from '../utils/ranking';
import { saveGameToHistory } from '../utils/history'; // Import history saver
import { useUser } from '../context/UserContext';

const WinScreen = ({ puzzle, moves, difficulty, onMenu, onReplay }) => {
    const { user } = useUser();
    const [rank, setRank] = useState(null);

    useEffect(() => {
        const gameType = 'slide-puzzle';
        const userGrade = user.grade || 'N/A';
        const userName = user.name || 'Anônimo';

        // Save to Ranking (Top 10)
        // New signature: (difficulty, name, grade, score, gameType)
        const rankPosition = saveScore(difficulty, userName, userGrade, moves, gameType);
        setRank(rankPosition);

        // Save to Full History (Admin Log)
        saveGameToHistory({
            name: userName,
            grade: userGrade,
            gameType: gameType,
            difficulty: difficulty, // Will be formatted in export
            score: moves,
            date: new Date().toLocaleDateString('pt-BR'),
            time: new Date().toLocaleTimeString('pt-BR')
        });
    }, []);

    return (
        <div className="container">
            <Confetti style={{ position: 'fixed', width: '100%', height: '100%', top: 0, left: 0, pointerEvents: 'none' }} />

            <div className="card" style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h1 className="title" style={{ color: 'var(--color-success)', fontSize: '36px' }}>Parabéns!</h1>

                {rank && rank <= 10 && (
                    <div style={{
                        backgroundColor: 'var(--color-accent)',
                        color: 'var(--color-text)',
                        padding: '10px',
                        borderRadius: '10px',
                        marginBottom: '15px',
                        fontWeight: 'bold',
                        width: '100%'
                    }}>
                        🏆 #{rank}º lugar!
                    </div>
                )}

                <div style={{ margin: 'var(--spacing-md) 0' }}>
                    <img
                        src={puzzle.image}
                        alt="Completed"
                        style={{
                            width: '200px',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow-card)',
                            border: '4px solid #eee'
                        }}
                    />
                </div>

                <div className="card" style={{ marginBottom: 'var(--spacing-md)', backgroundColor: '#fffbe6', width: '100%', padding: '15px' }}>
                    <h3 style={{ color: '#d4a373', marginBottom: '8px' }}>{puzzle.title}</h3>
                    <p style={{ fontStyle: 'italic', marginBottom: '12px', fontSize: '14px' }}>"{puzzle.curiosity}"</p>
                </div>

                <p style={{ marginBottom: 'var(--spacing-lg)', fontWeight: 'bold' }}>Movimentos: {moves}</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
                    <button
                        onClick={onReplay}
                        style={{
                            padding: '16px',
                            backgroundColor: 'var(--color-secondary)',
                            color: 'white',
                            borderRadius: 'var(--radius-lg)',
                            fontWeight: 'bold',
                            fontSize: '18px'
                        }}
                    >
                        Jogar Novamente
                    </button>
                    <button
                        onClick={onMenu}
                        style={{
                            padding: '16px',
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            borderRadius: 'var(--radius-lg)',
                            fontWeight: 'bold',
                            fontSize: '18px'
                        }}
                    >
                        Menu Principal
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WinScreen;
