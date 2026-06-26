'use client';

import { useState, useEffect } from 'react';
import { useGame, useTimer } from '@/hooks/useGame';
import { GameBoard } from '@/components/GameBoard';
import { Stats } from '@/components/Stats';
import { WinScreen } from '@/components/WinScreen';
import { DifficultySelector } from '@/components/DifficultySelector';
import { formatTime, getLocalStorage, setLocalStorage } from '@/utils/gameUtils';
import { motion } from 'framer-motion';

export default function Game() {
  const [difficulty, setDifficulty] = useState(null);
  const [bestScores, setBestScores] = useState({});
  const { gameState, gameOver, handleCardClick, resetGame } = useGame(difficulty);
  const { time, resetTimer } = useTimer(difficulty !== null && !gameOver);

  useEffect(() => {
    // Load best scores from localStorage
    const saved = getLocalStorage('memoryGameBestScores', {});
    setBestScores(saved);
  }, []);

  useEffect(() => {
    // Save best score when game is won
    if (gameOver && gameState && difficulty) {
      const currentScore = { moves: gameState.moves, time };
      const bestScore = bestScores[difficulty];

      if (
        !bestScore ||
        gameState.moves < bestScore.moves ||
        (gameState.moves === bestScore.moves && time < bestScore.time)
      ) {
        const updated = {
          ...bestScores,
          [difficulty]: currentScore,
        };
        setBestScores(updated);
        setLocalStorage('memoryGameBestScores', updated);
      }
    }
  }, [gameOver, gameState, bestScores, difficulty, time]);

  const handleSelectDifficulty = (selectedDifficulty) => {
    setDifficulty(selectedDifficulty);
    resetTimer();
  };

  const handleRestart = () => {
    resetTimer();
    resetGame();
  };

  if (!difficulty) {
    return <DifficultySelector onSelectDifficulty={handleSelectDifficulty} />;
  }

  if (!gameState) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  return (
    <motion.div className="min-h-screen py-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Memory Card Game</h1>
        <p className="text-white opacity-90">Match all pairs as quickly as possible!</p>
        <p className="text-white opacity-80 text-sm mt-2">Difficulty: <span className="font-bold">{gameState.level.name}</span></p>
      </motion.div>

      {/* Stats */}
      <Stats
        moves={gameState.moves}
        time={time}
        matched={gameState.matched}
        totalPairs={gameState.totalPairs}
        formatTime={formatTime}
      />

      {/* Game Board */}
      <motion.div className="flex justify-center mb-8">
        <GameBoard
          cards={gameState.cards}
          onCardClick={handleCardClick}
          gridCols={gameState.level.gridCols}
        />
      </motion.div>

      {/* Buttons */}
      <motion.div
        className="flex gap-4 justify-center flex-wrap px-4"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <motion.button
          onClick={handleRestart}
          className="btn-primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🔄 Restart Game
        </motion.button>
        <motion.button
          onClick={() => setDifficulty(null)}
          className="btn-secondary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          📊 Change Difficulty
        </motion.button>
      </motion.div>

      {/* Win Screen */}
      {gameOver && (
        <WinScreen
          moves={gameState.moves}
          time={time}
          formatTime={formatTime}
          onRestart={handleRestart}
          bestScores={bestScores}
          difficulty={difficulty}
        />
      )}

      {/* Footer */}
      <motion.footer
        className="text-center mt-12 text-white opacity-80 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <p>Made with ❤️ • Built with React & Next.js</p>
      </motion.footer>
    </motion.div>
  );
}
