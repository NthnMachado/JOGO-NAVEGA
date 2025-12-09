import React, { useState, useEffect } from 'react';
import Confetti from 'react-canvas-confetti';
import { quizQuestions } from '../data/quizQuestions';
import { useUser } from '../context/UserContext';
import { saveScore } from '../utils/ranking';
import { saveGameToHistory } from '../utils/history';

const Quiz = ({ onNavigate }) => {
    const { user } = useUser();
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    // Shuffle options once per question could be better, but simpler is static for now 
    // or we can just render them directly as they are in the data file.

    const handleAnswer = (optionIndex) => {
        const correct = quizQuestions[currentQuestion].correct === optionIndex;
        if (correct) {
            setScore(score + 10); // 10 points per question
            setIsCorrect(true);
        } else {
            setIsCorrect(false);
        }
        setShowFeedback(true);
    };

    const handleNext = () => {
        setShowFeedback(false);
        if (currentQuestion < quizQuestions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            finishGame();
        }
    };

    const finishGame = () => {
        setIsFinished(true);
        // Save Score Logic will be triggered by useEffect to ensure state is settled? 
        // Actually safe to do here or in useEffect dependent on isFinished.
    };

    useEffect(() => {
        if (isFinished) {
            const finalScore = score + (isCorrect ? 10 : 0); // Logic check: handleAnswer adds immediately? Yes.
            // Wait, handleAnswer updates 'score' state. 
            // If checking isFinished in render, we use current 'score'. 
            // Let's rely on the state 'score' which is updated in handleAnswer.

            // To avoid double save in StrictMode, we can use a ref or just simple logic here.

            const gameType = 'quiz';
            const userGrade = user.grade || 'N/A';
            const userName = user.name || 'Anônimo';

            // Difficulty for Quiz is technically "Mixed" or "Standard", let's call it "1" or "Geral"
            // But our saving function expects a numeric difficulty usually for sorting keys in old structure?
            // In new structure: ranking[gameType][difficulty]. 
            // We can use a fixed difficulty key like 'general' for Quiz.
            const difficultyKey = 'geral';

            saveScore(difficultyKey, userName, userGrade, score, gameType);

            saveGameToHistory({
                name: userName,
                grade: userGrade,
                gameType: gameType,
                difficulty: 'Geral',
                score: score,
                date: new Date().toLocaleDateString('pt-BR'),
                time: new Date().toLocaleTimeString('pt-BR')
            });
        }
    }, [isFinished]);

    if (isFinished) {
        return (
            <div className="container">
                <Confetti style={{ position: 'fixed', width: '100%', height: '100%', top: 0, left: 0, pointerEvents: 'none' }} />
                <div className="card" style={{ maxWidth: '500px', textAlign: 'center' }}>
                    <h1 className="title" style={{ color: 'var(--color-primary)' }}>Quiz Finalizado!</h1>

                    <div style={{ margin: '40px 0' }}>
                        <p style={{ fontSize: '20px', color: '#666' }}>Sua pontuação final:</p>
                        <p style={{ fontSize: '64px', fontWeight: 'bold', color: 'var(--color-accent)', margin: '10px 0' }}>{score}</p>
                        <p style={{ fontSize: '16px', color: '#888' }}>de {quizQuestions.length * 10} pontos possíveis</p>
                    </div>

                    <button
                        onClick={() => onNavigate('menu')}
                        style={{
                            padding: '16px 32px',
                            backgroundColor: 'var(--color-secondary)',
                            color: 'white',
                            borderRadius: 'var(--radius-lg)',
                            fontWeight: 'bold',
                            fontSize: '18px',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        Voltar ao Menu
                    </button>
                </div>
            </div>
        );
    }

    const questionData = quizQuestions[currentQuestion];

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '600px', width: '100%' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                    <span style={{ fontWeight: 'bold', color: '#666' }}>Questão {currentQuestion + 1}/{quizQuestions.length}</span>
                    <span style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>Pontos: {score}</span>
                </div>

                {/* Question */}
                <h2 style={{ marginBottom: '30px', color: '#333', fontSize: '22px' }}>
                    {questionData.question}
                </h2>

                {/* Options */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
                    {questionData.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswer(index)}
                            disabled={showFeedback}
                            style={{
                                padding: '16px',
                                textAlign: 'left',
                                backgroundColor: 'white',
                                border: '2px solid #e0e0e0',
                                borderRadius: '12px',
                                fontSize: '16px',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                color: '#555',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                            }}
                            onMouseOver={(e) => { if (!showFeedback) e.target.style.borderColor = 'var(--color-primary)'; }}
                            onMouseOut={(e) => { if (!showFeedback) e.target.style.borderColor = '#e0e0e0'; }}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                {/* Feedback Overlay */}
                {showFeedback && (
                    <div style={{
                        marginTop: '20px',
                        padding: '20px',
                        backgroundColor: isCorrect ? '#e6fffa' : '#fff5f5',
                        border: `2px solid ${isCorrect ? 'var(--color-success)' : 'var(--color-error)'}`,
                        borderRadius: '12px',
                        textAlign: 'center',
                        animation: 'fadeIn 0.3s'
                    }}>
                        <h3 style={{ color: isCorrect ? 'var(--color-success)' : 'var(--color-error)', margin: '0 0 10px 0' }}>
                            {isCorrect ? '✅ Acertou!' : '❌ Errou!'}
                        </h3>
                        <p style={{ marginBottom: '20px', color: '#555' }}>
                            {questionData.explanation}
                        </p>
                        <button
                            onClick={handleNext}
                            style={{
                                padding: '12px 24px',
                                backgroundColor: isCorrect ? 'var(--color-success)' : 'var(--color-error)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                fontSize: '16px'
                            }}
                        >
                            {currentQuestion < quizQuestions.length - 1 ? 'Próxima Pergunta ➜' : 'Ver Resultado 🏆'}
                        </button>
                    </div>
                )}
            </div>

            {/* Quit Button */}
            <button 
                onClick={() => { if(window.confirm('Sair do Quiz?')) onNavigate('menu'); }}
                style={{
                    position: 'fixed',
                    bottom: '20px',
                    left: '20px',
                    backgroundColor: 'white',
                    color: 'var(--color-primary)',
                    padding: '10px 20px',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-card)',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    zIndex: 100
                }}
            >
                ⬅ Voltar
            </button>
        </div>
    );
};

export default Quiz;
