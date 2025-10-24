import { PuzzleStatistics } from "@/types/chess";

const STORAGE_KEYS = {
  STATISTICS: "chess-puzzle-statistics",
  SOLVED_PUZZLES: "chess-puzzle-solved",
  THEME: "chess-puzzle-theme"
};

/**
 * Get statistics from localStorage
 */
export function getStatistics(): PuzzleStatistics {
  if (typeof window === "undefined") {
    return getDefaultStatistics();
  }

  const stored = localStorage.getItem(STORAGE_KEYS.STATISTICS);
  if (!stored) {
    return getDefaultStatistics();
  }

  try {
    return JSON.parse(stored);
  } catch {
    return getDefaultStatistics();
  }
}

/**
 * Save statistics to localStorage
 */
export function saveStatistics(stats: PuzzleStatistics): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.STATISTICS, JSON.stringify(stats));
}

/**
 * Update statistics after solving a puzzle
 */
export function updateStatisticsOnSolve(
  difficulty: string,
  solveTime: number,
  hintsUsed: number
): PuzzleStatistics {
  const stats = getStatistics();

  // Update total solved
  stats.totalSolved += 1;

  // Update by difficulty
  if (difficulty in stats.byDifficulty) {
    stats.byDifficulty[difficulty as keyof typeof stats.byDifficulty] += 1;
  }

  // Update average solve time
  const totalTime = stats.averageSolveTime * (stats.totalSolved - 1) + solveTime;
  stats.averageSolveTime = totalTime / stats.totalSolved;

  // Update hints used
  stats.hintsUsed += hintsUsed;

  // Update streak
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  if (stats.lastSolvedDate === yesterday || stats.lastSolvedDate === null) {
    stats.currentStreak += 1;
  } else if (stats.lastSolvedDate !== today) {
    stats.currentStreak = 1;
  }

  stats.lastSolvedDate = today;

  // Recalculate accuracy (simplified - assumes attempts tracked elsewhere)
  // For now, we'll keep accuracy as is or set to 100 for solved puzzles
  if (stats.totalSolved === 1) {
    stats.accuracy = 100;
  }

  saveStatistics(stats);
  return stats;
}

/**
 * Get default statistics
 */
function getDefaultStatistics(): PuzzleStatistics {
  return {
    totalSolved: 0,
    byDifficulty: {
      Beginner: 0,
      Intermediate: 0,
      Advanced: 0,
      Expert: 0
    },
    accuracy: 0,
    averageSolveTime: 0,
    currentStreak: 0,
    lastSolvedDate: null,
    hintsUsed: 0
  };
}

/**
 * Get list of solved puzzle IDs
 */
export function getSolvedPuzzles(): Set<string> {
  if (typeof window === "undefined") return new Set();

  const stored = localStorage.getItem(STORAGE_KEYS.SOLVED_PUZZLES);
  if (!stored) return new Set();

  try {
    return new Set(JSON.parse(stored));
  } catch {
    return new Set();
  }
}

/**
 * Mark a puzzle as solved
 */
export function markPuzzleSolved(puzzleId: string): void {
  if (typeof window === "undefined") return;

  const solved = getSolvedPuzzles();
  solved.add(puzzleId);
  localStorage.setItem(STORAGE_KEYS.SOLVED_PUZZLES, JSON.stringify(Array.from(solved)));
}

/**
 * Check if a puzzle is solved
 */
export function isPuzzleSolved(puzzleId: string): boolean {
  const solved = getSolvedPuzzles();
  return solved.has(puzzleId);
}

/**
 * Get theme preference
 */
export function getThemePreference(): "light" | "dark" {
  if (typeof window === "undefined") return "light";

  const stored = localStorage.getItem(STORAGE_KEYS.THEME);
  if (stored === "dark" || stored === "light") {
    return stored;
  }

  // Check system preference
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
}

/**
 * Save theme preference
 */
export function saveThemePreference(theme: "light" | "dark"): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

/**
 * Reset all statistics
 */
export function resetStatistics(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.STATISTICS);
  localStorage.removeItem(STORAGE_KEYS.SOLVED_PUZZLES);
}
