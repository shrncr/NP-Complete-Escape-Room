# API Reference

Complete API documentation for the NP-Complete Escape Room project.

## Core Classes

### GameEngine

Central orchestrator for game logic.

```typescript
class GameEngine {
  constructor(config: GameConfig)
  
  // Game Lifecycle
  initializeGame(level: LevelConfig): GameState
  resetGame(): void
  
  // Game Actions
  moveToRoom(roomId: string): MoveResult
  getCurrentRoom(): Room
  getAvailableExits(): Exit[]
  
  // Game State
  getGameState(): GameState
  checkWinCondition(): boolean
  checkLoseCondition(): boolean
  
  // Utilities
  getVisitedRooms(): Set<string>
  getRemainingRooms(): number
}
```

#### Methods

##### `initializeGame(level: LevelConfig): GameState`

Initializes a new game with the specified level configuration.

**Parameters:**
- `level: LevelConfig` - Level configuration object

**Returns:** `GameState` - Initial game state

**Example:**
```typescript
const engine = new GameEngine();
const initialState = engine.initializeGame({
  id: 1,
  name: "Tutorial",
  numRooms: 4,
  difficulty: "beginner"
});
```

##### `moveToRoom(roomId: string): MoveResult`

Attempts to move the player to the specified room.

**Parameters:**
- `roomId: string` - Target room identifier

**Returns:** `MoveResult` - Result of the move attempt

**Throws:** `InvalidMoveError` if move is not valid

**Example:**
```typescript
try {
  const result = engine.moveToRoom("room-2");
  if (result.success) {
    console.log(`Moved to ${result.room.description}`);
  }
} catch (error) {
  console.error("Invalid move:", error.message);
}
```

---

### Graph

Manages room connectivity and Hamiltonian path generation.

```typescript
class Graph {
  constructor(numRooms: number)
  
  // Graph Construction
  generateHamiltonianPath(): string[]
  addRandomEdges(density: number): void
  
  // Graph Queries
  getNeighbors(roomId: string): string[]
  hasEdge(from: string, to: string): boolean
  isVisited(roomId: string): boolean
  
  // Graph Modification
  markVisited(roomId: string): void
  lockRoom(roomId: string): void
  
  // Utilities
  getAdjacencyList(): Map<string, string[]>
  getRoomCount(): number
}
```

#### Methods

##### `generateHamiltonianPath(): string[]`

Generates a guaranteed Hamiltonian path through all rooms.

**Returns:** `string[]` - Array of room IDs forming the path

**Algorithm:** Modified Depth-First Search with backtracking

**Time Complexity:** O(n²) average case

**Example:**
```typescript
const graph = new Graph(6);
const path = graph.generateHamiltonianPath();
// Returns: ["room-0", "room-1", "room-2", "room-3", "room-4", "room-5"]
```

##### `addRandomEdges(density: number): void`

Adds random edges to increase graph complexity.

**Parameters:**
- `density: number` - Edge density (0.0 to 1.0)

**Side Effects:** Modifies graph structure

**Example:**
```typescript
graph.addRandomEdges(0.3); // Add edges with 30% density
```

---

### CFG (Context-Free Grammar)

Generates procedural room descriptions.

```typescript
class CFG {
  constructor(grammar: GrammarRules)
  
  // Generation
  generate(startSymbol?: string): string
  generateMultiple(count: number): string[]
  
  // Grammar Management
  addRule(symbol: string, productions: string[]): void
  removeRule(symbol: string): void
  getRules(): GrammarRules
  
  // Utilities
  validate(): boolean
  getSymbols(): string[]
}
```

#### Methods

##### `generate(startSymbol?: string): string`

Generates a string from the grammar.

**Parameters:**
- `startSymbol?: string` - Starting symbol (default: "S")

**Returns:** `string` - Generated description

**Example:**
```typescript
const cfg = new CFG({
  S: ["<setting> <feature> <atmosphere>"],
  setting: ["ancient", "mysterious", "forgotten"],
  feature: ["chamber", "corridor", "vault"],
  atmosphere: ["dimly lit", "echoing", "silent"]
});

const description = cfg.generate();
// Possible output: "ancient chamber dimly lit"
```

---

### PDA (Pushdown Automata)

Tracks game state transitions.

```typescript
class PDA {
  constructor(config: PDAConfig)
  
  // Stack Operations
  push(state: string): void
  pop(): string | undefined
  peek(): string | undefined
  
  // State Management
  transition(input: string): boolean
  getCurrentState(): string
  getStack(): string[]
  
  // Validation
  isAccepting(): boolean
  canTransition(input: string): boolean
}
```

#### Methods

##### `transition(input: string): boolean`

Attempts a state transition based on input.

**Parameters:**
- `input: string` - Input symbol

**Returns:** `boolean` - Whether transition was successful

**Example:**
```typescript
const pda = new PDA({ initialState: "q0" });
const success = pda.transition("move-to-room-1");
if (success) {
  console.log("Transition successful");
}
```

---

## React Context

### GameContext

Global game state management.

```typescript
interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  
  // Convenience Methods
  initializeGame: (level: LevelConfig) => void;
  moveToRoom: (roomId: string) => void;
  resetGame: () => void;
  updateTimer: (time: number) => void;
}
```

#### Usage

```typescript
import { useGameContext } from '@/context';

function MyComponent() {
  const { state, moveToRoom } = useGameContext();
  
  return (
    <div>
      <p>Current Room: {state.currentRoom.description}</p>
      <button onClick={() => moveToRoom("room-2")}>
        Move to Room 2
      </button>
    </div>
  );
}
```

---

## Types

### Core Types

```typescript
interface Room {
  id: string;
  description: string;
  exits: Exit[];
  visited: boolean;
  locked: boolean;
}

interface Exit {
  roomId: string;
  direction: string;
  available: boolean;
}

interface GameState {
  currentRoom: Room;
  visitedRooms: Set<string>;
  gameStatus: GameStatus;
  level: LevelConfig;
  timer: number;
  moveHistory: string[];
}

type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

interface LevelConfig {
  id: number;
  name: string;
  numRooms: number;
  difficulty: Difficulty;
  description: string;
  edgeDensity: number;
}

type Difficulty = 'tutorial' | 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'master';
```

### Action Types

```typescript
type GameAction =
  | { type: 'INITIALIZE_GAME'; payload: LevelConfig }
  | { type: 'MOVE_TO_ROOM'; payload: string }
  | { type: 'UPDATE_TIMER'; payload: number }
  | { type: 'RESET_GAME' }
  | { type: 'SET_GAME_STATUS'; payload: GameStatus }
  | { type: 'MARK_ROOM_VISITED'; payload: string };
```

---

## Component Props

### Button

```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}
```

### RoomDisplay

```typescript
interface RoomDisplayProps {
  room: Room;
  visitedCount: number;
  totalRooms: number;
  className?: string;
}
```

### ExitList

```typescript
interface ExitListProps {
  exits: Exit[];
  onExitClick: (roomId: string) => void;
  disabled?: boolean;
}
```

### Timer

```typescript
interface TimerProps {
  time: number;
  isRunning: boolean;
  onTick?: (time: number) => void;
  format?: 'mm:ss' | 'hh:mm:ss';
}
```

### GameStatus

```typescript
interface GameStatusProps {
  level: LevelConfig;
  visitedRooms: number;
  totalRooms: number;
  gameStatus: GameStatus;
  timer: number;
}
```

### GraphVisualization

```typescript
interface GraphVisualizationProps {
  graph: Graph;
  currentRoom: string;
  visitedRooms: Set<string>;
  width?: number;
  height?: number;
}
```

---

## Hooks

### useGameContext

Access game state and actions.

```typescript
function useGameContext(): GameContextValue
```

**Example:**
```typescript
const { state, moveToRoom, resetGame } = useGameContext();
```

### useTimer

Manage timer state.

```typescript
function useTimer(initialTime?: number): {
  time: number;
  isRunning: boolean;
  start: () => void;
  pause: () => void;
  reset: () => void;
}
```

**Example:**
```typescript
const { time, isRunning, start, pause, reset } = useTimer(0);
```

---

## Utilities

### Level Configuration

```typescript
// Available in src/core/levels.ts
export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    name: "Tutorial",
    numRooms: 4,
    difficulty: "tutorial",
    description: "Learn the basics",
    edgeDensity: 0.2
  },
  // ... more levels
];

export function getLevelById(id: number): LevelConfig | undefined;
export function getNextLevel(currentId: number): LevelConfig | undefined;
```

### Tutorial Steps

```typescript
// Available in src/core/tutorialSteps.ts
export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 1,
    title: "Welcome",
    content: "Learn about the game...",
    image: "/tutorial/step1.png"
  },
  // ... more steps
];
```

---

## Error Handling

### Custom Errors

```typescript
class InvalidMoveError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidMoveError';
  }
}

class GameNotInitializedError extends Error {
  constructor() {
    super('Game must be initialized before playing');
    this.name = 'GameNotInitializedError';
  }
}
```

### Error Handling Example

```typescript
try {
  engine.moveToRoom("invalid-room");
} catch (error) {
  if (error instanceof InvalidMoveError) {
    console.error("Invalid move:", error.message);
  } else {
    console.error("Unexpected error:", error);
  }
}
```

---

## Events

### Custom Events

```typescript
// Game events dispatched via window
window.addEventListener('game:initialized', (event: CustomEvent) => {
  console.log('Game initialized:', event.detail);
});

window.addEventListener('game:won', (event: CustomEvent) => {
  console.log('Game won!', event.detail);
});

window.addEventListener('game:lost', (event: CustomEvent) => {
  console.log('Game lost!', event.detail);
});
```

---

## Configuration

### Vite Config

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      '@components': '/src/components',
      '@core': '/src/core',
      '@context': '/src/context'
    }
  }
});
```

### TypeScript Config

```typescript
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "strict": true,
    "jsx": "react-jsx"
  }
}
```

---

## Performance

### Optimization Tips

```typescript
// Memoize expensive computations
const memoizedPath = useMemo(
  () => graph.generateHamiltonianPath(),
  [graph]
);

// Debounce frequent updates
const debouncedUpdate = useMemo(
  () => debounce(updateTimer, 100),
  []
);

// Lazy load components
const GraphVisualization = lazy(() => 
  import('@/components/game/GraphVisualization')
);
```

---

## Testing

### Test Utilities

```typescript
// Test helpers available in src/test/utils.ts
export function createMockGameState(overrides?: Partial<GameState>): GameState;
export function createMockRoom(overrides?: Partial<Room>): Room;
export function renderWithContext(component: React.ReactElement): RenderResult;
```

**Example:**
```typescript
import { renderWithContext, createMockGameState } from '@/test/utils';

test('renders room display', () => {
  const state = createMockGameState({
    currentRoom: createMockRoom({ description: "Test Room" })
  });
  
  const { getByText } = renderWithContext(
    <RoomDisplay room={state.currentRoom} />
  );
  
  expect(getByText("Test Room")).toBeInTheDocument();
});