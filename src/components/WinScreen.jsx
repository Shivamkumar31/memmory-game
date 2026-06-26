'use client';

import { motion } from 'framer-motion';

export const WinScreen = ({ moves, time, formatTime, onRestart, bestScores, difficulty }) => {
  const currentScore = { moves, time, difficulty };
  const bestScore = bestScores[difficulty];
  const isBestScore = !bestScore || moves < bestScore.moves || (moves === bestScore.moves && time < bestScore.time);

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.div
          className="text-6xl mb-4"
          animate={{ rotate: [0, 10, -10, 10, -10, 0] }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          🎉
        </motion.div>

        <h2 className="text-3xl font-bold text-gray-800 mb-4">Congratulations!</h2>
        <p className="text-gray-600 mb-6">You Won!</p>

        {isBestScore && (
          <motion.div
            className="mb-6 p-3 bg-yellow-100 border-2 border-yellow-400 rounded-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <p className="text-yellow-700 font-bold">🏆 New Best Score!</p>
          </motion.div>
        )}

        <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Final Time:</span>
            <span className="text-xl font-bold text-indigo-600 font-mono">{formatTime(time)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Total Moves:</span>
            <span className="text-xl font-bold text-indigo-600">{moves}</span>
          </div>
          {bestScore && (
            <>
              <div className="border-t pt-3">
                <p className="text-sm text-gray-600 mb-2">Best Score (this difficulty):</p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-mono text-indigo-600">{formatTime(bestScore.time)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Moves:</span>
                  <span className="text-indigo-600">{bestScore.moves}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <motion.button
          onClick={onRestart}
          className="btn-primary w-full text-lg mb-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Play Again
        </motion.button>

        <motion.button
          onClick={() => window.location.reload()}
          className="btn-secondary w-full text-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Change Difficulty
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
