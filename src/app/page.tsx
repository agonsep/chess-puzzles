"use client";

import { useState, useEffect, useCallback } from "react";
import { Chess } from "chess.js";
import ChessBoardComponent from "@/components/ChessBoard/ChessBoardComponent";
import EvaluationBar from "@/components/EvaluationBar/EvaluationBar";
import ControlPanel from "@/components/ControlPanel/ControlPanel";
import Statistics from "@/components/Statistics/Statistics";
import { useStockfish } from "@/hooks/useStockfish";
import { getPuzzleOfTheDay, getPuzzlesByDifficulty } from "@/data/puzzles";
import { getStatistics, updateStatisticsOnSolve, markPuzzleSolved } from "@/utils/storage";
import { ChessPuzzle, Difficulty, GameState, HintMove } from "@/types/chess";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    currentPuzzle: null,
    position: "start", // Use 'start' instead of empty string
    moveHistory: [],
    puzzleSolved: false,
    showingSolution: false,
    hintsRemaining: 3,
    attempts: 0,
    startTime: null,
    analysisMode: false
  });

  const [currentDifficulty, setCurrentDifficulty] = useState<Difficulty>("Beginner");
  const [statistics, setStatistics] = useState(getStatistics());
  const [hintMoves, setHintMoves] = useState<HintMove[]>([]);
  const [showHints, setShowHints] = useState(false);
  const [feedback, setFeedback] = useState<string>("");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const { isReady, isAnalyzing, evaluation, analyzePosition, getHints, isGoodMove } = useStockfish();

  // Load puzzle of the day on mount
  useEffect(() => {
    loadNewPuzzle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update evaluation when position changes
  useEffect(() => {
    if (isReady && gameState.position && !gameState.puzzleSolved) {
      analyzePosition(gameState.position, 15);
    }
  }, [gameState.position, isReady, gameState.puzzleSolved, analyzePosition]);

  // Apply theme
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const loadNewPuzzle = useCallback(() => {
    const puzzle = getPuzzleOfTheDay();
    setGameState({
      currentPuzzle: puzzle,
      position: puzzle.fen,
      moveHistory: [],
      puzzleSolved: false,
      showingSolution: false,
      hintsRemaining: 3,
      attempts: 0,
      startTime: Date.now(),
      analysisMode: false
    });
    setHintMoves([]);
    setShowHints(false);
    setFeedback("");
  }, []);

  const loadPuzzleByDifficulty = useCallback((difficulty: Difficulty) => {
    const puzzles = getPuzzlesByDifficulty(difficulty);
    if (puzzles.length === 0) return;

    const randomPuzzle = puzzles[Math.floor(Math.random() * puzzles.length)];
    setGameState({
      currentPuzzle: randomPuzzle,
      position: randomPuzzle.fen,
      moveHistory: [],
      puzzleSolved: false,
      showingSolution: false,
      hintsRemaining: 3,
      attempts: 0,
      startTime: Date.now(),
      analysisMode: false
    });
    setHintMoves([]);
    setShowHints(false);
    setFeedback("");
  }, []);

  const handleMove = useCallback(async (move: { from: string; to: string; promotion?: string }) => {
    if (gameState.puzzleSolved || gameState.showingSolution || gameState.analysisMode) {
      return;
    }

    const { currentPuzzle, position, moveHistory, attempts } = gameState;
    if (!currentPuzzle) return;

    const chess = new Chess(position);
    const uciMove = `${move.from}${move.to}${move.promotion || ""}`;

    try {
      // Make the move
      chess.move(move);

      const newHistory = [...moveHistory, uciMove];
      const expectedMove = currentPuzzle.moves[newHistory.length - 1];

      // Check if move is correct or acceptable
      const isCorrect = uciMove === expectedMove;
      const isAcceptable = !isCorrect && await isGoodMove(position, uciMove);

      if (isCorrect || isAcceptable) {
        // Correct move!
        setFeedback(isCorrect ? "Correct! Great move!" : "Good alternative move!");

        // Check if puzzle is complete
        if (newHistory.length >= currentPuzzle.moves.length) {
          // Puzzle solved!
          const solveTime = gameState.startTime ? (Date.now() - gameState.startTime) / 1000 : 0;
          const hintsUsed = 3 - gameState.hintsRemaining;

          setGameState(prev => ({
            ...prev,
            position: chess.fen(),
            moveHistory: newHistory,
            puzzleSolved: true,
            attempts: attempts + 1
          }));

          setFeedback(`🎉 Puzzle solved! Time: ${solveTime.toFixed(1)}s`);

          // Update statistics
          const newStats = updateStatisticsOnSolve(
            currentPuzzle.difficulty,
            solveTime,
            hintsUsed
          );
          markPuzzleSolved(currentPuzzle.id);
          setStatistics(newStats);
        } else {
          // Make opponent's response move
          const opponentMove = currentPuzzle.moves[newHistory.length];
          if (opponentMove) {
            setTimeout(() => {
              const opponentChess = new Chess(chess.fen());
              opponentChess.move({
                from: opponentMove.substring(0, 2),
                to: opponentMove.substring(2, 4),
                promotion: opponentMove.length > 4 ? opponentMove[4] : undefined
              });

              setGameState(prev => ({
                ...prev,
                position: opponentChess.fen(),
                moveHistory: [...newHistory, opponentMove],
                attempts: attempts + 1
              }));
            }, 500);

            setGameState(prev => ({
              ...prev,
              position: chess.fen(),
              moveHistory: newHistory,
              attempts: attempts + 1
            }));
          }
        }
      } else {
        // Incorrect move
        setFeedback("Not quite! Try again.");
        setGameState(prev => ({
          ...prev,
          attempts: attempts + 1
        }));

        // Reset position after a delay
        setTimeout(() => {
          setGameState(prev => ({
            ...prev,
            position: currentPuzzle.fen,
            moveHistory: []
          }));
          setFeedback("");
        }, 1500);
      }
    } catch (e) {
      console.error("Invalid move", e);
    }
  }, [gameState, isGoodMove]);

  const handleReset = useCallback(() => {
    if (gameState.currentPuzzle) {
      setGameState(prev => ({
        ...prev,
        position: prev.currentPuzzle!.fen,
        moveHistory: [],
        attempts: 0
      }));
      setFeedback("");
      setShowHints(false);
    }
  }, [gameState.currentPuzzle]);

  const handleHint = useCallback(async () => {
    if (gameState.hintsRemaining <= 0 || !gameState.currentPuzzle || !isReady) return;

    setShowHints(true);
    const hints = await getHints(gameState.position, 3);
    setHintMoves(hints);

    setGameState(prev => ({
      ...prev,
      hintsRemaining: prev.hintsRemaining - 1
    }));

    setFeedback("💡 Hint: Consider these candidate moves");
  }, [gameState, getHints, isReady]);

  const handleShowSolution = useCallback(() => {
    if (!gameState.currentPuzzle) return;

    setGameState(prev => ({
      ...prev,
      showingSolution: true
    }));

    setFeedback(`Solution: ${gameState.currentPuzzle.explanation}`);

    // Play through the solution moves
    const playMoves = async () => {
      const chess = new Chess(gameState.currentPuzzle!.fen);
      const moves = gameState.currentPuzzle!.moves;

      for (let i = 0; i < moves.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 1000)); // Delay between moves

        const moveUci = moves[i];
        try {
          const move = chess.move({
            from: moveUci.substring(0, 2),
            to: moveUci.substring(2, 4),
            promotion: moveUci.length > 4 ? (moveUci[4] as any) : undefined
          });

          if (move) {
            setGameState(prev => ({
              ...prev,
              position: chess.fen(),
              moveHistory: moves.slice(0, i + 1)
            }));
          }
        } catch (error) {
          console.error("Error playing move:", moveUci, error);
          break;
        }
      }
    };

    playMoves();
  }, [gameState.currentPuzzle]);

  const handleNewPuzzle = useCallback(() => {
    loadPuzzleByDifficulty(currentDifficulty);
  }, [currentDifficulty, loadPuzzleByDifficulty]);

  const handleDifficultyChange = useCallback((difficulty: Difficulty) => {
    setCurrentDifficulty(difficulty);
    loadPuzzleByDifficulty(difficulty);
  }, [loadPuzzleByDifficulty]);

  const handleToggleAnalysis = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      analysisMode: !prev.analysisMode
    }));
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  if (!gameState.currentPuzzle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">Loading puzzle...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            ♟️ Chess Puzzle of the Day
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Sharpen your tactical skills with daily chess puzzles
          </p>
          <button
            onClick={toggleTheme}
            className="mt-4 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left sidebar - Statistics */}
          <div className="lg:col-span-3">
            <Statistics statistics={statistics} />
          </div>

          {/* Center - Chessboard and info */}
          <div className="lg:col-span-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              {/* Puzzle info */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    gameState.currentPuzzle.difficulty === "Beginner"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : gameState.currentPuzzle.difficulty === "Intermediate"
                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                      : gameState.currentPuzzle.difficulty === "Advanced"
                      ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                      : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                  }`}>
                    {gameState.currentPuzzle.difficulty}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Rating: {gameState.currentPuzzle.rating}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {gameState.currentPuzzle.objective}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Theme: {gameState.currentPuzzle.theme}
                </p>
              </div>

              {/* Feedback message */}
              {feedback && (
                <div className={`mb-4 p-3 rounded-lg ${
                  gameState.puzzleSolved
                    ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                    : gameState.showingSolution
                    ? "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200"
                    : showHints
                    ? "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
                    : "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200"
                }`}>
                  {feedback}
                </div>
              )}

              {/* Hint display */}
              {showHints && hintMoves.length > 0 && (
                <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">
                    Candidate moves to consider:
                  </p>
                  <div className="flex gap-2">
                    {hintMoves.map((hint, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-blue-200 dark:bg-blue-800 rounded text-sm font-mono"
                      >
                        {hint.san}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Chessboard */}
              <div className="flex items-center justify-center gap-4">
                <EvaluationBar evaluation={evaluation} />
                <ChessBoardComponent
                  position={gameState.position}
                  onMove={handleMove}
                  orientation={gameState.currentPuzzle.toMove === "w" ? "white" : "black"}
                  allowMoves={!gameState.puzzleSolved && !gameState.showingSolution}
                />
              </div>

              {/* Analysis mode info */}
              {gameState.analysisMode && (
                <div className="mt-4 p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <p className="text-sm text-purple-800 dark:text-purple-200">
                    🔍 Analysis Mode: Explore moves freely. Engine evaluation will update in real-time.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right sidebar - Controls */}
          <div className="lg:col-span-3">
            <ControlPanel
              onReset={handleReset}
              onHint={handleHint}
              onShowSolution={handleShowSolution}
              onNewPuzzle={handleNewPuzzle}
              onDifficultyChange={handleDifficultyChange}
              onToggleAnalysis={handleToggleAnalysis}
              currentDifficulty={currentDifficulty}
              hintsRemaining={gameState.hintsRemaining}
              attempts={gameState.attempts}
              puzzleSolved={gameState.puzzleSolved}
              showingSolution={gameState.showingSolution}
              analysisMode={gameState.analysisMode}
              isAnalyzing={isAnalyzing}
            />
          </div>
        </div>

        {/* Engine status */}
        <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
          {isReady ? (
            <span className="text-green-600 dark:text-green-400">● Stockfish Engine Ready</span>
          ) : (
            <span className="text-yellow-600 dark:text-yellow-400">○ Loading engine...</span>
          )}
        </div>
      </div>
    </main>
  );
}
