import type { SessionResult } from '../hooks/useSession';

interface ResultsViewProps {
  result: SessionResult;
  onReplay: () => void;
  onMenu: () => void;
}

export function ResultsView({ result, onReplay, onMenu }: ResultsViewProps) {
  const { opening, resolutionReason, failingMove, recommendedMove } = result;

  return (
    <div className="card results">
      <h2 className="heading">Session Summary</h2>
      <p>
        Outcome: <strong>{(resolutionReason ?? 'unknown').toUpperCase()}</strong>
      </p>
      {opening ? (
        <div>
          <h3>{opening.name}</h3>
          <p>{opening.description}</p>
          <ul>
            {opening.eco ? <li>ECO Code: {opening.eco}</li> : null}
            {opening.trapName ? <li>Trap: {opening.trapName}</li> : null}
          </ul>
        </div>
      ) : (
        <p>Opening data unavailable for this session.</p>
      )}
      {result.status === 'failed' ? (
        <div>
          <h3>Critical Moment</h3>
          <p>Your move: <strong>{failingMove}</strong></p>
          <p>Recommended: <strong>{recommendedMove}</strong></p>
        </div>
      ) : null}
      <div className="stack" style={{ flexDirection: 'row', gap: '1rem', flexWrap: 'wrap' }}>
        <button onClick={onReplay}>New Game</button>
        <button className="secondary" onClick={onMenu}>Main Menu</button>
      </div>
    </div>
  );
}
