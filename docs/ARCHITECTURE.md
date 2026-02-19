# Architecture Overview

## System Design

The NP-Complete Escape Room follows a **layered architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────┐
│           Presentation Layer            │
│    (React Components + Pages)           │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│         State Management Layer          │
│    (Context API + useReducer)           │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│          Business Logic Layer           │
│    (GameEngine + Core Algorithms)       │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│         Data Structures Layer           │
│    (Graph, PDA, CFG, Types)             │
└─────────────────────────────────────────┘
```

## Core Components

### 1. Game Engine (`/src/core/GameEngine.ts`)
**Responsibility**: Orchestrates game logic and coordinates subsystems

**Key Methods**:
- `initializeGame(level)`: Sets up new game with specified difficulty
- `moveToRoom(roomId)`: Handles player movement and state transitions
- `checkWinCondition()`: Validates game completion
- `getGameState()`: Returns current game snapshot

**Design Pattern**: Facade Pattern - provides simplified interface to complex subsystems

### 2. Graph System (`/src/core/Graph.ts`)
**Responsibility**: Manages room connectivity and Hamiltonian path generation

**Key Features**:
- Guaranteed Hamiltonian path generation
- Random edge addition for complexity
- One-way traversal enforcement
- Adjacency list representation

**Algorithm**: Modified DFS for Hamiltonian path construction

### 3. Context-Free Grammar (`/src/core/CFG.ts`)
**Responsibility**: Generates unique room descriptions

**Grammar Structure**:
```
Room → Setting + Feature + Atmosphere
Setting → "ancient" | "mysterious" | "forgotten"
Feature → "chamber" | "corridor" | "vault"
Atmosphere → "dimly lit" | "echoing" | "silent"
```

**Design Pattern**: Interpreter Pattern

### 4. Pushdown Automata (`/src/core/PDA.ts`)
**Responsibility**: Tracks player state and move history

**State Transitions**:
```
(currentRoom, move, stack) → (nextRoom, updatedStack)
```

**Stack Operations**:
- Push: Record room visit
- Pop: Backtrack (not used in current implementation)
- Peek: Check last visited room

## State Management

### Context Architecture

```typescript
GameContext
├── state: GameState
│   ├── currentRoom: Room
│   ├── visitedRooms: Set<string>
│   ├── gameStatus: 'playing' | 'won' | 'lost'
│   ├── level: LevelConfig
│   └── timer: number
└── dispatch: (action: GameAction) => void
```

### Action Types

```typescript
type GameAction =
  | { type: 'INITIALIZE_GAME'; payload: LevelConfig }
  | { type: 'MOVE_TO_ROOM'; payload: string }
  | { type: 'UPDATE_TIMER'; payload: number }
  | { type: 'RESET_GAME' }
  | { type: 'SET_GAME_STATUS'; payload: GameStatus }
```

## Component Hierarchy

```
App
├── IntroPage
│   └── Button (Start Game)
└── GamePage
    ├── Timer
    ├── GameStatus
    │   ├── Level Display
    │   └── Progress Indicator
    ├── RoomDisplay
    │   ├── Room Description
    │   └── Room Metadata
    ├── ExitList
    │   └── Button[] (Available Exits)
    ├── GraphVisualization
    │   └── SVG Graph Rendering
    └── TutorialPanel
        └── Carousel (Tutorial Steps)
```

## Data Flow

### Game Initialization
```
User clicks "Start" 
  → dispatch(INITIALIZE_GAME)
  → GameEngine.initializeGame()
  → Graph generates Hamiltonian path
  → CFG generates room descriptions
  → PDA initializes stack
  → State updated with initial room
  → UI renders
```

### Player Movement
```
User clicks exit button
  → dispatch(MOVE_TO_ROOM)
  → GameEngine.moveToRoom()
  → PDA records transition
  → Graph marks room as visited
  → Check win/loss conditions
  → State updated
  → UI re-renders
```

## Performance Considerations

### Optimization Strategies

1. **Memoization**: Room descriptions cached after generation
2. **Lazy Loading**: Components loaded on-demand
3. **Virtual DOM**: React's reconciliation minimizes DOM updates
4. **CSS Modules**: Scoped styles prevent cascade overhead

### Complexity Analysis

- **Graph Generation**: O(n²) where n = number of rooms
- **Hamiltonian Path**: O(n!) worst case, O(n) average with heuristics
- **Room Description**: O(1) with memoization
- **State Updates**: O(1) with reducer pattern

## Extensibility Points

### Adding New Features

1. **New Level Types**: Extend `levels.ts` configuration
2. **Custom Room Generators**: Implement `RoomGenerator` interface
3. **Alternative Algorithms**: Swap `Graph` implementation
4. **New UI Components**: Add to `/components` with proper typing

### Plugin Architecture (Future)

```typescript
interface GamePlugin {
  name: string;
  initialize(engine: GameEngine): void;
  onMove?(from: Room, to: Room): void;
  onWin?(): void;
  onLose?(): void;
}
```

## Testing Strategy

### Unit Tests
- Core algorithms (Graph, PDA, CFG)
- Pure utility functions
- Reducer logic

### Integration Tests
- GameEngine coordination
- Context provider behavior
- Component interactions

### E2E Tests
- Complete game flows
- Win/loss scenarios
- Level progression

## Security Considerations

1. **Input Validation**: All user actions validated before state updates
2. **State Immutability**: Reducer ensures no direct state mutation
3. **Type Safety**: TypeScript prevents runtime type errors
4. **XSS Prevention**: React escapes all rendered content

## Accessibility Architecture

### WCAG 2.1 AA Compliance

- **Semantic HTML**: Proper heading hierarchy, landmarks
- **Keyboard Navigation**: Full keyboard support, focus management
- **ARIA Labels**: Screen reader announcements for dynamic content
- **Color Contrast**: 4.5:1 minimum ratio
- **Focus Indicators**: Visible focus states on all interactive elements

### Assistive Technology Support

```typescript
// Example: Announcing room changes
useEffect(() => {
  if (currentRoom) {
    announceToScreenReader(`Entered ${currentRoom.description}`);
  }
}, [currentRoom]);
```

## Deployment Architecture

### Build Process
```
Source Code
  → TypeScript Compilation
  → SCSS Processing
  → Tree Shaking
  → Code Splitting
  → Minification
  → Production Bundle
```

### Hosting Recommendations
- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **CDN**: CloudFlare for global distribution
- **Caching**: Aggressive caching for static assets

## Future Enhancements

1. **Multiplayer Mode**: WebSocket-based real-time gameplay
2. **Leaderboards**: Backend integration for score tracking
3. **Custom Level Editor**: Visual graph editor for creating levels
4. **Achievements System**: Unlock badges for completing challenges
5. **Difficulty Modifiers**: Time limits, limited moves, fog of war