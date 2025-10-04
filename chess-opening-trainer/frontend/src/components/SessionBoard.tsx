import { useMemo } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import type { ActiveSession } from '../hooks/useSession';

interface SessionBoardProps {
  session: ActiveSession;
  loading: boolean;
  error: string | null;
  onSubmitMove: (san: string) => void;
  onSkip: () => void;
}

export function SessionBoard({ session, loading, error, onSubmitMove, onSkip }: SessionBoardProps) {
  const formattedMoves = useMemo(() => {
    const pairs: Array<{ ply: number; white?: string; black?: string }> = [];
    for (let i = 0; i < session.moves.length; i += 2) {
      pairs.push({
        ply: Math.floor(i / 2) + 1,
        white: session.moves[i],
        black: session.moves[i + 1]
      });
    }
    return pairs;
  }, [session.moves]);

  const position = session.board;

  const handleDrop = (source: string, target: string, piece: string): boolean => {
    if (loading) {
      return false;
    }

    const game = new Chess();
    game.load(position);
    const needsPromotion = piece.toLowerCase() === 'wp' && target.endsWith('8')
      ? true
      : piece.toLowerCase() === 'bp' && target.endsWith('1');
    const move = game.move({ from: source, to: target, promotion: needsPromotion ? 'q' : undefined });

    if (!move) {
      return false;
    }

    onSubmitMove(move.san);
    return true;
  };

  return (
    <div className="card session-layout" aria-live="polite">
      <div className="stack">
        <h2 className="heading">Training Session</h2>
        <Chessboard
          position={position}
          boardOrientation={session.color}
          customBoardStyle={{ borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.15)' }}
          arePiecesDraggable={!loading && session.status === 'in-progress'}
          onPieceDrop={handleDrop}
        />
        <div className="stack">
          <button
            className="secondary"
            onClick={onSkip}
            disabled={loading || session.status !== 'in-progress'}
          >
            Next Game
          </button>
          {error ? <span role="alert" style={{ color: '#b91c1c' }}>{error}</span> : null}
        </div>
      </div>
      <div className="stack">
        <section>
          <h3>Move History</h3>
          <div className="moves-list">
            {formattedMoves.length === 0 ? (
              <p>No moves played yet.</p>
            ) : (
              <table>
                <tbody>
                  {formattedMoves.map((row) => (
                    <tr key={row.ply}>
                      <td style={{ paddingRight: '0.5rem', fontWeight: 600 }}>{row.ply}.</td>
                      <td style={{ paddingRight: '1rem' }}>{row.white ?? ''}</td>
                      <td>{row.black ?? ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
        <section>
          <h3>Session Status</h3>
          <p>Status: <strong>{session.status.split('-').join(' ')}</strong></p>
          {session.resolutionReason ? (
            <p>Resolution: <strong>{session.resolutionReason}</strong></p>
          ) : null}
        </section>
      </div>
    </div>
  );
}
