'use client';

import { motion } from 'framer-motion';

export const Card = ({ card, onClick, isFlipped }) => {
  return (
    <motion.div
      className="w-full h-full cursor-pointer"
      onClick={() => onClick(card.id)}
      whileHover={!isFlipped && !card.isMatched ? { scale: 1.05 } : {}}
      whileTap={!isFlipped && !card.isMatched ? { scale: 0.95 } : {}}
    >
      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Back of card */}
        <div
          className="absolute w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-4xl font-bold rounded-lg shadow-lg flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          ❓
        </div>

        {/* Front of card */}
        <div
          className="absolute w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 text-5xl rounded-lg shadow-lg flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          {card.symbol}
        </div>
      </motion.div>
    </motion.div>
  );
};
