# Chess Opening Trainer

This repository implements the core scaffolding for a chess opening trainer that pits players against perfect-theory responses, highlights traps, and provides immediate feedback when lines conclude.

## Getting Started

1. **Install dependencies** from the project root:
   ```bash
   npm install
   ```
2. **Run the backend** service:
   ```bash
   npm --workspace backend run dev
   ```
3. **Run the frontend** in a separate terminal:
   ```bash
   npm --workspace frontend run dev
   ```
4. Visit <http://localhost:5173> to begin.

Use `npm run dev` at the root to launch both services simultaneously.

## Key Features

- Color selection gating the session setup.
- Opening selection engine with 60+ curated theory/trap lines split between White and Black practice.
- In-progress move validation that fails fast on theory deviations and explains the correct continuation.
- Result reveal that surfaces opening metadata, trap names, and ECO codes.
- Modular architecture primed for Stockfish-backed evaluation and future analytics.

## Documentation

See `docs/README.md` for a deeper dive into architecture, APIs, data curation, and roadmap suggestions.
