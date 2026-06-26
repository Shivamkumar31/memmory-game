'use client';

import { Card } from './Card';
import { motion } from 'framer-motion';

export const GameBoard = ({ cards, onCardClick, gridCols }) => {
  return (
    <motion.div
      className={`grid gap-4 w-full max-w-4xl mx-auto p-4`}
      style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {cards.map((card) => (
        <motion.div
          key={card.id}
          className="aspect-square"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: card.id * 0.05 }}
        >
          <Card
            card={card}
            onClick={onCardClick}
            isFlipped={card.isFlipped || card.isMatched}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};
