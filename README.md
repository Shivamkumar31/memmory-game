# Memory Card Matching Game 🎮

A responsive, interactive memory card matching game built with **React**, **Next.js**, **Tailwind CSS**, and **Framer Motion**.

## 🎯 Features

### Core Requirements ✅
- **16 Cards (8 matching pairs)** in a 4×4 grid
- **Card Shuffling** - Random shuffle on game start
- **Click to Reveal** - Interactive card flipping
- **2-Card Matching** - Flip 2 cards at a time
- **Auto-flip on Mismatch** - Non-matching cards flip back after delay
- **Move Counter** - Tracks total moves
- **Timer** - Real-time elapsed time
- **Win Screen** - Congratulations screen with stats
- **Restart Button** - Play again functionality
- **Fully Responsive** - Desktop and mobile optimized

### Bonus Features 🌟
- **Multiple Difficulty Levels** - Easy (4 pairs), Medium (8 pairs), Hard (12 pairs)
- **Best Score Tracking** - LocalStorage persistence
- **Smooth Animations** - Flip animations and transitions (Framer Motion)
- **Polished UI/UX** - Gradient backgrounds, smooth interactions
- **Progress Bar** - Visual representation of game completion
- **Sound Design** - Ready for SFX additions

## 🚀 Quick Start

### 1. Extract and Install

```bash
# Extract the zip file
unzip memory-card-game.zip
cd memory-card-game

# Install dependencies
npm install
# or
yarn install
```

### 2. Run Locally

```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000` in your browser.

### 3. Build for Production

```bash
npm run build
npm run start
```

## 📦 Project Structure

```
memory-card-game/
├── src/
│   ├── app/
│   │   ├── layout.js          # Root layout
│   │   └── page.js            # Main game component
│   ├── components/
│   │   ├── Card.jsx           # Individual card component
│   │   ├── GameBoard.jsx      # Game grid
│   │   ├── Stats.jsx          # Stats display
│   │   ├── WinScreen.jsx      # Win modal
│   │   └── DifficultySelector.jsx  # Difficulty chooser
│   ├── hooks/
│   │   └── useGame.js         # Game logic hooks
│   ├── utils/
│   │   └── gameUtils.js       # Utilities & constants
│   └── styles/
│       └── globals.css        # Global styles
├── public/                    # Static files
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎮 How to Play

1. **Select Difficulty** - Choose Easy, Medium, or Hard
2. **Click Cards** - Click cards to flip them
3. **Match Pairs** - Find matching symbols
4. **Track Progress** - Monitor moves and time
5. **Win** - Match all pairs to see your score!
6. **Restart** - Play again or change difficulty

## 🎨 Customization

### Change Card Symbols
Edit `src/utils/gameUtils.js`:

```javascript
export const SYMBOLS = ['🎮', '🎨', '🎭', '🎪', ...];
```

### Adjust Difficulty Levels
Edit `DIFFICULTY_LEVELS` in `src/utils/gameUtils.js`:

```javascript
HARD: {
  name: 'Hard',
  pairs: 12,
  gridCols: 6,
  timeout: 800,
}
```

### Modify Colors
Update Tailwind config in `tailwind.config.js`:

```javascript
colors: {
  'primary': '#6366f1',
  'secondary': '#ec4899',
}
```

## 📱 Responsive Design

- **Mobile** (< 640px) - Optimized for touch, card sizing adjusted
- **Tablet** (640px - 1024px) - Medium grid layout
- **Desktop** (> 1024px) - Full-featured experience

## 📊 LocalStorage Features

Best scores are automatically saved per difficulty level:

```
memoryGameBestScores: {
  EASY: { moves: 12, time: 45 },
  MEDIUM: { moves: 24, time: 85 },
  HARD: { moves: 36, time: 120 }
}
```

## 🚀 Deploy to Vercel

### Option 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel auto-detects Next.js and deploys!
5. Share your live URL

### Option 2: Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from project root
vercel
```

### Option 3: Manual Upload

1. Build the project: `npm run build`
2. Go to Vercel dashboard
3. Create new project and upload `.next` folder
4. Vercel handles the rest

## 🔧 Technologies Used

- **Next.js 14** - React framework with SSR
- **React 18** - UI library
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **JavaScript** - Game logic

## 📝 Performance Tips

- Card animations are GPU-accelerated
- LocalStorage is checked only on mount
- Game state optimized with React hooks
- Responsive grid uses CSS Grid

## 🐛 Troubleshooting

### Cards not flipping?
- Check browser console for errors
- Ensure JavaScript is enabled
- Clear browser cache: `Ctrl+Shift+Del`

### Best scores not saving?
- LocalStorage must be enabled in browser
- Check if browsing in private/incognito mode
- Try a different browser

### Slow performance?
- Disable browser extensions
- Close other tabs
- Update to latest browser version

## 📄 License

This project is open source and available for personal and educational use.

## 🎓 Learning Resources

This project demonstrates:
- React hooks (useState, useEffect, useCallback, useContext)
- Next.js App Router
- Tailwind CSS responsive design
- Framer Motion animations
- LocalStorage API
- Component composition
- Game state management

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📞 Support

For issues or questions:
1. Check the README
2. Review the code comments
3. Test in a fresh browser session
4. Check browser console for errors

## 🎉 Enjoy the Game!

Have fun matching cards and beating your best scores!

---

**Made with ❤️ using React & Next.js**
