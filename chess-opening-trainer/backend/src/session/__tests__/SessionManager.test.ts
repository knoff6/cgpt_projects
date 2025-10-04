import { describe, expect, it, beforeEach } from 'vitest';
import { SessionManager } from '../SessionManager.js';

// Helper to reset singleton state between tests by reaching into private map.
const resetManager = () => {
  const manager = SessionManager.getInstance() as unknown as { sessions: Map<string, unknown> };
  manager.sessions.clear();
};

describe('SessionManager', () => {
  beforeEach(() => {
    resetManager();
  });

  it('creates a session and preplays the first move when player chooses black', () => {
    const manager = SessionManager.getInstance();
    const session = manager.createSession('black');
    const startingFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

    expect(session.playerColor).toBe('black');
    expect(session.state.fen).not.toBe(startingFen);
    expect(session.state.status).toBe('in-progress');
  });

  it('fails the session when a player deviates from the book', async () => {
    const manager = SessionManager.getInstance();
    const session = manager.createSession('white');
    const response = await manager.playerMove(session.id, 'a3');

    expect(response.status).toBe('failed');
    expect(response.failingMove).toBe('a3');
    expect(response.recommendedMove).toBeDefined();
    expect(response.opening).toBeDefined();
  });

  it('completes a book line when player follows all moves for several plies', async () => {
    const manager = SessionManager.getInstance();
    const session = manager.createSession('white');

    // Follow at least four plies from the selected line.
    const opening = ((manager as unknown as { sessions: Map<string, { opening: { startingMoves: string[] } }> })
      .sessions.get(session.id)?.opening.startingMoves) ?? [];
    const firstTwoPairs = opening.slice(0, 4);

    for (let i = 0; i < firstTwoPairs.length; i += 2) {
      const move = firstTwoPairs[i];
      const result = await manager.playerMove(session.id, move);
      expect(result.status === 'failed').toBe(false);
      if (result.status !== 'in-progress') {
        break;
      }
    }
  });
});
