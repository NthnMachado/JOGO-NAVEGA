// Default game is 'slide-puzzle' for backward compatibility
export const getRanking = (difficulty, gameType = 'slide-puzzle') => {
    const data = localStorage.getItem('navegantes_ranking_v2'); // New key for new structure
    const ranking = data ? JSON.parse(data) : {};

    // Ensure structure exists
    if (!ranking[gameType]) return [];

    return ranking[gameType][difficulty] || [];
};

export const saveScore = (difficulty, name, grade, score, gameType = 'slide-puzzle') => {
    const data = localStorage.getItem('navegantes_ranking_v2');
    let ranking = data ? JSON.parse(data) : {};

    // Initialize Game Type if not exists
    if (!ranking[gameType]) {
        ranking[gameType] = {};
    }

    // Initialize Difficulty if not exists
    if (!ranking[gameType][difficulty]) {
        ranking[gameType][difficulty] = [];
    }

    // Add new score
    const newScore = {
        name,
        grade,
        score, // Renamed from moves to score (generic)
        date: new Date().toLocaleDateString('pt-BR')
    };

    ranking[gameType][difficulty].push(newScore);

    // Sort by score/moves (ascending for moves, could be descending for points later)
    // For Slide Puzzle, lower is better. For others, we might need logic.
    // For now, assuming lower is better or we handle it. 
    // Wait, User said "Pontuação" (Score) for admin. Usually Score is higher better.
    // But for Slide Puzzle it's Moves (lower better).
    // Let's assume generic 'score' and sort ascending (moves) for 'slide-puzzle'.
    if (gameType === 'slide-puzzle') {
        ranking[gameType][difficulty].sort((a, b) => a.score - b.score);
    } else {
        // Future games might be descending
        ranking[gameType][difficulty].sort((a, b) => b.score - a.score);
    }

    // Keep top 10
    ranking[gameType][difficulty] = ranking[gameType][difficulty].slice(0, 10);

    localStorage.setItem('navegantes_ranking_v2', JSON.stringify(ranking));

    // Return the index (rank)
    return ranking[gameType][difficulty].findIndex(s => s.score === score && s.name === name) + 1;
};
