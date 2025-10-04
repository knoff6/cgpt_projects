import { randomUUID } from 'node:crypto';
import { Chess, Move } from 'chess.js';
import { OpeningSelectionService } from '../services/openingSelectionService.js';
import { OpeningLine, PlayerColor, Session } from '../types/session.js';

interface SessionRecord {
  session: Session;
  opening: OpeningLine;
  chess: Chess;
  nextMoveIndex: number;
}

interface MoveResponse {
  sessionId: string;
  board: string;
  moveNumber: number;
  status: Session['state']['status'];
  resolutionReason?: Session['state']['resolutionReason'];
  moves: string[];
  playerMove?: string;
  computerMove?: string;
  failingMove?: string;
  recommendedMove?: string;
  opening?: Omit<OpeningLine, 'startingMoves' | 'playerColor'>;
}

export class SessionManager {
  private static instance: SessionManager;

  private sessions = new Map<string, SessionRecord>();

  static getInstance(): SessionManager {
    if (!this.instance) {
      this.instance = new SessionManager();
    }
    return this.instance;
  }

  createSession(color: PlayerColor): Session {
    const opening = OpeningSelectionService.next(color);
    const chess = new Chess();
    const id = randomUUID();

    const session: Session = {
      id,
      playerColor: color,
      state: {
        fen: chess.fen(),
        moveNumber: 1,
        status: 'in-progress',
        openingId: opening.id
      }
    };

    const record: SessionRecord = {
      session,
      opening,
      chess,
      nextMoveIndex: 0
    };

    // If the player is black, the computer (white) must make the first move from the opening book.
    if (color === 'black') {
      this.forceComputerMove(record);
    }

    this.updateState(record);
    this.sessions.set(id, record);
    return session;
  }

  async playerMove(sessionId: string, sanMove: string): Promise<MoveResponse> {
    const record = this.sessions.get(sessionId);
    if (!record) {
      throw new Error('session not found');
    }

    if (record.session.state.status !== 'in-progress') {
      throw new Error('session already resolved');
    }

    const expected = record.opening.startingMoves[record.nextMoveIndex];

    if (!expected) {
      // No more moves in book for the player; treat as success.
      this.markSuccess(record);
      return this.buildResponse(record);
    }

    if (!this.matchesBookMove(expected, sanMove)) {
      this.markFailure(record, sanMove, expected);
      return this.buildResponse(record);
    }

    const move = record.chess.move(sanMove, { sloppy: true });
    if (!move) {
      this.markFailure(record, sanMove, expected);
      return this.buildResponse(record);
    }

    record.nextMoveIndex += 1;
    this.updateState(record);

    const computerMove = this.forceComputerMove(record);
    this.updateState(record);

    if (!computerMove || this.hasReachedSuccess(record)) {
      this.markSuccess(record);
    }

    return this.buildResponse(record, this.toSan(move), computerMove ? this.toSan(computerMove) : undefined);
  }

  skipSession(sessionId: string): MoveResponse | null {
    const record = this.sessions.get(sessionId);
    if (!record) {
      return null;
    }

    record.session.state.status = 'skipped';
    record.session.state.resolutionReason = 'skip';
    this.updateState(record);

    return this.buildResponse(record);
  }

  private forceComputerMove(record: SessionRecord): Move | null {
    const expected = record.opening.startingMoves[record.nextMoveIndex];
    if (!expected) {
      return null;
    }

    const move = record.chess.move(expected, { sloppy: true });
    if (move) {
      record.nextMoveIndex += 1;
    }
    return move ?? null;
  }

  private hasReachedSuccess(record: SessionRecord): boolean {
    const plies = record.chess.history().length;
    const fullMoves = Math.floor(plies / 2);
    return fullMoves >= 10 || record.nextMoveIndex >= record.opening.startingMoves.length;
  }

  private markSuccess(record: SessionRecord): void {
    record.session.state.status = 'completed';
    record.session.state.resolutionReason = 'success';
  }

  private markFailure(record: SessionRecord, failingMove: string, recommended: string): void {
    record.session.state.status = 'failed';
    record.session.state.resolutionReason = 'failure';
    record.session.state.failingMove = failingMove;
    record.session.state.recommendedMove = recommended;
  }

  private matchesBookMove(expected: string, actual: string): boolean {
    return expected.replace(/[#\+]/g, '') === actual.replace(/[#\+]/g, '');
  }

  private updateState(record: SessionRecord): void {
    record.session.state.fen = record.chess.fen();
    record.session.state.moveNumber = record.chess.moveNumber();
  }

  private buildResponse(
    record: SessionRecord,
    playerMove?: string,
    computerMove?: string
  ): MoveResponse {
    const { session } = record;
    const revealOpening = session.state.status !== 'in-progress';

    const response: MoveResponse = {
      sessionId: session.id,
      board: session.state.fen,
      moveNumber: session.state.moveNumber,
      status: session.state.status,
      resolutionReason: session.state.resolutionReason,
      moves: record.chess.history()
    };

    if (playerMove) {
      response.playerMove = playerMove;
    }

    if (computerMove) {
      response.computerMove = computerMove;
    }

    if (session.state.status === 'failed') {
      response.failingMove = session.state.failingMove;
      response.recommendedMove = session.state.recommendedMove;
    }

    if (revealOpening) {
      response.opening = {
        id: record.opening.id,
        name: record.opening.name,
        eco: record.opening.eco,
        trapName: record.opening.trapName,
        description: record.opening.description
      };
    }

    return response;
  }

  private toSan(move: Move): string {
    return move.san;
  }
}
