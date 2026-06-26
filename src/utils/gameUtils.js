export const SYMBOLS = ['🎮', '🎨', '🎭', '🎪', '🎯', '🎲', '🎸', '🎬', '🎤', '🎧', '🏆', '🚀'];

export const DIFFICULTY_LEVELS = {
  EASY: {
    name: 'Easy',
    pairs: 4,
    gridCols: 4,
    timeout: 1200,
  },
  MEDIUM: {
    name: 'Medium',
    pairs: 8,
    gridCols: 4,
    timeout: 1000,
  },
  HARD: {
    name: 'Hard',
    pairs: 12,
    gridCols: 6,
    timeout: 800,
  },
};

export const shuffle = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const createGame = (difficulty) => {
  const level = DIFFICULTY_LEVELS[difficulty];
  const selectedSymbols = SYMBOLS.slice(0, level.pairs);
  const cards = [...selectedSymbols, ...selectedSymbols].map((symbol, index) => ({
    id: index,
    symbol,
    isFlipped: false,
    isMatched: false,
  }));

  return {
    cards: shuffle(cards),
    moves: 0,
    matched: 0,
    totalPairs: level.pairs,
    level,
    flipped: [],
  };
};

export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const getLocalStorage = (key, defaultValue) => {
  if (typeof window === 'undefined') {
    return defaultValue;
  }
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
  }
};

export const setLocalStorage = (key, value) => {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};
