import React, { useState, useEffect } from 'react';

const PuzzleBoard = ({ image, difficulty, onMove, onWin }) => {
    const size = difficulty;
    const [tiles, setTiles] = useState([]);
    const [emptyIndex, setEmptyIndex] = useState(-1);
    const [isSolved, setIsSolved] = useState(false);

    useEffect(() => {
        initGame();
    }, [difficulty, image]);

    const initGame = () => {
        const totalTiles = size * size;
        let newTiles = Array.from({ length: totalTiles }, (_, i) => i);

        let currentEmpty = totalTiles - 1;
        let previousMove = -1;
        const shuffleMoves = size * 20;

        for (let i = 0; i < shuffleMoves; i++) {
            const neighbors = getNeighbors(currentEmpty, size);
            const validNeighbors = neighbors.filter(n => n !== previousMove);
            const randomNeighbor = validNeighbors[Math.floor(Math.random() * validNeighbors.length)];

            [newTiles[currentEmpty], newTiles[randomNeighbor]] = [newTiles[randomNeighbor], newTiles[currentEmpty]];
            previousMove = currentEmpty;
            currentEmpty = randomNeighbor;
        }

        setTiles(newTiles);
        setEmptyIndex(currentEmpty);
        setIsSolved(false);
    };

    const getNeighbors = (index, gridSize) => {
        const neighbors = [];
        const row = Math.floor(index / gridSize);
        const col = index % gridSize;

        if (row > 0) neighbors.push(index - gridSize);
        if (row < gridSize - 1) neighbors.push(index + gridSize);
        if (col > 0) neighbors.push(index - 1);
        if (col < gridSize - 1) neighbors.push(index + 1);

        return neighbors;
    };

    const handleTileClick = (index) => {
        if (isSolved) return;

        const neighbors = getNeighbors(emptyIndex, size);
        if (neighbors.includes(index)) {
            const newTiles = [...tiles];
            [newTiles[emptyIndex], newTiles[index]] = [newTiles[index], newTiles[emptyIndex]];

            setTiles(newTiles);
            setEmptyIndex(index);
            onMove();

            checkWin(newTiles);
        }
    };

    const checkWin = (currentTiles) => {
        const isWin = currentTiles.every((val, index) => val === index);
        if (isWin) {
            setIsSolved(true);
            setTimeout(onWin, 500);
        }
    };

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${size}, 1fr)`,
            width: '100%',
            maxWidth: '400px',
            aspectRatio: '1',
            gap: '2px',
            backgroundColor: '#ccc',
            border: '4px solid white',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            margin: '0 auto'
        }}>
            {tiles.map((tileValue, index) => {
                const isEmpty = tileValue === size * size - 1;

                const correctRow = Math.floor(tileValue / size);
                const correctCol = tileValue % size;

                const bgX = size > 1 ? (correctCol / (size - 1)) * 100 : 0;
                const bgY = size > 1 ? (correctRow / (size - 1)) * 100 : 0;

                return (
                    <div
                        key={index}
                        onClick={() => handleTileClick(index)}
                        style={{
                            width: '100%',
                            height: '100%',
                            backgroundColor: isEmpty ? 'white' : 'white', // White empty block as requested
                            backgroundImage: isEmpty ? 'none' : `url(${image})`,
                            backgroundSize: `${size * 100}% ${size * 100}%`,
                            backgroundPosition: `${bgX}% ${bgY}%`,
                            cursor: isEmpty ? 'default' : 'pointer',
                            transition: 'transform 0.2s ease-in-out',
                            opacity: isEmpty ? 1 : 1, // Make sure it's visible as a white block
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    />
                );
            })}
        </div>
    );
};

export default PuzzleBoard;
