interface MainMenuProps {
  onStart: () => void;
}

export function MainMenu({ onStart }: MainMenuProps) {
  return (
    <div className="card stack" role="group" aria-label="Main menu">
      <h1 className="heading">Chess Opening Trainer</h1>
      <p>Sharpen your opening repertoire against a perfect-play engine and learn critical traps along the way.</p>
      <button onClick={onStart}>Start Training</button>
    </div>
  );
}
