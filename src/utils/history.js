export const getHistory = () => {
    const data = localStorage.getItem('navegantes_history');
    return data ? JSON.parse(data) : [];
};

export const saveGameToHistory = (gameData) => {
    // gameData: { name, grade, gameType, difficulty, score, date, time }
    const history = getHistory();

    const newEntry = {
        ...gameData,
        id: Date.now(), // Unique ID based on timestamp
        timestamp: new Date().toISOString()
    };

    history.push(newEntry);
    localStorage.setItem('navegantes_history', JSON.stringify(history));
    return newEntry;
};

export const clearHistory = () => {
    localStorage.removeItem('navegantes_history');
};

export const exportHistoryToCSV = () => {
    const history = getHistory();
    if (history.length === 0) return null;

    // Helper to escape CSV fields
    const escape = (text) => {
        if (text === null || text === undefined) return '';
        return `"${String(text).replace(/"/g, '""')}"`;
    };

    // Helper to format difficulty text
    const formatDifficulty = (diff) => {
        if (diff === 2) return 'Fácil';
        if (diff === 3) return 'Médio';
        if (diff === 4) return 'Difícil';
        return diff;
    };

    // Helper to format game name
    const formatGameName = (type) => {
        if (type === 'slide-puzzle') return 'Quebra-Cabeça';
        if (type === 'memory') return 'Memória';
        if (type === 'quiz') return 'Quiz';
        return type;
    };

    const headers = ['Data', 'Hora', 'Nome', 'Série', 'Jogo', 'Dificuldade', 'Pontuação'];
    const rows = history.map(entry => [
        entry.date,
        entry.time,
        escape(entry.name),
        escape(entry.grade),
        formatGameName(entry.gameType),
        formatDifficulty(entry.difficulty),
        entry.score
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');

    return csvContent;
};
