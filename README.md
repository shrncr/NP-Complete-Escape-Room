# NP-Complete Escape Room - React Migration

An educational web-based escape room game demonstrating NP-completeness and computational theory through interactive gameplay. This project has been migrated from a monolithic HTML file to a scalable React + TypeScript architecture.

## 🎯 Project Overview

This game teaches **NP-completeness** and **NP-hard problems** through a Hamiltonian path puzzle, making abstract computer science concepts tangible for non-technical audiences.

### Game Features

- **Progressive Level System**: 6 levels with increasing difficulty (4-15 rooms)
- **Timer System**: Track completion times and compete for best times
- **Non-Technical Introduction**: Explains the game's purpose and educational value
- **Procedurally Generated Puzzles**: Each playthrough is unique

### Educational Concepts

- **Hamiltonian Path Problem (NP-Complete)**: Players must visit all rooms exactly once
- **Context-Free Grammars (CFG)**: Procedurally generates unique room descriptions
- **Pushdown Automata (PDA)**: Tracks player state transitions
- **Exponential Complexity**: Experience how difficulty grows with problem size

### Academic Foundation

Based on research from:
- Sara & Mayer & Wünch: Hamiltonian path theory
- Zhang & Wang: Graph grammar-based puzzle generation
- Garfinkel: PDA in game state management

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Commands

```bash
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run format       # Format code with Prettier
npm run type-check   # Check TypeScript types
npm test             # Run tests
npm run test:ui      # Run tests with UI
npm run test:coverage # Generate coverage report
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Generic components (Button, Card, etc.)
│   │   └── Button/
│   └── game/           # Game-specific components
│       ├── RoomDisplay/
│       ├── ExitList/
│       ├── GameStatus/
│       └── Timer/      # NEW: Timer component
├── core/               # Pure TypeScript game logic
│   ├── PDA.ts         # Pushdown Automata
│   ├── CFG.ts         # Context-Free Grammar
│   ├── Graph.ts       # Graph with Hamiltonian path
│   ├── GameEngine.ts  # Core game orchestration
│   ├── levels.ts      # NEW: Level configuration
│   └── types.ts       # TypeScript type definitions
├── context/            # React Context for state management
│   ├── GameContext.tsx
│   └── GameReducer.ts # Enhanced with level/timer actions
├── hooks/              # Custom React hooks
├── pages/              # Page components
│   ├── IntroPage.tsx  # NEW: Non-technical introduction
│   └── GamePage.tsx   # Enhanced with level system
├── styles/             # Global styles and SCSS utilities
├── utils/              # Utility functions
├── App.tsx             # Root component
└── main.tsx            # Application entry point
```

## 🏗️ Architecture

### Separation of Concerns

- **Core Logic** (`/src/core`): Pure TypeScript, framework-agnostic
- **State Management** (`/src/context`): React Context API with reducer pattern
- **UI Components** (`/src/components`): Presentational, reusable components
- **Pages** (`/src/pages`): Page-level orchestration

### Key Design Patterns

- **Facade Pattern**: GameEngine provides simplified interface to complex subsystems
- **Provider Pattern**: GameContext provides global state
- **Reducer Pattern**: Predictable state updates with actions for levels and timer
- **Component Composition**: Small, single-responsibility components
- **Configuration-Driven**: Level system defined in `levels.ts` for easy modification

### Game Flow

1. **Introduction Screen**: Non-technical explanation of the game
2. **Level Selection**: Choose from 6 progressive difficulty levels
3. **Gameplay**: Navigate rooms with timer tracking
4. **Level Completion**: View time and compare to best time
5. **Progression**: Advance to next level or return to level select

## ♿ Accessibility

This application follows WCAG 2.1 AA guidelines:

- ✅ Semantic HTML structure
- ✅ Full keyboard navigation
- ✅ ARIA labels and roles
- ✅ Focus management
- ✅ Color contrast compliance
- ✅ Screen reader support

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Generate coverage report
npm run test:coverage
```

## 🎨 Styling

The project uses **CSS Modules + SCSS** for styling:

- Scoped styles prevent conflicts
- SCSS variables for consistent design tokens
- Mixins for reusable style patterns
- Mobile-first responsive design

## 📚 Documentation

- [Migration Plan](./MIGRATION_PLAN.md) - Complete migration strategy
- [Migration Progress](./MIGRATION_PROGRESS.md) - Detailed progress tracking

## 🔧 Configuration Files

- `tsconfig.json` - TypeScript configuration with strict mode
- `vite.config.ts` - Vite build configuration
- `.eslintrc.json` - ESLint rules
- `.prettierrc` - Code formatting rules
- `package.json` - Dependencies and scripts

## 🎓 Educational Use

This codebase is designed to teach:

- React + TypeScript best practices
- State management patterns (Context API + useReducer)
- Component architecture and composition
- Accessibility implementation (WCAG 2.1 AA)
- Progressive difficulty design
- Timer implementation with useEffect
- Configuration-driven features
- Testing strategies
- Build tool configuration

### Level System Design

The game features 6 progressive levels:

| Level | Rooms | Difficulty | Description |
|-------|-------|------------|-------------|
| 1 | 4 | Tutorial | Learn the basics |
| 2 | 6 | Beginner | Complexity starts to grow |
| 3 | 8 | Intermediate | Think ahead! |
| 4 | 10 | Advanced | Significantly harder |
| 5 | 12 | Expert | For strategic players |
| 6 | 15 | Master | Exponential difficulty |

Each additional room exponentially increases the problem complexity, demonstrating the nature of NP-complete problems.

## 📈 Performance

- Code splitting ready
- Lazy loading support
- Optimized production builds
- Tree shaking enabled
- SCSS compilation

## 🤝 Contributing

This is an educational project. Contributions that improve:

- Code clarity and documentation
- Accessibility features
- Educational value
- Test coverage

are welcome!

## 📄 License

Educational use - see original repository for license details.

## 🙏 Acknowledgments

- Original research by Sara and academic contributors
- React and TypeScript communities
- Vite build tool team