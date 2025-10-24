"use client";

import { Difficulty } from "@/types/chess";

interface ControlPanelProps {
  onReset: () => void;
  onHint: () => void;
  onShowSolution: () => void;
  onNewPuzzle: () => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onToggleAnalysis: () => void;
  currentDifficulty: Difficulty;
  hintsRemaining: number;
  attempts: number;
  puzzleSolved: boolean;
  showingSolution: boolean;
  analysisMode: boolean;
  isAnalyzing: boolean;
  className?: string;
}

/**
 * Control panel with buttons for puzzle interactions
 */
export default function ControlPanel({
  onReset,
  onHint,
  onShowSolution,
  onNewPuzzle,
  onDifficultyChange,
  onToggleAnalysis,
  currentDifficulty,
  hintsRemaining,
  attempts,
  puzzleSolved,
  showingSolution,
  analysisMode,
  isAnalyzing,
  className = ""
}: ControlPanelProps) {
  const difficulties: Difficulty[] = ["Beginner", "Intermediate", "Advanced", "Expert"];

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 ${className}`}>
      {/* Difficulty selector */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
          Difficulty Level
        </label>
        <div className="grid grid-cols-2 gap-2">
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => onDifficultyChange(diff)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentDifficulty === diff
                  ? diff === "Beginner"
                    ? "bg-green-600 text-white"
                    : diff === "Intermediate"
                    ? "bg-blue-600 text-white"
                    : diff === "Advanced"
                    ? "bg-orange-600 text-white"
                    : "bg-red-600 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div className="space-y-3">
        <button
          onClick={onReset}
          disabled={analysisMode}
          className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
        >
          Reset Position
        </button>

        <button
          onClick={onHint}
          disabled={hintsRemaining <= 0 || showingSolution || puzzleSolved || isAnalyzing || analysisMode}
          className="w-full px-4 py-3 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <span>Get Hint</span>
          <span className="text-xs bg-yellow-800 px-2 py-0.5 rounded">
            {hintsRemaining} left
          </span>
        </button>

        <button
          onClick={onShowSolution}
          disabled={showingSolution || puzzleSolved || analysisMode}
          className="w-full px-4 py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
        >
          Show Solution
        </button>

        <button
          onClick={onToggleAnalysis}
          disabled={!puzzleSolved && !showingSolution}
          className="w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
        >
          {analysisMode ? "Exit Analysis" : "Analysis Board"}
        </button>

        <button
          onClick={onNewPuzzle}
          className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
        >
          New Puzzle
        </button>
      </div>

      {/* Status information */}
      <div className="mt-6 pt-6 border-t dark:border-gray-700 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Attempts:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{attempts}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Status:</span>
          <span className={`font-semibold ${
            puzzleSolved
              ? "text-green-600 dark:text-green-400"
              : showingSolution
              ? "text-orange-600 dark:text-orange-400"
              : analysisMode
              ? "text-purple-600 dark:text-purple-400"
              : "text-gray-900 dark:text-white"
          }`}>
            {puzzleSolved
              ? "Solved!"
              : showingSolution
              ? "Viewing Solution"
              : analysisMode
              ? "Analysis Mode"
              : "In Progress"}
          </span>
        </div>
        {isAnalyzing && (
          <div className="text-sm text-blue-600 dark:text-blue-400 animate-pulse">
            Engine analyzing...
          </div>
        )}
      </div>
    </div>
  );
}
