'use client';

import { motion } from 'framer-motion';

export const Stats = ({ moves, time, matched, totalPairs, formatTime }) => {
  const progress = totalPairs ? (matched / totalPairs) * 100 : 0;

  return (
    <motion.div
      className="w-full max-w-4xl mx-auto px-4 py-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Moves */}
        <div className="bg-white bg-opacity-20 backdrop-blur-md text-white rounded-lg p-4 text-center">
          <div className="text-sm font-semibold opacity-90">Moves</div>
          <div className="text-3xl font-bold">{moves}</div>
        </div>

        {/* Timer */}
        <div className="bg-white bg-opacity-20 backdrop-blur-md text-white rounded-lg p-4 text-center">
          <div className="text-sm font-semibold opacity-90">Time</div>
          <div className="text-3xl font-bold font-mono">{formatTime(time)}</div>
        </div>

        {/* Pairs */}
        <div className="bg-white bg-opacity-20 backdrop-blur-md text-white rounded-lg p-4 text-center">
          <div className="text-sm font-semibold opacity-90">Pairs</div>
          <div className="text-3xl font-bold">
            {matched}/{totalPairs}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-white bg-opacity-20 rounded-full h-3 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
};
