import { useState } from 'react';
import type { PlayerColor } from './api/types';
import { ColorSelection } from './components/ColorSelection';
import { MainMenu } from './components/MainMenu';
import { ResultsView } from './components/ResultsView';
import { SessionBoard } from './components/SessionBoard';
import { useSession } from './hooks/useSession';

type View = 'menu' | 'color-selection' | 'session' | 'results';

export default function App() {
  const { session, result, loading, error, start, playMove, skip, reset } = useSession();
  const [view, setView] = useState<View>('menu');

  const gotoMenu = () => {
    reset();
    setView('menu');
  };

  const handleStart = () => setView('color-selection');

  const handleColorSelect = async (color: PlayerColor) => {
    const created = await start(color);
    if (created) {
      setView('session');
    }
  };

  const handleSkip = async () => {
    const response = await skip();
    if (response) {
      setView('results');
    }
  };

  const handleReplay = () => {
    reset();
    setView('color-selection');
  };

  const sessionContent = session ? (
    <SessionBoard
      session={session}
      loading={loading}
      error={error}
      onSubmitMove={async (san) => {
        const response = await playMove(san);
        if (response && response.status !== 'in-progress') {
          setView('results');
        }
      }}
      onSkip={handleSkip}
    />
  ) : null;

  return (
    <div className="app-shell">
      {view === 'menu' ? <MainMenu onStart={handleStart} /> : null}
      {view === 'color-selection' ? (
        <ColorSelection onSelect={handleColorSelect} onCancel={gotoMenu} disabled={loading} />
      ) : null}
      {view === 'session' && sessionContent}
      {view === 'results' && result ? (
        <ResultsView result={result} onReplay={handleReplay} onMenu={gotoMenu} />
      ) : null}
      {loading && <p style={{ marginTop: '1rem' }}>Working...</p>}
      {error && view !== 'session' ? (
        <p role="alert" style={{ color: '#b91c1c', marginTop: '1rem' }}>{error}</p>
      ) : null}
    </div>
  );
}
