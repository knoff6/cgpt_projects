import { Router } from 'express';
import { SessionManager } from '../session/SessionManager.js';

export const sessionRouter = Router();
const manager = SessionManager.getInstance();

sessionRouter.post('/', (req, res) => {
  const { color } = req.body ?? {};
  if (color !== 'white' && color !== 'black') {
    return res.status(400).json({ error: 'color must be "white" or "black"' });
  }

  const session = manager.createSession(color);
  return res.status(201).json({
    sessionId: session.id,
    color: session.playerColor,
    board: session.state.fen,
    moveNumber: session.state.moveNumber
  });
});

sessionRouter.post('/:sessionId/move', async (req, res) => {
  const { sessionId } = req.params;
  const { move } = req.body ?? {};

  if (typeof move !== 'string') {
    return res.status(400).json({ error: 'move must be algebraic string' });
  }

  try {
    const result = await manager.playerMove(sessionId, move);
    return res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown error';
    return res.status(400).json({ error: message });
  }
});

sessionRouter.post('/:sessionId/skip', (req, res) => {
  const { sessionId } = req.params;

  const result = manager.skipSession(sessionId);
  if (!result) {
    return res.status(404).json({ error: 'session not found' });
  }

  return res.json(result);
});
