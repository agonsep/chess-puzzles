/**
 * TypeScript types and interfaces for the Chess Puzzle application
 */

export type Difficulty = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export type PuzzleTheme =
  | "Fork"
  | "Pin"
  | "Skewer"
  | "Discovered Attack"
  | "Mate in 2"
  | "Mate in 3"
  | "Material Gain"
  | "Deflection"
  | "Sacrifice"
  | "Endgame"
  | "Opening Trap";

export interface ChessPuzzle {
  id: string;
  fen: string; // Position in FEN notation
  moves: string[]; // Solution moves in UCI notation (e.g., "e2e4")
  difficulty: Difficulty;
  theme: PuzzleTheme;
  explanation: string;
  rating: number; // Puzzle rating (e.g., 1200-2800)
  toMove: "w" | "b"; // Whose turn to move
  objective: string; // e.g., "White to move and win material"
}

export interface PuzzleStatistics {
  totalSolved: number;
  byDifficulty: {
    Beginner: number;
    Intermediate: number;
    Advanced: number;
    Expert: number;
  };
  accuracy: number; // Percentage
  averageSolveTime: number; // In seconds
  currentStreak: number;
  lastSolvedDate: string | null;
  hintsUsed: number;
}

export interface StockfishEvaluation {
  score: number; // In centipawns (positive = white advantage)
  mate?: number; // Mate in X moves (positive for white, negative for black)
  depth: number;
  bestMove?: string; // Best move in UCI notation
  pv?: string[]; // Principal variation
}

export interface HintMove {
  move: string; // Move in UCI notation
  san: string; // Move in Standard Algebraic Notation
  evaluation: number; // Position evaluation after this move
}

export interface GameState {
  currentPuzzle: ChessPuzzle | null;
  position: string; // Current FEN
  moveHistory: string[]; // Moves made so far
  puzzleSolved: boolean;
  showingSolution: boolean;
  hintsRemaining: number;
  attempts: number;
  startTime: number | null;
  analysisMode: boolean;
}
