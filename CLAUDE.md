# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Chess Puzzle of the Day** web application built with Next.js, React, and TypeScript. Users solve daily chess puzzles with varying difficulty levels, receive real-time feedback, view statistics, and analyze positions with a chess engine.

## Development Commands

### Running the Application
- `npm run dev` - Start development server at http://localhost:3000 with hot reload
- `npm run build` - Build production bundle (run before deploying)
- `npm start` - Start production server (requires running build first)
- `npm run lint` - Run ESLint to check code quality

### Testing Individual Changes
- Changes to `src/app/` files will hot-reload automatically in dev mode
- Use `npm run build` to verify production build succeeds before committing

## Architecture Overview

### Framework & Tech Stack
- **Next.js 16** with App Router (not Pages Router)
- **React 19** for UI components with hooks-based state management
- **TypeScript** for type safety across the application
- **Tailwind CSS 4** for styling with dark mode support
- **chess.js** for chess game logic and move validation
- **react-chessboard** for interactive chessboard UI
- **Stockfish** chess engine integration (currently using mock implementation)

### Directory Structure
```
src/
├── app/                     # Next.js App Router
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main chess puzzle page (client component)
│   └── globals.css         # Global styles, Tailwind imports, theming
├── components/             # React components (organized by feature)
│   ├── ChessBoard/
│   │   └── ChessBoardComponent.tsx  # Interactive chessboard wrapper
│   ├── EvaluationBar/
│   │   └── EvaluationBar.tsx        # Position evaluation bar
│   ├── ControlPanel/
│   │   └── ControlPanel.tsx         # Puzzle controls and difficulty selector
│   └── Statistics/
│       └── Statistics.tsx            # User statistics dashboard
├── hooks/                  # Custom React hooks
│   └── useStockfish.ts    # Stockfish engine integration hook
├── types/                  # TypeScript type definitions
│   └── chess.ts           # Chess-related types (puzzles, stats, evaluation)
├── data/                   # Static data
│   └── puzzles.ts         # 40+ chess puzzles across all difficulty levels
└── utils/                  # Utility functions
    └── storage.ts         # localStorage helpers for statistics persistence

public/                     # Static assets
```

## Application Architecture

### State Management
The main application state is managed in `src/app/page.tsx` using React hooks:
- **GameState**: Tracks current puzzle, position (FEN), move history, solve status, hints, attempts
- **Statistics**: Persisted in localStorage, tracks puzzles solved, streaks, accuracy, solve times
- **Theme**: Light/dark mode preference
- **Stockfish Hook**: Manages chess engine for analysis, hints, and move evaluation

### Key Components

**ChessBoardComponent** (`src/components/ChessBoard/ChessBoardComponent.tsx`)
- Wraps `react-chessboard` library
- Handles move validation via chess.js
- Supports square highlighting for hints
- Allows right-click for annotations

**EvaluationBar** (`src/components/EvaluationBar/EvaluationBar.tsx`)
- Visual representation of position evaluation
- Displays centipawn score or mate-in-X
- Shows engine search depth
- Updates in real-time during analysis

**ControlPanel** (`src/components/ControlPanel/ControlPanel.tsx`)
- Difficulty selection (Beginner, Intermediate, Advanced, Expert)
- Action buttons: Reset, Hint, Show Solution, Analysis Mode, New Puzzle
- Displays current status (attempts, hints remaining)
- Disables buttons based on game state

**Statistics** (`src/components/Statistics/Statistics.tsx`)
- Dashboard showing user progress
- Tracks puzzles solved by difficulty
- Current streak counter (consecutive days)
- Average solve time and accuracy percentage
- Data persisted in localStorage

### Data Flow

1. **Puzzle Loading**: On mount or difficulty change, load puzzle from `puzzles.ts`
2. **User Move**: Player makes move → validated by chess.js → checked against solution
3. **Move Verification**:
   - Exact match with expected move = correct
   - Alternative move checked via Stockfish (mock: random acceptance)
4. **Opponent Response**: If correct and puzzle continues, opponent move plays automatically
5. **Puzzle Completion**: When all moves played, statistics updated and saved to localStorage
6. **Stockfish Analysis**: Position analyzed on every move to update evaluation bar

### Puzzle Data Structure

Puzzles are stored in `src/data/puzzles.ts`:
```typescript
{
  id: string;              // Unique identifier
  fen: string;            // Position in FEN notation
  moves: string[];        // Solution in UCI notation (e.g., ["e2e4", "e7e5"])
  difficulty: Difficulty; // Beginner | Intermediate | Advanced | Expert
  theme: PuzzleTheme;     // Tactical theme (Fork, Pin, Mate in 2, etc.)
  explanation: string;    // Solution explanation
  rating: number;         // ELO-style rating
  toMove: "w" | "b";     // Whose turn to move
  objective: string;      // e.g., "White to move and win material"
}
```

### LocalStorage Schema

**Statistics** (`chess-puzzle-statistics`):
```typescript
{
  totalSolved: number;
  byDifficulty: { Beginner, Intermediate, Advanced, Expert };
  accuracy: number;
  averageSolveTime: number;
  currentStreak: number;
  lastSolvedDate: string | null;
  hintsUsed: number;
}
```

**Solved Puzzles** (`chess-puzzle-solved`): Array of solved puzzle IDs

**Theme** (`chess-puzzle-theme`): "light" | "dark"

### Stockfish Integration

Currently using a **mock implementation** in `src/hooks/useStockfish.ts`:
- Provides basic engine interface
- Returns mock evaluations and hints
- To integrate real Stockfish:
  1. Load Stockfish WASM from CDN or local worker file
  2. Replace mock engine with actual Worker instance
  3. Implement UCI protocol communication
  4. Set appropriate search depths (10-15 for hints, 20+ for analysis)

### Styling & Theming

- **Tailwind CSS 4** with dark mode via `dark:` variants
- Theme toggle updates `document.documentElement.classList`
- Color-coded difficulty levels:
  - Beginner: green
  - Intermediate: blue
  - Advanced: orange
  - Expert: red
- Responsive design: Mobile-first with `lg:` breakpoints for desktop layout

### Important Implementation Details

**Move Validation**:
- User moves validated by chess.js before acceptance
- UCI notation used internally: `e2e4` (from square + to square + promotion)
- Solution moves checked in sequence; must match expected move index
- Alternative moves accepted if Stockfish evaluates within 30 centipawns

**Puzzle of the Day**:
- Calculated using day-of-year modulo puzzle count
- Same puzzle shown to all users on same date
- Users can override with difficulty selector for different puzzles

**Analysis Mode**:
- Enabled after solving or viewing solution
- Allows free exploration of position
- Engine evaluation updates in real-time
- Cannot make new puzzle attempts in this mode

**Hint System**:
- 3 hints available per puzzle
- Shows top 3 candidate moves in SAN notation
- Does not reveal which is best
- Costs 1 hint per use, tracked in statistics

## Common Development Tasks

### Adding New Puzzles
1. Edit `src/data/puzzles.ts`
2. Add new puzzle object to `puzzles` array
3. Ensure FEN is valid and moves are in UCI notation
4. Test puzzle thoroughly before committing

### Modifying UI Components
- All components use `"use client"` directive (client components)
- Props are typed with TypeScript interfaces
- Use Tailwind utility classes for styling
- Test both light and dark modes

### Updating Statistics Logic
- Modify `src/utils/storage.ts` for localStorage operations
- Update types in `src/types/chess.ts` if adding new stats
- Statistics component automatically reflects changes

### Integrating Real Stockfish
1. Add Stockfish WASM or worker file to `public/`
2. Update `src/hooks/useStockfish.ts` to load actual engine
3. Implement proper UCI message parsing
4. Configure MultiPV for hint generation
5. Test engine responsiveness and error handling

## Key Architectural Patterns

**App Router (Next.js 13+)**
- Uses `src/app/` directory for routing (not `pages/`)
- All components marked `"use client"` for interactivity
- Server components used only in layout.tsx

**Import Aliases**
- `@/*` maps to `src/*` (configured in tsconfig.json)
- Example: `import { useStockfish } from "@/hooks/useStockfish"`

**React Hooks**
- `useState` for local component state
- `useEffect` for side effects (theme, engine init, analysis)
- `useCallback` for memoized event handlers
- Custom `useStockfish` hook encapsulates engine logic

**Type Safety**
- All puzzle data, state, and props are fully typed
- Shared types in `src/types/chess.ts`
- No `any` types used (only intentional `@ts-ignore` for mock engine)
