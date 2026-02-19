# Visual Architecture Guide

This document provides visual representations of the NP-Complete Escape Room architecture using ASCII diagrams that render in any markdown viewer.

---

## 1. Component Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                         App.tsx                              │
│                    (Root Component)                          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                     GameProvider                             │
│              (Context + State Management)                    │
└──────────────┬──────────────────────────┬───────────────────┘
               │                          │
       ┌───────▼────────┐        ┌───────▼────────────────────┐
       │   IntroPage    │        │       GamePage             │
       │                │        │   (Main Game Interface)    │
       └───────┬────────┘        └───────┬────────────────────┘
               │                         │
       ┌───────┴────────┐                │
       │                │                │
   [Start Game]   [Start Tutorial]       │
    Button          Button               │
                                         │
        ┌────────────────────────────────┼─────────────────────┐
        │            │           │       │         │           │
        ▼            ▼           ▼       ▼         ▼           ▼
    ┌──────┐   ┌──────────┐ ┌────────┐ ┌────┐ ┌────────┐ ┌─────────┐
    │Timer │   │GameStatus│ │  Room  │ │Exit│ │ Graph  │ │Tutorial │
    │      │   │          │ │Display │ │List│ │  Viz   │ │ Panel   │
    └──────┘   └──────────┘ └────────┘ └────┘ └────────┘ └─────────┘
                    │            │        │        │           │
                    ▼            ▼        ▼        ▼           ▼
              ┌─────────┐  ┌────────┐ [Button] ┌─────┐  ┌─────────┐
              │ Level   │  │  CFG   │  Array   │ SVG │  │Carousel │
              │Display  │  │Generated│          │Graph│  │ Steps   │
              │Progress │  │  Text  │          └─────┘  └─────────┘
              └─────────┘  └────────┘
```

---

## 2. State Flow Architecture

```
┌──────────────┐
│ User Action  │ (Click button, select exit, etc.)
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│ Event Handler    │ (onClick, onChange, etc.)
└──────┬───────────┘
       │
       ▼
┌──────────────────────────────────────────────────────────┐
│              dispatch(action)                            │
│  Actions: START_GAME, MOVE_TO_ROOM, START_TUTORIAL,     │
│           NEXT_TUTORIAL_STEP, USE_HINT, UNDO_MOVE       │
└──────┬───────────────────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────────────────┐
│                    GameReducer                           │
│         (Pure function - no side effects)                │
└──────┬───────────────────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────────────────┐
│                   GameEngine                             │
│  Coordinates: Graph, PDA, CFG, Levels                    │
└──────┬───────────────────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────────────────┐
│                  New State Object                        │
│  { currentRoom, visitedRooms, gameStatus, level, ... }  │
└──────┬───────────────────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────────────────┐
│              Context Update (setState)                   │
└──────┬───────────────────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────────────────┐
│           Component Re-render (React)                    │
└──────┬───────────────────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────────────────┐
│                 UI Update (DOM)                          │
│         User sees updated game state                     │
└──────────────────────────────────────────────────────────┘
```

---

## 3. Core Logic Module Relationships

```
                    ┌─────────────────────┐
                    │    GameEngine       │
                    │   (Facade Pattern)  │
                    └──────────┬──────────┘
                               │
           ┌───────────────────┼───────────────────┐
           │                   │                   │
           ▼                   ▼                   ▼
    ┌──────────┐        ┌──────────┐       ┌──────────┐
    │  Graph   │        │   PDA    │       │   CFG    │
    │          │        │          │       │          │
    └────┬─────┘        └────┬─────┘       └────┬─────┘
         │                   │                   │
         │                   │                   │
    ┌────▼─────────┐    ┌────▼─────────┐   ┌────▼─────────┐
    │ Hamiltonian  │    │   Stack      │   │   Grammar    │
    │ Path Gen     │    │ Operations   │   │    Rules     │
    │              │    │              │   │              │
    │ • Linear     │    │ • Push       │   │ • Room →     │
    │   Solution   │    │ • Pop        │   │   Setting +  │
    │ • Random     │    │ • Peek       │   │   Feature +  │
    │   Edges      │    │ • History    │   │   Atmosphere │
    │ • One-way    │    │              │   │              │
    │   Traversal  │    │              │   │ • Procedural │
    └──────────────┘    └──────────────┘   │   Generation │
                                            └──────────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Levels Config     │
                    │                     │
                    │ Level 1:  4 rooms   │
                    │ Level 2:  6 rooms   │
                    │ Level 3:  8 rooms   │
                    │ Level 4: 10 rooms   │
                    │ Level 5: 12 rooms   │
                    └─────────────────────┘
```

---

## 4. Tutorial System Flow

```
                    ┌─────────────────────┐
                    │ User Starts Tutorial│
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │Initialize Tutorial  │
                    │ • Set isTutorialMode│
                    │ • Load Step 1       │
                    │ • 4-room graph      │
                    │ • 3 hints available │
                    └──────────┬──────────┘
                               │
                ┌──────────────┼──────────────┐
                │              │              │
                ▼              ▼              ▼
        ┌──────────┐   ┌──────────┐   ┌──────────┐
        │Make Move │   │Use Hint  │   │Click Next│
        └────┬─────┘   └────┬─────┘   └────┬─────┘
             │              │              │
             ▼              ▼              │
      ┌──────────┐   ┌──────────┐         │
      │Validate  │   │Generate  │         │
      │  Move    │   │Contextual│         │
      └────┬─────┘   │  Hint    │         │
           │         └────┬─────┘         │
           │              │               │
      ┌────▼─────┐        │               │
      │Correct?  │        │               │
      └────┬─────┘        │               │
           │              │               │
      ┌────┴────┐         │               │
      │         │         │               │
     Yes       No         │               │
      │         │         │               │
      ▼         ▼         ▼               ▼
┌──────────┐ ┌────────┐ ┌────────┐ ┌──────────┐
│Auto-     │ │Show    │ │Display │ │Advance   │
│Advance   │ │Feedback│ │Hint    │ │Tutorial  │
│Tutorial  │ │        │ │        │ │Step      │
└────┬─────┘ └────┬───┘ └────┬───┘ └────┬─────┘
     │            │          │          │
     └────────────┴──────────┴──────────┘
                  │
                  ▼
           ┌──────────────┐
           │ More Steps?  │
           └──────┬───────┘
                  │
         ┌────────┴────────┐
         │                 │
        Yes               No
         │                 │
         ▼                 ▼
    ┌─────────┐     ┌──────────────┐
    │Continue │     │Tutorial      │
    │Tutorial │     │Complete!     │
    └─────────┘     │              │
                    │Transition to │
                    │Normal Mode   │
                    └──────────────┘
```

---

## 5. Game Initialization Sequence

```
User                GamePage            Context/Reducer         GameEngine
 │                      │                      │                     │
 │  Click "Start"       │                      │                     │
 ├─────────────────────>│                      │                     │
 │                      │                      │                     │
 │                      │  dispatch(START_LEVEL)                     │
 │                      ├─────────────────────>│                     │
 │                      │                      │                     │
 │                      │                      │ initializeGame()    │
 │                      │                      ├────────────────────>│
 │                      │                      │                     │
 │                      │                      │    Generate Graph   │
 │                      │                      │<────────────────────┤
 │                      │                      │                     │
 │                      │                      │  Generate CFG Text  │
 │                      │                      │<────────────────────┤
 │                      │                      │                     │
 │                      │                      │   Initialize PDA    │
 │                      │                      │<────────────────────┤
 │                      │                      │                     │
 │                      │   New State Object   │                     │
 │                      │<─────────────────────┤                     │
 │                      │                      │                     │
 │   Display Game UI    │                      │                     │
 │<─────────────────────┤                      │                     │
 │                      │                      │                     │
```

---

## 6. File Structure Tree

```
NP-Complete-Escape-Room/
│
├── public/                      # Static assets
│
├── src/
│   ├── components/
│   │   ├── common/              # Reusable UI components
│   │   │   ├── Button/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Button.module.scss
│   │   │   │   └── index.ts
│   │   │   └── Carousel/
│   │   │       ├── Carousel.tsx
│   │   │       ├── Carousel.module.scss
│   │   │       └── index.ts
│   │   │
│   │   └── game/                # Game-specific components
│   │       ├── ExitList/
│   │       ├── GameStatus/
│   │       ├── GraphVisualization/
│   │       ├── RoomDisplay/
│   │       ├── Timer/
│   │       └── TutorialPanel/
│   │
│   ├── context/                 # State management
│   │   ├── GameContext.tsx      # Context provider
│   │   ├── GameReducer.ts       # State reducer
│   │   └── index.ts
│   │
│   ├── core/                    # Pure TypeScript logic
│   │   ├── CFG.ts               # Context-Free Grammar
│   │   ├── GameEngine.ts        # Game orchestration
│   │   ├── Graph.ts             # Graph generation
│   │   ├── PDA.ts               # Pushdown Automata
│   │   ├── levels.ts            # Level configurations
│   │   ├── tutorialSteps.ts     # Tutorial content
│   │   ├── types.ts             # TypeScript interfaces
│   │   └── index.ts
│   │
│   ├── pages/                   # Page components
│   │   ├── GamePage.tsx
│   │   ├── GamePage.module.scss
│   │   ├── IntroPage.tsx
│   │   └── IntroPage.module.scss
│   │
│   ├── styles/                  # Global styles
│   │   ├── _variables.scss      # SCSS variables
│   │   ├── _mixins.scss         # SCSS mixins
│   │   └── global.scss          # Global styles
│   │
│   ├── App.tsx                  # Root component
│   ├── main.tsx                 # Entry point
│   └── vite-env.d.ts
│
├── docs/                        # Documentation
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── DIAGRAMS.md
│   └── VISUAL_ARCHITECTURE.md (this file)
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 7. Technology Stack Layers

```
┌─────────────────────────────────────────────────────────┐
│                    User Interface                        │
│                  (Browser / DOM)                         │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                   React 18.3.1                           │
│         (Component rendering & lifecycle)                │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│              TypeScript 5.6.3                            │
│            (Type safety & compilation)                   │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                  Vite 6.0.1                              │
│         (Build tool & dev server)                        │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│              SCSS / CSS Modules                          │
│            (Scoped styling)                              │
└─────────────────────────────────────────────────────────┘
```

---

## 8. Data Types & Interfaces

```
┌─────────────────────────────────────────────────────────┐
│                    Core Types                            │
└─────────────────────────────────────────────────────────┘

Room {
  id: number
  description: string
  exits: number[]
  visited: boolean
}

GameState {
  currentRoom: Room | null
  rooms: Room[]
  visitedRooms: Set<number>
  gameStatus: 'intro' | 'idle' | 'tutorial' | 'playing' | 
              'won' | 'lost' | 'level_complete'
  level: LevelConfig
  startTime: number | null
  elapsedTime: number
  isTutorialMode: boolean
  currentTutorialStep: number
  moveHistory: number[]
  hintsRemaining: number
  showHint: boolean
}

LevelConfig {
  level: number
  numRooms: number
  description: string
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert' | 'Master'
}

TutorialStep {
  step: number
  title: string
  explanation: string
  hint?: string
  expectedAction?: number | null
  highlights?: number[]
}
```

---

## Rendering Mermaid Diagrams

The Mermaid diagrams in [`DIAGRAMS.md`](./DIAGRAMS.md) can be viewed using:

### Option 1: GitHub
Simply view the file on GitHub - it has native Mermaid support.

### Option 2: VS Code Extension
Install the "Markdown Preview Mermaid Support" extension:
```
ext install bierner.markdown-mermaid
```

### Option 3: Online Mermaid Editor
Copy the Mermaid code and paste it into:
- https://mermaid.live/
- https://mermaid-js.github.io/mermaid-live-editor/

### Option 4: Mermaid CLI
Install and use the Mermaid CLI to generate images:
```bash
npm install -g @mermaid-js/mermaid-cli
mmdc -i DIAGRAMS.md -o diagrams.png
```

---

## Architecture Principles

### 1. Separation of Concerns
- **Core Logic** (`/src/core`): Pure TypeScript, no React dependencies
- **State Management** (`/src/context`): React Context + useReducer
- **UI Components** (`/src/components`): Presentational components
- **Pages** (`/src/pages`): Page-level orchestration

### 2. Type Safety
- Strict TypeScript mode enabled
- Explicit return types on all functions
- No `any` types (except where absolutely necessary)
- Path aliases for clean imports (@core, @components, etc.)

### 3. Educational Focus
- Extensive inline documentation
- Comments explain *why*, not just *what*
- Academic concepts clearly demonstrated
- Tutorial mode for guided learning

### 4. Accessibility First
- WCAG 2.1 AA compliant
- Full keyboard navigation
- Screen reader optimized
- High contrast colors
- Focus management

### 5. Performance
- Memoization for expensive computations
- Lazy loading for components
- CSS Modules for scoped styling
- Tree shaking eliminates unused code
- Code splitting for optimal bundles

---

## Key Design Patterns Used

1. **Facade Pattern** - GameEngine provides simplified interface to complex subsystems
2. **Reducer Pattern** - Predictable state updates with pure functions
3. **Context Pattern** - Global state without prop drilling
4. **Composition Pattern** - Small, reusable components
5. **Interpreter Pattern** - CFG for procedural content generation
6. **Strategy Pattern** - Different level configurations
7. **Observer Pattern** - React's component re-rendering

---

*For interactive Mermaid diagrams, see [DIAGRAMS.md](./DIAGRAMS.md)*