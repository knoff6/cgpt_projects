export type PlayerColor = 'white' | 'black';

export interface CreateSessionRequest {
  color: PlayerColor;
}

export interface CreateSessionResponse {
  sessionId: string;
  color: PlayerColor;
  board: string;
  moveNumber: number;
}

export interface MoveResponse {
  sessionId: string;
  board: string;
  moveNumber: number;
  status: 'in-progress' | 'failed' | 'completed' | 'skipped';
  resolutionReason?: 'success' | 'failure' | 'skip';
  moves: string[];
  playerMove?: string;
  computerMove?: string;
  failingMove?: string;
  recommendedMove?: string;
  opening?: {
    id: string;
    name: string;
    eco?: string;
    trapName?: string;
    description: string;
  };
}
