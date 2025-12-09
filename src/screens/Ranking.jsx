import React, { useState, useEffect } from 'react';
import { getRanking } from '../utils/ranking';

const Ranking = ({ onNavigate }) => {
    const [difficulty, setDifficulty] = useState(3); // Default to Medium (3x3)
    const [gameType, setGameType] = useState('slide-puzzle');
    const [filterGrade, setFilterGrade] = useState('all'); // 'all', 'fundamental', 'medio'
    const [scores, setScores] = useState([]);

    useEffect(() => {
        // Fetch scores based on game type and difficulty
        const rawScores = getRanking(difficulty, gameType);

        // Filter by Grade Level if needed
        let filteredScores = rawScores;
        if (filterGrade !== 'all') {
            filteredScores = rawScores.filter(s => {
                const grade = s.grade || '';
                const isMedio = grade.includes('E.M') || grade.includes('Ensino Médio');
                return filterGrade === 'medio' ? isMedio : !isMedio;
            });
        }

        setScores(filteredScores);
    }, [difficulty, gameType, filterGrade]);

    // Helper to determine active style for tabs
    const getTabStyle = (isActive) => ({
        padding: '10px 20px',
        cursor: 'pointer',
        borderBottom: isActive ? '3px solid var(--color-primary)' : '3px solid transparent',
        color: isActive ? 'var(--color-primary)' : '#888',
        fontWeight: 'bold',
        fontSize: '16px'
    });

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', height: '90vh' }}>
                <h2 className="title">🏆 Hall da Fama</h2>

                {/* Game Type Tabs */}
                <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', borderBottom: '1px solid #eee', width: '100%', justifyContent: 'center' }}>
                    <div style={getTabStyle(gameType === 'slide-puzzle')} onClick={() => setGameType('slide-puzzle')}>🧩 Quebra-Cabeça</div>
                    <div style={getTabStyle(gameType === 'memory')} onClick={() => setGameType('memory')}>🧠 Memória</div>
                    <div style={getTabStyle(gameType === 'quiz')} onClick={() => setGameType('quiz')}>❓ Quiz</div>
                </div>

                {/* Controls (Difficulty + Filter) */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <div style={{ display: 'flex', backgroundColor: '#f0f0f0', borderRadius: '20px', padding: '4px' }}>
                        {[2, 3, 4].map(d => (
                            <button
                                key={d}
                                onClick={() => setDifficulty(d)}
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: '16px',
                                    border: 'none',
                                    backgroundColor: difficulty === d ? 'white' : 'transparent',
                                    color: difficulty === d ? 'var(--color-primary)' : '#666',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    boxShadow: difficulty === d ? '0 2px 4px rgba(0,0,0,0.1)' : 'none'
                                }}
                            >
                                {d === 2 ? 'Fácil' : d === 3 ? 'Médio' : 'Difícil'}
                            </button>
                        ))}
                    </div>

                    <select
                        value={filterGrade}
                        onChange={(e) => setFilterGrade(e.target.value)}
                        style={{
                            padding: '8px',
                            borderRadius: '20px',
                            border: '1px solid #ddd',
                            backgroundColor: 'white'
                        }}
                    >
                        <option value="all">Todas as Séries</option>
                        <option value="fundamental">Ensino Fundamental</option>
                        <option value="medio">Ensino Médio</option>
                    </select>
                </div>

                <div style={{ width: '100%', flex: 1, overflowY: 'auto' }}>
                    {scores.length === 0 ? (
                        <div style={{ textAlign: 'center', marginTop: '40px', color: '#888' }}>
                            <p>Nenhum recorde encontrado para esta seleção.</p>
                            <span style={{ fontSize: '40px' }}>🤷‍♂️</span>
                        </div>
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #eee', color: '#666', fontSize: '14px' }}>
                                    <th style={{ textAlign: 'left', padding: '10px' }}>Rank</th>
                                    <th style={{ textAlign: 'left', padding: '10px' }}>Nome</th>
                                    <th style={{ textAlign: 'center', padding: '10px' }}>Série</th>
                                    <th style={{ textAlign: 'right', padding: '10px' }}>{gameType === 'slide-puzzle' ? 'Movimentos' : 'Pontuação'}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {scores.map((score, index) => (
                                    <tr key={index} style={{ borderBottom: '1px solid #f5f5f5', backgroundColor: index % 2 === 0 ? 'white' : '#fafafa' }}>
                                        <td style={{ padding: '12px', fontWeight: 'bold', color: index < 3 ? 'var(--color-accent)' : '#999', fontSize: index < 3 ? '18px' : '14px' }}>
                                            #{index + 1}
                                        </td>
                                        <td style={{ padding: '12px', fontWeight: '600' }}>{score.name}</td>
                                        <td style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '13px' }}>{score.grade}</td>
                                        <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold', color: 'var(--color-primary)' }}>{score.score || score.moves}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <button
                    onClick={() => onNavigate('menu')}
                    style={{
                        marginTop: 'var(--spacing-lg)',
                        padding: '12px 32px',
                        backgroundColor: 'var(--color-secondary)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: 'bold',
                        boxShadow: 'var(--shadow-button)'
                    }}
                >
                    Voltar ao Menu
                </button>
            </div>
        </div>
    );
};

export default Ranking;
