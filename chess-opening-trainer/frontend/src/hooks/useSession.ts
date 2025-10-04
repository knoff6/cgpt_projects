import { useCallback, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { createSession, skipSession, submitMove } from '../api/client';
import type { MoveResponse, PlayerColor } from '../api/types';

export interface ActiveSession {
  sessionId: string;
  color: PlayerColor;
  board: string;
  moveNumber: number;
  moves: string[];
  status: MoveResponse['status'];
  resolutionReason?: MoveResponse['resolutionReason'];
}

export interface SessionResult extends MoveResponse {}

export function useSession() {
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const chess = useMemo(() => new Chess(), []);

  const start = useCallback(async (color: PlayerColor): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const response = await createSession(color);
      chess.load(response.board);
      setSession({
        sessionId: response.sessionId,
        color: response.color,
        board: response.board,
        moveNumber: response.moveNumber,
        moves: [],
        status: 'in-progress'
      });
      setResult(null);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create session');
      return false;
    } finally {
      setLoading(false);
    }
  }, [chess]);

  const playMove = useCallback(async (sanMove: string): Promise<MoveResponse | null> => {
    if (!session) {
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await submitMove(session.sessionId, sanMove);
      chess.load(response.board);

      const updatedSession: ActiveSession = {
        sessionId: response.sessionId,
        color: session.color,
        board: response.board,
        moveNumber: response.moveNumber,
        moves: response.moves,
        status: response.status,
        resolutionReason: response.resolutionReason
      };

      setSession(updatedSession);

      if (response.status !== 'in-progress') {
        setResult(response);
      }
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit move');
      return null;
    } finally {
      setLoading(false);
    }
  }, [chess, session]);

  const skip = useCallback(async (): Promise<MoveResponse | null> => {
    if (!session) {
      return null;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await skipSession(session.sessionId);
      chess.load(response.board);
      setSession({
        sessionId: response.sessionId,
        color: session.color,
        board: response.board,
        moveNumber: response.moveNumber,
        moves: response.moves,
        status: response.status,
        resolutionReason: response.resolutionReason
      });
      setResult(response);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to skip session');
      return null;
    } finally {
      setLoading(false);
    }
  }, [chess, session]);

  const reset = useCallback(() => {
    setSession(null);
    setResult(null);
    setError(null);
    chess.reset();
  }, [chess]);

  return {
    session,
    result,
    error,
    loading,
    start,
    playMove,
    skip,
    reset
  };
}
