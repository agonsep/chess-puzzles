"use client";

import { StockfishEvaluation } from "@/types/chess";

interface EvaluationBarProps {
  evaluation: StockfishEvaluation | null;
  className?: string;
}

/**
 * Visual evaluation bar showing position advantage
 * Positive scores favor White, negative favor Black
 */
export default function EvaluationBar({ evaluation, className = "" }: EvaluationBarProps) {
  // Calculate percentage for the bar (clamped between 0-100)
  const getPercentage = (): number => {
    if (!evaluation) return 50; // Neutral position

    if (evaluation.mate !== undefined) {
      // Mate detected
      return evaluation.mate > 0 ? 100 : 0;
    }

    // Convert centipawns to percentage
    // Score range: -1000 to +1000 maps to 0% to 100%
    const clampedScore = Math.max(-1000, Math.min(1000, evaluation.score));
    return ((clampedScore + 1000) / 2000) * 100;
  };

  const getDisplayText = (): string => {
    if (!evaluation) return "0.0";

    if (evaluation.mate !== undefined) {
      return `M${Math.abs(evaluation.mate)}`;
    }

    // Convert centipawns to pawns
    return (evaluation.score / 100).toFixed(1);
  };

  const percentage = getPercentage();
  const displayText = getDisplayText();
  const isMate = evaluation?.mate !== undefined;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative w-8 h-64 bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-700">
        {/* White advantage (top) */}
        <div
          className="absolute top-0 left-0 right-0 bg-white transition-all duration-300"
          style={{ height: `${100 - percentage}%` }}
        />

        {/* Black advantage (bottom) */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-gray-900 transition-all duration-300"
          style={{ height: `${percentage}%` }}
        />

        {/* Center line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-500 transform -translate-y-1/2" />
      </div>

      {/* Evaluation text */}
      <div className="mt-2 text-center">
        <div className={`text-sm font-bold ${
          isMate
            ? (evaluation.mate! > 0 ? "text-green-600" : "text-red-600")
            : (evaluation && evaluation.score > 0 ? "text-green-600" : evaluation && evaluation.score < 0 ? "text-red-600" : "text-gray-600")
        }`}>
          {displayText}
        </div>
        {evaluation && (
          <div className="text-xs text-gray-500 mt-1">
            d{evaluation.depth}
          </div>
        )}
      </div>
    </div>
  );
}
