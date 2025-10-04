export type PlayerColor = 'white' | 'black';

export interface OpeningLine {
  id: string;
  name: string;
  eco?: string;
  trapName?: string;
  description: string;
  startingMoves: string[]; // SAN moves representing the line
  playerColor: PlayerColor; // color the user plays for this line
}

export interface SessionState {
  fen: string;
  moveNumber: number;
  status: 'in-progress' | 'failed' | 'completed' | 'skipped';
  resolutionReason?: 'success' | 'failure' | 'skip';
  failingMove?: string;
  recommendedMove?: string;
  openingId: string;
}

export interface Session {
  id: string;
  playerColor: PlayerColor;
  state: SessionState;
}
