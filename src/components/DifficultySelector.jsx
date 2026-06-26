'use client';

import { motion } from 'framer-motion';
import { DIFFICULTY_LEVELS } from '@/utils/gameUtils';

export const DifficultySelector = ({ onSelectDifficulty }) => {
  const difficulties = Object.entries(DIFFICULTY_LEVELS);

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
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="text-6xl mb-4"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🎮
        </motion.div>

        <h2 className="text-3xl font-bold text-gray-800 mb-2">Memory Card Game</h2>
        <p className="text-gray-600 mb-8">Select your difficulty level</p>

        <div className="space-y-3">
          {difficulties.map(([key, level], index) => (
            <motion.button
              key={key}
              onClick={() => onSelectDifficulty(key)}
              className="w-full p-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-lg">{level.name}</div>
              <div className="text-sm opacity-90">
                {level.pairs} pairs • {level.gridCols}×{Math.ceil((level.pairs * 2) / level.gridCols)} grid
              </div>
            </motion.button>
          ))}
        </div>

        <p className="text-xs text-gray-500 mt-6">
          Match all pairs in the fewest moves and quickest time!
        </p>
      </motion.div>
    </motion.div>
  );
};
