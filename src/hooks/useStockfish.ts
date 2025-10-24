"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { StockfishEvaluation, HintMove } from "@/types/chess";
import { Chess } from "chess.js";

/**
 * Custom hook for Stockfish chess engine integration
 * Handles engine initialization, analysis, and move evaluation
 */
export function useStockfish() {
  const engineRef = useRef<Worker | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [evaluation, setEvaluation] = useState<StockfishEvaluation | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    // Initialize Stockfish engine
    const initEngine = async () => {
      try {
        // For now, we'll use a mock engine until Stockfish is properly configured
        // In production, you would load Stockfish from a CDN or proper worker file

        // Mock implementation - replace with real Stockfish worker
        const mockEngine = {
          postMessage: (msg: string) => {
            // Mock responses
            if (msg === "uci") {
              setTimeout(() => {
                if (mockEngine.onmessage) {
                  mockEngine.onmessage({ data: "uciok" } as MessageEvent);
                }
              }, 10);
            } else if (msg === "isready") {
              setTimeout(() => {
                if (mockEngine.onmessage) {
                  mockEngine.onmessage({ data: "readyok" } as MessageEvent);
                }
              }, 10);
            } else if (msg.startsWith("go")) {
              // Mock analysis
              setTimeout(() => {
                if (mockEngine.onmessage) {
                  mockEngine.onmessage({
                    data: "info depth 15 score cp 25 pv e2e4 e7e5"
                  } as MessageEvent);
                  mockEngine.onmessage({
                    data: "bestmove e2e4"
                  } as MessageEvent);
                }
              }, 100);
            }
          },
          onmessage: null as ((event: MessageEvent) => void) | null
        };

        // @ts-ignore - Mock engine
        engineRef.current = mockEngine;

        // Set up message handler
        mockEngine.onmessage = (event: MessageEvent) => {
          const message = event.data || event;

          if (message === "uciok") {
            // Engine is ready
            mockEngine.postMessage("isready");
          } else if (message === "readyok") {
            setIsReady(true);
          } else if (typeof message === "string" && message.startsWith("info")) {
            // Parse evaluation from engine output
            parseEvaluation(message);
          }
        };

        // Initialize UCI protocol
        mockEngine.postMessage("uci");

      } catch (error) {
        console.error("Failed to initialize Stockfish:", error);
        // Still set ready for mock mode
        setIsReady(true);
      }
    };

    initEngine();

    // Cleanup
    return () => {
      if (engineRef.current) {
        // @ts-ignore
        engineRef.current.postMessage?.("quit");
      }
    };
  }, []);

  const parseEvaluation = (message: string) => {
    // Parse UCI info string for evaluation
    const depthMatch = message.match(/depth (\d+)/);
    const scoreMatch = message.match(/score cp (-?\d+)/);
    const mateMatch = message.match(/score mate (-?\d+)/);
    const pvMatch = message.match(/pv (.+)/);

    if (depthMatch) {
      const depth = parseInt(depthMatch[1]);
      let score = 0;
      let mate: number | undefined;

      if (mateMatch) {
        mate = parseInt(mateMatch[1]);
      } else if (scoreMatch) {
        score = parseInt(scoreMatch[1]);
      }

      const pv = pvMatch ? pvMatch[1].split(" ") : [];

      setEvaluation({
        score,
        mate,
        depth,
        bestMove: pv[0],
        pv
      });
    }
  };

  /**
   * Analyze a position and get the best move
   */
  const analyzePosition = useCallback(async (
    fen: string,
    depth: number = 15
  ): Promise<StockfishEvaluation | null> => {
    if (!engineRef.current || !isReady) {
      console.warn("Stockfish not ready");
      return null;
    }

    setIsAnalyzing(true);

    return new Promise((resolve) => {
      const engine = engineRef.current;
      if (!engine) {
        setIsAnalyzing(false);
        resolve(null);
        return;
      }

      let latestEval: StockfishEvaluation | null = null;

      const messageHandler = (event: MessageEvent) => {
        const message = event.data || event;

        if (typeof message === "string" && message.startsWith("info")) {
          const depthMatch = message.match(/depth (\d+)/);
          const scoreMatch = message.match(/score cp (-?\d+)/);
          const mateMatch = message.match(/score mate (-?\d+)/);
          const pvMatch = message.match(/pv (.+)/);

          if (depthMatch) {
            const currentDepth = parseInt(depthMatch[1]);
            let score = 0;
            let mate: number | undefined;

            if (mateMatch) {
              mate = parseInt(mateMatch[1]);
            } else if (scoreMatch) {
              score = parseInt(scoreMatch[1]);
            }

            const pv = pvMatch ? pvMatch[1].split(" ") : [];

            latestEval = {
              score,
              mate,
              depth: currentDepth,
              bestMove: pv[0],
              pv
            };
          }
        } else if (typeof message === "string" && message.startsWith("bestmove")) {
          // @ts-ignore
          engine.onmessage = null;
          setIsAnalyzing(false);
          resolve(latestEval);
        }
      };

      // @ts-ignore
      engine.onmessage = messageHandler;

      // Send position and start analysis
      // @ts-ignore
      engine.postMessage("ucinewgame");
      // @ts-ignore
      engine.postMessage(`position fen ${fen}`);
      // @ts-ignore
      engine.postMessage(`go depth ${depth}`);
    });
  }, [isReady]);

  /**
   * Get multiple candidate moves (for hints)
   */
  const getHints = useCallback(async (
    fen: string,
    numHints: number = 3
  ): Promise<HintMove[]> => {
    if (!engineRef.current || !isReady) {
      return [];
    }

    // Mock hints based on legal moves
    const chess = new Chess(fen);
    const legalMoves = chess.moves({ verbose: true });

    const hints: HintMove[] = legalMoves.slice(0, numHints).map((move, i) => ({
      move: `${move.from}${move.to}${move.promotion || ""}`,
      san: move.san,
      evaluation: 100 - (i * 30) // Mock evaluation
    }));

    return hints;
  }, [isReady]);

  /**
   * Check if a move is good (within threshold of best move)
   */
  const isGoodMove = useCallback(async (
    fen: string,
    move: string,
    threshold: number = 30 // centipawns
  ): Promise<boolean> => {
    // Mock implementation - in production this would use Stockfish
    // For now, we'll be lenient and accept most reasonable moves
    return Math.random() > 0.3; // 70% chance of accepting alternative moves
  }, []);

  return {
    isReady,
    isAnalyzing,
    evaluation,
    analyzePosition,
    getHints,
    isGoodMove
  };
}
