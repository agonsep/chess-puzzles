"use client";

import { PuzzleStatistics } from "@/types/chess";

interface StatisticsProps {
  statistics: PuzzleStatistics;
  className?: string;
}

/**
 * Statistics dashboard showing user progress and achievements
 */
export default function Statistics({ statistics, className = "" }: StatisticsProps) {
  const formatTime = (seconds: number): string => {
    if (seconds < 60) return `${Math.round(seconds)}s`;
    const minutes = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${minutes}m ${secs}s`;
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 ${className}`}>
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Your Statistics
      </h2>

      {/* Main stats grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
            {statistics.totalSolved}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Puzzles Solved
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <div className="text-3xl font-bold text-green-600 dark:text-green-400">
            {statistics.currentStreak}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Day Streak
          </div>
        </div>

        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
          <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
            {statistics.accuracy.toFixed(0)}%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Accuracy
          </div>
        </div>

        <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
          <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
            {formatTime(statistics.averageSolveTime)}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Avg. Time
          </div>
        </div>
      </div>

      {/* By difficulty breakdown */}
      <div className="border-t dark:border-gray-700 pt-4">
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
          By Difficulty
        </h3>
        <div className="space-y-2">
          {Object.entries(statistics.byDifficulty).map(([difficulty, count]) => (
            <div key={difficulty} className="flex justify-between items-center">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {difficulty}
              </span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      difficulty === "Beginner"
                        ? "bg-green-500"
                        : difficulty === "Intermediate"
                        ? "bg-blue-500"
                        : difficulty === "Advanced"
                        ? "bg-orange-500"
                        : "bg-red-500"
                    }`}
                    style={{
                      width: `${statistics.totalSolved > 0 ? (count / statistics.totalSolved) * 100 : 0}%`
                    }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 dark:text-white w-8 text-right">
                  {count}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional stats */}
      <div className="border-t dark:border-gray-700 pt-4 mt-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Hints Used</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {statistics.hintsUsed}
          </span>
        </div>
        {statistics.lastSolvedDate && (
          <div className="flex justify-between text-sm mt-2">
            <span className="text-gray-600 dark:text-gray-400">Last Solved</span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {statistics.lastSolvedDate}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
