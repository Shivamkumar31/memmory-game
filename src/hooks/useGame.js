'use client';

import { useState, useCallback, useEffect } from 'react';
import { createGame, DIFFICULTY_LEVELS } from '@/utils/gameUtils';

export const useGame = (difficulty) => {
  const [gameState, setGameState] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const initGame = useCallback(() => {
     if (!difficulty) return; // ← Added this line
    const newGame = createGame(difficulty);

    setGameState(newGame);
    setGameOver(false);
    setIsProcessing(false);
  }, [difficulty]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleCardClick = useCallback((cardId) => {
    if (isProcessing || !gameState || gameOver) return;

    const card = gameState.cards.find((c) => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;

    setIsProcessing(true);

    const newFlipped = [...gameState.flipped, cardId];
    const updatedCards = gameState.cards.map((c) =>
      c.id === cardId ? { ...c, isFlipped: true } : c
    );

    setGameState({
      ...gameState,
      cards: updatedCards,
      flipped: newFlipped,
    });

    if (newFlipped.length === 2) {
      const [firstId, secondId] = newFlipped;
      const firstCard = updatedCards.find((c) => c.id === firstId);
      const secondCard = updatedCards.find((c) => c.id === secondId);

      if (firstCard.symbol === secondCard.symbol) {
        // Match found
        setTimeout(() => {
          setGameState((prev) => {
            const newCards = prev.cards.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
            );
            const newMatched = prev.matched + 1;

            if (newMatched === prev.totalPairs) {
              setGameOver(true);
            }

            return {
              ...prev,
              cards: newCards,
              moves: prev.moves + 1,
              matched: newMatched,
              flipped: [],
            };
          });
          setIsProcessing(false);
        }, 300);
      } else {
        // No match
        setTimeout(() => {
          setGameState((prev) => ({
            ...prev,
            cards: prev.cards.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c
            ),
            moves: prev.moves + 1,
            flipped: [],
          }));
          setIsProcessing(false);
        }, DIFFICULTY_LEVELS[difficulty].timeout);
      }
    } else {
      setIsProcessing(false);
    }
  }, [gameState, isProcessing, gameOver, difficulty]);

  return { gameState, gameOver, handleCardClick, resetGame: initGame };
};

export const useTimer = (isActive) => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval;
    if (isActive) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const resetTimer = useCallback(() => {
    setTime(0);
  }, []);

  return { time, resetTimer };
};
