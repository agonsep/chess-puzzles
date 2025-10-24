"use client";

import { useState, useEffect } from "react";
import { Chess, Square } from "chess.js";
import { Chessboard } from "react-chessboard";

interface ChessBoardComponentProps {
  position: string; // FEN string
  onMove: (move: { from: string; to: string; promotion?: string }) => void;
  orientation?: "white" | "black";
  allowMoves?: boolean;
  highlightSquares?: string[];
  className?: string;
}

/**
 * Interactive chessboard component
 * Wraps react-chessboard with move validation and highlighting
 */
export default function ChessBoardComponent({
  position,
  onMove,
  orientation = "white",
  allowMoves = true,
  highlightSquares = [],
  className = ""
}: ChessBoardComponentProps) {
  const [rightClickedSquares, setRightClickedSquares] = useState<{ [square: string]: { backgroundColor: string } }>({});
  const [currentPosition, setCurrentPosition] = useState(position);

  // Force update when position changes
  useEffect(() => {
    console.log("Setting position to:", position);
    setCurrentPosition(position);
  }, [position]);

  console.log("Rendering board with position:", currentPosition);

  // Handle piece drop
  function onDrop(sourceSquare: string, targetSquare: string, piece: string): boolean {
    if (!allowMoves) {
      console.log("Moves not allowed");
      return false;
    }

    try {
      // Create a fresh chess instance with current position
      const gameCopy = new Chess(currentPosition);

      // Check if it's a pawn promotion
      const isPawnPromotion =
        piece[1] === "P" &&
        ((piece[0] === "w" && targetSquare[1] === "8") ||
          (piece[0] === "b" && targetSquare[1] === "1"));

      const move = {
        from: sourceSquare,
        to: targetSquare,
        promotion: isPawnPromotion ? "q" : undefined // Auto-promote to queen
      };

      console.log("Attempting move:", move);

      // Validate move
      const result = gameCopy.move(move);

      if (result) {
        console.log("Move successful:", result);
        onMove(move);
        return true;
      }

      console.log("Invalid move");
      return false;
    } catch (e) {
      console.error("Move error:", e);
      return false;
    }
  }

  // Handle right click for drawing arrows/highlighting (optional feature)
  function onSquareRightClick(square: Square) {
    const colour = "rgba(255, 0, 0, 0.4)";
    setRightClickedSquares({
      ...rightClickedSquares,
      [square]: { backgroundColor: colour }
    });
  }

  // Combine highlight squares with right-clicked squares
  const customSquareStyles: { [square: string]: React.CSSProperties } = {
    ...rightClickedSquares
  };

  // Add highlight for specific squares
  highlightSquares.forEach(square => {
    customSquareStyles[square] = {
      backgroundColor: "rgba(255, 255, 0, 0.4)"
    };
  });

  // Create unique key from position to force re-render
  const boardKey = currentPosition.split(' ')[0]; // Use just the piece placement part

  console.log("Board key:", boardKey);
  console.log("Pieces draggable:", allowMoves);

  return (
    <div className={className}>
      <Chessboard
        key={boardKey}
        id={boardKey}
        position={currentPosition}
        onPieceDrop={onDrop}
        onPieceDragBegin={(piece, sourceSquare) => {
          console.log("Drag started:", piece, sourceSquare);
        }}
        onPieceDragEnd={(piece, sourceSquare) => {
          console.log("Drag ended:", piece, sourceSquare);
        }}
        boardOrientation={orientation}
        customSquareStyles={customSquareStyles}
        onSquareRightClick={onSquareRightClick}
        animationDuration={200}
        boardWidth={560}
        arePiecesDraggable={allowMoves}
        customBoardStyle={{
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
        }}
      />
    </div>
  );
}
