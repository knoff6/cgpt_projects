import type { PlayerColor } from '../api/types';

interface ColorSelectionProps {
  onSelect: (color: PlayerColor) => void;
  onCancel: () => void;
  disabled?: boolean;
}

export function ColorSelection({ onSelect, onCancel, disabled }: ColorSelectionProps) {
  return (
    <div className="card stack" role="group" aria-label="Color selection">
      <h2 className="heading">Choose Your Side</h2>
      <p>Select a color to determine which openings you will play through this session.</p>
      <div className="stack" style={{ flexDirection: 'row', gap: '1rem', flexWrap: 'wrap' }}>
        <button onClick={() => onSelect('white')} disabled={disabled}>Play as White</button>
        <button onClick={() => onSelect('black')} disabled={disabled}>Play as Black</button>
        <button className="secondary" onClick={onCancel} disabled={disabled}>Back</button>
      </div>
    </div>
  );
}
