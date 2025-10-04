# Chess Opening Trainer

## Overview

This project delivers a focused training experience for chess openings and trap recognition. Players choose a color, play against perfect theory for the opposing side, and receive instant feedback as soon as the line concludes. The repository ships with a TypeScript/Express backend and a Vite + React frontend scaffold, alongside a curated book of 60+ canonical openings and traps.

## Repository Layout

- `backend/` – Express/TypeScript API that orchestrates sessions, opening selection, and engine integration stubs.
- `frontend/` – React client delivering the training workflow, chessboard interaction, and results presentation.
- `docs/` – Supplemental documentation (this file).

## Prerequisites

- Node.js 18+ (recommended 20+) and npm 9+
- Modern browser for the frontend

## Quick Start

1. Install dependencies from the repository root:
   ```bash
   npm install
   ```
2. In one terminal, start the backend:
   ```bash
   npm --workspace backend run dev
   ```
3. In a second terminal, start the frontend:
   ```bash
   npm --workspace frontend run dev
   ```
4. Open the client (defaults to <http://localhost:5173>) and begin training.

The root `package.json` exposes a combined `npm run dev` that runs both services in parallel via `concurrently`.

## Backend Highlights

- **Session lifecycle** – `POST /api/sessions` creates a training session; subsequent `POST /api/sessions/:id/move` submits SAN moves, and `POST /api/sessions/:id/skip` advances to the next line.
- **Opening selection** – `OpeningSelectionService` serves 60+ lines, filtered by player color and rotated for variety. Lines include metadata for opening name, ECO code, and trap identification.
- **Theory enforcement** – `SessionManager` validates player moves against book theory, immediately flags deviations, and reveals the correct continuation.
- **Engine hook** – `EngineService` encapsulates Stockfish integration (currently stubbed with wiring ready for deeper evaluation logic).
- **Testing** – Vitest suite under `backend/src/session/__tests__` guards key session behaviors; expand with deeper coverage as the engine logic evolves.

## Frontend Highlights

- **Flow orchestration** – `App.tsx` drives menu → color selection → gameplay → results.
- **Interactive board** – `SessionBoard` wraps `react-chessboard`, enforcing legality via `chess.js` prior to submitting SAN to the backend.
- **Results & feedback** – `ResultsView` reveals the opening/trap, ECO code, and critical mistakes, aligning with the product requirements document.
- **Configuration** – Vite proxy routes `/api` traffic to the backend during local development; override with `VITE_API_BASE` for custom deployments.

## Opening Database

`backend/src/data/openings.ts` currently enumerates 61 opening/trap lines spanning classical systems, gambits, and high-impact traps. Each entry stores:

- `startingMoves` – SAN sequence used for theory enforcement
- `playerColor` – The user’s side for which the line is relevant
- Metadata (`eco`, `trapName`, `description`) surfaced in the results UI

Extend this list as new content becomes available; the selection service will automatically incorporate additional lines.

## Roadmap Considerations

1. **Engine evaluation** – Finalize `EngineService` with depth/movetime controls and hook evaluation scores into failure conditions beyond book comparison.
2. **Analytics** – Persist session outcomes for spaced repetition, accuracy tracking, and personalized recommendations.
3. **Content tooling** – Build import/export utilities for PGN/ECO datasets to streamline opening curation.
4. **UX polish** – Add sound, animation pacing, and guided onboarding for new players.
5. **Testing** – Introduce API contract tests and React component tests (e.g., via React Testing Library) before scaling feature work.

## Troubleshooting

- **Move rejected immediately** – Ensure moves are submitted in SAN form; the UI converts from drag-and-drop, but manual calls to the API must align with the book line.
- **Engine not responding** – Confirm Stockfish binary/bundle availability if you wire the engine beyond the stub. The current implementation falls back gracefully while waiting.
- **CORS issues** – Adjust `frontend/vite.config.ts` proxy or set `VITE_API_BASE` env var when deploying with split hosts.

## Next Steps

- Flesh out authentication/session persistence if multi-user analytics become a priority.
- Layer in educational media (video, annotated PGNs) on top of the results reveal.
- Expose administrative tools to curate the opening database in production environments.
