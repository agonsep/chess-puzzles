import { ChessPuzzle } from "@/types/chess";

/**
 * Collection of chess puzzles with various tactical themes and difficulty levels
 * Each puzzle includes FEN position, solution moves (UCI notation), and metadata
 */
export const puzzles: ChessPuzzle[] = [
  // BEGINNER PUZZLES (Rating 800-1200)
  {
    id: "beginner-1",
    fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    moves: ["h5f7"], // Scholar's Mate
    difficulty: "Beginner",
    theme: "Mate in 2",
    explanation: "Qxf7# is checkmate! The queen is protected by the bishop on c4.",
    rating: 900,
    toMove: "w",
    objective: "White to move and checkmate in 1"
  },
  {
    id: "beginner-2",
    fen: "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2",
    moves: ["d8h4"], // Fool's Mate setup
    difficulty: "Beginner",
    theme: "Mate in 2",
    explanation: "Qh4# is checkmate! White's king has no escape squares.",
    rating: 850,
    toMove: "b",
    objective: "Black to move and checkmate in 1"
  },
  {
    id: "beginner-3",
    fen: "r1bqkb1r/pppp1ppp/2n5/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 5",
    moves: ["f3d4", "e5d4"],
    difficulty: "Beginner",
    theme: "Material Gain",
    explanation: "Nxd4 wins the knight. If Black recaptures with the pawn, you've won a piece.",
    rating: 950,
    toMove: "w",
    objective: "White to move and win material"
  },
  {
    id: "beginner-4",
    fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5",
    moves: ["c4f7", "e8f7", "f3e5"],
    difficulty: "Beginner",
    theme: "Fork",
    explanation: "Bxf7+ forces the king to move, then Ne5+ forks the king and queen!",
    rating: 1000,
    toMove: "w",
    objective: "White to move and win the queen"
  },
  {
    id: "beginner-5",
    fen: "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
    moves: ["c6d4"],
    difficulty: "Beginner",
    theme: "Fork",
    explanation: "Nd4 attacks both the bishop on b5 and the knight on f3, winning a piece.",
    rating: 980,
    toMove: "b",
    objective: "Black to move and win a piece"
  },

  // INTERMEDIATE PUZZLES (Rating 1200-1800)
  {
    id: "intermediate-1",
    fen: "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 8",
    moves: ["f3e5", "d6e5", "d1h5"],
    difficulty: "Intermediate",
    theme: "Discovered Attack",
    explanation: "Nxe5! removes the defender, and after Nxe5, Qh5 threatens Qxf7#.",
    rating: 1350,
    toMove: "w",
    objective: "White to move and create a winning attack"
  },
  {
    id: "intermediate-2",
    fen: "r2qkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 8",
    moves: ["g5f7", "e8f7", "c4e6"],
    difficulty: "Intermediate",
    theme: "Deflection",
    explanation: "Nxf7! deflects the king, then Bxe6+ wins the knight with check.",
    rating: 1400,
    toMove: "w",
    objective: "White to move and win material"
  },
  {
    id: "intermediate-3",
    fen: "r1bqr1k1/pp3pbp/2pp1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQR1K1 w - - 0 11",
    moves: ["d5c6", "b7c6", "f3d4"],
    difficulty: "Intermediate",
    theme: "Pin",
    explanation: "dxc6 opens the d-file, and after bxc6, Nd4 pins the c6 pawn to the queen.",
    rating: 1450,
    toMove: "w",
    objective: "White to move and win a pawn"
  },
  {
    id: "intermediate-4",
    fen: "r2q1rk1/ppp2ppp/2n1bn2/3p4/3P4/2NBPN2/PPP2PPP/R2Q1RK1 b - - 0 9",
    moves: ["f6g4", "e3g4", "c6d4"],
    difficulty: "Intermediate",
    theme: "Discovered Attack",
    explanation: "Nxg4! removes the defender, and after exg4, Nd4 attacks the queen and threatens Nxf3+.",
    rating: 1500,
    toMove: "b",
    objective: "Black to move and win material"
  },
  {
    id: "intermediate-5",
    fen: "r1bq1rk1/pp2ppbp/2np1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 8",
    moves: ["e4e5", "f6e8", "e5d6"],
    difficulty: "Intermediate",
    theme: "Material Gain",
    explanation: "e5! attacks the knight. After Ne8, exd6 wins a pawn with a strong position.",
    rating: 1380,
    toMove: "w",
    objective: "White to move and win material"
  },
  {
    id: "intermediate-6",
    fen: "r2qk2r/ppp2ppp/2n1bn2/3p4/1b1P4/2NBPN2/PPP2PPP/R1BQ1RK1 w kq - 0 8",
    moves: ["d3b5"],
    difficulty: "Intermediate",
    theme: "Pin",
    explanation: "Bb5 pins the knight to the king. Black must deal with the pin or lose the knight.",
    rating: 1320,
    toMove: "w",
    objective: "White to move and gain advantage"
  },
  {
    id: "intermediate-7",
    fen: "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 0 4",
    moves: ["f6e4", "e1g1", "e4c5"],
    difficulty: "Intermediate",
    theme: "Fork",
    explanation: "Nxe4! wins the e4 pawn, and after castling, Nc5 attacks the bishop.",
    rating: 1280,
    toMove: "b",
    objective: "Black to move and win a pawn"
  },
  {
    id: "intermediate-8",
    fen: "r1b1k2r/ppppqppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 6 6",
    moves: ["c3d5", "f6d5", "e4d5"],
    difficulty: "Intermediate",
    theme: "Material Gain",
    explanation: "Nxd5! wins a piece. If Nxd5, exd5 and the knight on c6 is attacked.",
    rating: 1420,
    toMove: "w",
    objective: "White to move and win material"
  },
  {
    id: "intermediate-9",
    fen: "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq - 0 6",
    moves: ["f6g4", "c4f7", "e8f7"],
    difficulty: "Intermediate",
    theme: "Sacrifice",
    explanation: "Ng4 attacks f2. After Bxf7+ Kxf7, Black has won a piece despite losing the exchange.",
    rating: 1480,
    toMove: "b",
    objective: "Black to move and complicate"
  },
  {
    id: "intermediate-10",
    fen: "r1b2rk1/ppppqppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP1QPPP/R1B2RK1 w - - 8 9",
    moves: ["c3d5", "f6d5", "c4d5"],
    difficulty: "Intermediate",
    theme: "Material Gain",
    explanation: "Nxd5! wins a piece with a discovered attack on the queen.",
    rating: 1550,
    toMove: "w",
    objective: "White to move and win material"
  },

  // ADVANCED PUZZLES (Rating 1800-2200)
  {
    id: "advanced-1",
    fen: "r1bq1rk1/ppp2ppp/2n2n2/3p4/1bBP4/2N2N2/PPP1QPPP/R1B2RK1 b - - 0 9",
    moves: ["b4c3", "b2c3", "d5c4"],
    difficulty: "Advanced",
    theme: "Sacrifice",
    explanation: "Bxc3! sacrifices the bishop to open lines. After bxc3 dxc4, Black has strong compensation.",
    rating: 1850,
    toMove: "b",
    objective: "Black to move and gain compensation"
  },
  {
    id: "advanced-2",
    fen: "r2q1rk1/ppp2ppp/2n5/3pPb2/1b1P4/2N5/PPPB1PPP/R2Q1RK1 w - - 0 11",
    moves: ["d2h6", "g7h6", "d1d5"],
    difficulty: "Advanced",
    theme: "Deflection",
    explanation: "Bxh6! deflects the g7 pawn, then Qd5+ forks king and knight on c6.",
    rating: 1920,
    toMove: "w",
    objective: "White to move and win material"
  },
  {
    id: "advanced-3",
    fen: "2kr3r/ppp2ppp/2n1b3/3qP3/3p4/3P1N2/PPP2PPP/R1BQ1RK1 w - - 0 12",
    moves: ["f3g5", "e6g5", "d1h5"],
    difficulty: "Advanced",
    theme: "Discovered Attack",
    explanation: "Nxg5! removes the defender. After Bxg5, Qh5+ leads to a winning attack.",
    rating: 2000,
    toMove: "w",
    objective: "White to move and create winning attack"
  },
  {
    id: "advanced-4",
    fen: "r2qkb1r/ppp2ppp/2n5/3pP3/3Pn3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 8",
    moves: ["d1d5", "e4c3", "d5f7"],
    difficulty: "Advanced",
    theme: "Mate in 2",
    explanation: "Qd5! threatens Qf7#. After Nxc3, Qxf7# is checkmate.",
    rating: 1980,
    toMove: "w",
    objective: "White to move and force checkmate"
  },
  {
    id: "advanced-5",
    fen: "r1b1k2r/pppp1ppp/2n2q2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQ1RK1 b kq - 0 6",
    moves: ["f6f3", "g2f3", "c5f2"],
    difficulty: "Advanced",
    theme: "Mate in 3",
    explanation: "Qxf3! sacrifices the queen. After gxf3, Bxf2+ leads to checkmate in 2 more moves.",
    rating: 2100,
    toMove: "b",
    objective: "Black to move and force checkmate"
  },
  {
    id: "advanced-6",
    fen: "r1bqk2r/pp3ppp/2n1pn2/2pp4/1bPP4/2NBPN2/PP3PPP/R1BQK2R w KQkq - 0 8",
    moves: ["c3e4", "d5e4", "d3h7"],
    difficulty: "Advanced",
    theme: "Sacrifice",
    explanation: "Nxe4! dxe4, Bxh7+! and White has a strong attack on the exposed king.",
    rating: 1900,
    toMove: "w",
    objective: "White to move and gain strong attack"
  },
  {
    id: "advanced-7",
    fen: "r2q1rk1/ppp2ppp/2nb1n2/3p4/3P1Bb1/2NBPN2/PPP3PP/R2Q1RK1 b - - 0 10",
    moves: ["g4f3", "c3f3", "c6e5"],
    difficulty: "Advanced",
    theme: "Deflection",
    explanation: "Bxf3! removes the defender. After Nxf3, Ne5 attacks d3 and threatens the bishop.",
    rating: 1950,
    toMove: "b",
    objective: "Black to move and win material"
  },
  {
    id: "advanced-8",
    fen: "r1bq1rk1/pp2ppbp/2np1np1/8/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 w - - 0 8",
    moves: ["e4e5", "f6d5", "c3d5"],
    difficulty: "Advanced",
    theme: "Pin",
    explanation: "e5! attacks the knight and opens the diagonal. After Nd5, Nxd5 wins material due to the pin.",
    rating: 1880,
    toMove: "w",
    objective: "White to move and win material"
  },
  {
    id: "advanced-9",
    fen: "r1b2rk1/ppq2ppp/2n1pn2/3p4/1bPP4/2NBPN2/PP1Q1PPP/R1B2RK1 b - - 0 10",
    moves: ["b4d2", "d3d2", "c6b4"],
    difficulty: "Advanced",
    theme: "Skewer",
    explanation: "Bxd2! Qxd2, Nb4 forks the queen and c3 bishop, winning material.",
    rating: 2050,
    toMove: "b",
    objective: "Black to move and win material"
  },
  {
    id: "advanced-10",
    fen: "r2qkb1r/ppp2ppp/2n2n2/3pp3/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq - 0 7",
    moves: ["c4d5", "f6d5", "c3d5"],
    difficulty: "Advanced",
    theme: "Material Gain",
    explanation: "cxd5! Nxd5, Nxd5 and White has won a central pawn with good piece activity.",
    rating: 1820,
    toMove: "w",
    objective: "White to move and win a pawn"
  },

  // EXPERT PUZZLES (Rating 2200+)
  {
    id: "expert-1",
    fen: "r1b1k2r/ppppqppp/2n5/2b1P3/4n3/2N5/PPPP1PPP/R1BQKB1R w KQkq - 0 7",
    moves: ["d1d5", "e4c3", "d5f7", "e7f7", "b2c3"],
    difficulty: "Expert",
    theme: "Mate in 3",
    explanation: "Qd5! threatens Qf7#. After Nxc3, Qxf7+ Qxf7, exf7+ and White is winning.",
    rating: 2250,
    toMove: "w",
    objective: "White to move and force mate"
  },
  {
    id: "expert-2",
    fen: "r1b2rk1/ppq2ppp/2p2n2/3p4/3P1Bb1/2PB1N2/PP1Q1PPP/R3R1K1 w - - 0 14",
    moves: ["d3h7", "f6h7", "f4h6", "g8h8", "f3g5"],
    difficulty: "Expert",
    theme: "Mate in 3",
    explanation: "Bxh7+! Nxh7, Bxh6+! and after Kh8, Ng5 threatens Qh2# with unstoppable mate.",
    rating: 2400,
    toMove: "w",
    objective: "White to move and force checkmate"
  },
  {
    id: "expert-3",
    fen: "r2q1rk1/1pp2ppp/p1n5/3pPb2/1b1P4/2N2N2/PPPQ1PPP/R1B2RK1 b - - 0 12",
    moves: ["b4c3", "b2c3", "c6e5", "d4e5", "d8d2"],
    difficulty: "Expert",
    theme: "Sacrifice",
    explanation: "Bxc3! bxc3, Nxe5! dxe5, Qxd2 and Black has won the queen for two pieces with better position.",
    rating: 2300,
    toMove: "b",
    objective: "Black to move and win material"
  },
  {
    id: "expert-4",
    fen: "r1bq1rk1/ppp2ppp/2n2n2/3p4/1bBP1B2/2N2N2/PPP1QPPP/R4RK1 b - - 8 10",
    moves: ["b4c3", "b2c3", "f6e4", "c4f7", "e8h8"],
    difficulty: "Expert",
    theme: "Sacrifice",
    explanation: "Bxc3! bxc3, Nxe4 and after Bxf7+ Kh8, Black has compensation with active pieces.",
    rating: 2280,
    toMove: "b",
    objective: "Black to move and complicate"
  },
  {
    id: "expert-5",
    fen: "r2q1rk1/pp3ppp/2p1pn2/3pP3/3P4/2PB1N2/P2Q1PPP/R4RK1 w - - 0 15",
    moves: ["d3h7", "f6h7", "f3g5", "h7g5", "d2h2"],
    difficulty: "Expert",
    theme: "Mate in 3",
    explanation: "Bxh7+! Nxh7, Ng5+! Nxg5, Qh2# is checkmate. A classic Greek Gift sacrifice.",
    rating: 2350,
    toMove: "w",
    objective: "White to move and force checkmate"
  },
  {
    id: "expert-6",
    fen: "r1b2rk1/pp2qppp/2n1pn2/3p4/2PP1B2/2N1PN2/PP2QPPP/R4RK1 b - - 0 11",
    moves: ["f6g4", "e3g4", "c6d4", "e2d2", "d4f3"],
    difficulty: "Expert",
    theme: "Deflection",
    explanation: "Nxg4! exg4, Nd4 attacks the queen and after Qd2, Nf3+ forks king and queen.",
    rating: 2320,
    toMove: "b",
    objective: "Black to move and win material"
  },
  {
    id: "expert-7",
    fen: "r2qkb1r/ppp2ppp/2n5/3pP3/3Pn3/2N5/PPP1NPPP/R1BQK2R b KQkq - 0 8",
    moves: ["e4c3", "e2c3", "d8h4", "g2g3", "h4e4"],
    difficulty: "Expert",
    theme: "Fork",
    explanation: "Nxc3! Nxc3, Qh4+! g3, Qe4+ and Black wins the rook on a1 or knight on c3.",
    rating: 2380,
    toMove: "b",
    objective: "Black to move and win material"
  },
  {
    id: "expert-8",
    fen: "r1bq1rk1/pp3ppp/2n1pn2/2pp4/2PP1B2/2N1PN2/PP2QPPP/R4RK1 w - - 0 10",
    moves: ["c4d5", "f6d5", "c3d5", "e6d5", "f4c7"],
    difficulty: "Expert",
    theme: "Material Gain",
    explanation: "cxd5! Nxd5, Nxd5! exd5, Bxc7 and White has won a piece with excellent position.",
    rating: 2290,
    toMove: "w",
    objective: "White to move and win a piece"
  },
  {
    id: "expert-9",
    fen: "r1b1k2r/ppppqppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP1QPPP/R1B2RK1 b kq - 0 7",
    moves: ["c5f2", "e2f2", "c6d4"],
    difficulty: "Expert",
    theme: "Fork",
    explanation: "Bxf2+! Qxf2, Nd4 attacks the queen and the bishop on c4, winning material.",
    rating: 2260,
    toMove: "b",
    objective: "Black to move and win material"
  },
  {
    id: "expert-10",
    fen: "r2q1rk1/ppp2ppp/2nb1n2/3p4/3P1B2/2NBPN2/PPP2PPP/R2Q1RK1 w - - 0 10",
    moves: ["f4h6", "g7h6", "f3e5", "d6e5", "d1h5"],
    difficulty: "Expert",
    theme: "Sacrifice",
    explanation: "Bxh6! gxh6, Nxe5! Nxe5, Qh5 threatens Qf7+ with a winning attack.",
    rating: 2420,
    toMove: "w",
    objective: "White to move and create winning attack"
  }
];

/**
 * Get a puzzle by ID
 */
export function getPuzzleById(id: string): ChessPuzzle | undefined {
  return puzzles.find(p => p.id === id);
}

/**
 * Get puzzles by difficulty
 */
export function getPuzzlesByDifficulty(difficulty: string): ChessPuzzle[] {
  return puzzles.filter(p => p.difficulty === difficulty);
}

/**
 * Get a random puzzle
 */
export function getRandomPuzzle(): ChessPuzzle {
  return puzzles[Math.floor(Math.random() * puzzles.length)];
}

/**
 * Get puzzle of the day based on current date
 */
export function getPuzzleOfTheDay(): ChessPuzzle {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const index = dayOfYear % puzzles.length;
  return puzzles[index];
}
