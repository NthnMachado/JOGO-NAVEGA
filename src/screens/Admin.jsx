import React, { useState, useEffect } from 'react';
import { getHistory, exportHistoryToCSV, clearHistory } from '../utils/history';

const Admin = ({ onNavigate }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [history, setHistory] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isAuthenticated) {
            setHistory(getHistory().reverse()); // Show newest first
        }
    }, [isAuthenticated]);

    const handleLogin = () => {
        if (password === '250193') {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Senha incorreta');
        }
    };

    const handleExport = () => {
        const csv = exportHistoryToCSV();
        if (!csv) {
            alert('Sem dados para exportar.');
            return;
        }

        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'relatorio_jogos_navegantes.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleClear = () => {
        if (window.confirm('Tem certeza? Isso apagará TODO o histórico de jogos permanentemente.')) {
            clearHistory();
            setHistory([]);
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="container">
                <div className="card" style={{ maxWidth: '400px', textAlign: 'center' }}>
                    <h2 className="title" style={{ fontSize: '24px' }}>Área Administrativa</h2>
                    <p style={{ marginBottom: '20px' }}>Digite a senha de acesso:</p>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Senha"
                        style={{
                            width: '100%',
                            padding: '12px',
                            marginBottom: '10px',
                            borderRadius: '8px',
                            border: '1px solid #ddd'
                        }}
                    />

                    {error && <p style={{ color: 'var(--color-error)', marginBottom: '10px' }}>{error}</p>}

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={() => onNavigate('menu')}
                            style={{
                                flex: 1,
                                padding: '12px',
                                backgroundColor: '#ccc',
                                color: '#333',
                                borderRadius: '8px',
                                fontWeight: 'bold'
                            }}
                        >
                            Voltar
                        </button>
                        <button
                            onClick={handleLogin}
                            style={{
                                flex: 1,
                                padding: '12px',
                                backgroundColor: 'var(--color-primary)',
                                color: 'white',
                                borderRadius: '8px',
                                fontWeight: 'bold'
                            }}
                        >
                            Entrar
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ maxWidth: '1000px', padding: '10px' }}>
            <div className="card" style={{ maxWidth: '100%', height: '90vh', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ margin: 0, color: 'var(--color-primary)' }}>Relatório de Jogos</h2>
                    <button onClick={() => onNavigate('menu')} style={{ background: 'none', color: '#666', fontWeight: 'bold' }}>✖ Fechar</button>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <button
                        onClick={handleExport}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: 'var(--color-success)',
                            color: 'white',
                            borderRadius: '8px',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        📥 Exportar Excel (CSV)
                    </button>
                    <button
                        onClick={handleClear}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: 'var(--color-error)',
                            color: 'white',
                            borderRadius: '8px',
                            fontWeight: 'bold'
                        }}
                    >
                        🗑️ Limpar Histórico
                    </button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', border: '1px solid #eee', borderRadius: '8px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                        <thead style={{ position: 'sticky', top: 0, backgroundColor: '#f8f9fa' }}>
                            <tr style={{ borderBottom: '2px solid #ddd' }}>
                                <th style={{ padding: '10px', textAlign: 'left' }}>Data/Hora</th>
                                <th style={{ padding: '10px', textAlign: 'left' }}>Nome</th>
                                <th style={{ padding: '10px', textAlign: 'left' }}>Série</th>
                                <th style={{ padding: '10px', textAlign: 'left' }}>Jogo</th>
                                <th style={{ padding: '10px', textAlign: 'center' }}>Dificuldade</th>
                                <th style={{ padding: '10px', textAlign: 'right' }}>Pontuação</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.length === 0 ? (
                                <tr>
                                    <td colSpan="6" style={{ padding: '20px', textAlign: 'center', color: '#999' }}>Nenhum jogo registrado ainda.</td>
                                </tr>
                            ) : (
                                history.map((row) => (
                                    <tr key={row.id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '8px' }}>{row.date} <span style={{ fontSize: '12px', color: '#888' }}>{row.time}</span></td>
                                        <td style={{ padding: '8px', fontWeight: 'bold' }}>{row.name}</td>
                                        <td style={{ padding: '8px' }}>{row.grade}</td>
                                        <td style={{ padding: '8px' }}>
                                            {row.gameType === 'slide-puzzle' ? 'Quebra-Cabeça' :
                                                row.gameType === 'memory' ? 'Memória' :
                                                    row.gameType === 'quiz' ? 'Quiz' : row.gameType}
                                        </td>
                                        <td style={{ padding: '8px', textAlign: 'center' }}>
                                            {row.difficulty === 2 ? 'Fácil' :
                                                row.difficulty === 3 ? 'Médio' :
                                                    row.difficulty === 4 ? 'Difícil' : row.difficulty}
                                        </td>
                                        <td style={{ padding: '8px', textAlign: 'right' }}>{row.score}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Admin;
