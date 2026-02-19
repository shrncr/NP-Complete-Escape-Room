/**
 * Core type definitions for the NP-Complete Escape Room game
 * 
 * This file defines all the TypeScript interfaces and types used throughout
 * the application, ensuring type safety and self-documenting code.
 */

/**
 * Represents a single room in the escape room game
 */
export interface Room {
  /** Unique identifier for the room */
  id: number;
  /** Procedurally generated description from CFG */
  description: string;
  /** Whether the player has visited this room */
  visited: boolean;
}

/**
 * Game status enumeration
 */
export type GameStatus = 'intro' | 'idle' | 'tutorial' | 'playing' | 'won' | 'lost' | 'level_complete';

/**
 * Level configuration
 */
export interface Level {
  /** Level number */
  number: number;
  /** Number of rooms in this level */
  numRooms: number;
  /** Level name */
  name: string;
  /** Level description */
  description: string;
}

/**
 * Tutorial step structure
 */
export interface TutorialStep {
  /** Step number */
  step: number;
  /** Title of the tutorial step */
  title: string;
  /** Explanation text */
  explanation: string;
  /** Optional hint for this step */
  hint?: string;
  /** Expected action (room to move to, or null for informational) */
  expectedAction?: number | null;
  /** Highlight elements (room IDs to highlight) */
  highlights?: number[];
}

/**
 * Complete game state structure
 * This represents all the data needed to render the game UI
 */
export interface GameState {
  /** Current room the player is in */
  currentRoom: number;
  /** Map of all rooms in the game */
  rooms: Map<number, Room>;
  /** Adjacency list representing room connections */
  edges: Map<number, number[]>;
  /** Set of room IDs the player has visited */
  visited: Set<number>;
  /** PDA stack tracking move history */
  pdaStack: string[];
  /** Current status of the game */
  gameStatus: GameStatus;
  /** The guaranteed Hamiltonian path (solution) */
  solutionPath: number[];
  /** Current level */
  currentLevel: number;
  /** Time elapsed in seconds for current level */
  timeElapsed: number;
  /** Best times for each level */
  bestTimes: Record<number, number>;
  /** Tutorial mode active */
  isTutorialMode: boolean;
  /** Current tutorial step */
  currentTutorialStep: number;
  /** Move history for undo feature */
  moveHistory: number[];
  /** Available hints remaining */
  hintsRemaining: number;
  /** Show hint flag */
  showHint: boolean;
}

/**
 * Action types for the game reducer
 * Following Redux-style action pattern for predictable state updates
 */
export type GameAction =
  | { type: 'START_INTRO' }
  | { type: 'START_TUTORIAL' }
  | { type: 'START_LEVEL'; payload: { level: number; isTutorial?: boolean; resetTimer?: boolean } }
  | { type: 'MOVE_TO_ROOM'; payload: { roomId: number } }
  | { type: 'UNDO_MOVE' }
  | { type: 'RESET_GAME' }
  | { type: 'UPDATE_PDA_STACK'; payload: { move: string } }
  | { type: 'TICK_TIMER' }
  | { type: 'COMPLETE_LEVEL' }
  | { type: 'NEXT_LEVEL' }
  | { type: 'NEXT_TUTORIAL_STEP' }
  | { type: 'USE_HINT' }
  | { type: 'HIDE_HINT' };

/**
 * CFG production rule structure
 */
export interface CFGRule {
  symbol: string;
  productions: string[];
}

/**
 * Graph generation configuration
 */
export interface GraphConfig {
  numRooms: number;
  randomEdgeProbability?: number; // Default: 0.3 (30%)
}