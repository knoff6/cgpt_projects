import { OPENING_LINES } from '../data/openings.js';
import { OpeningLine, PlayerColor } from '../types/session.js';

export class OpeningSelectionService {
  private static cache: Record<PlayerColor, OpeningLine[]> = OpeningSelectionService.initialize();

  private static rotationIndex: Record<PlayerColor, number> = {
    white: 0,
    black: 0
  };

  private static initialize(): Record<PlayerColor, OpeningLine[]> {
    const shuffle = (lines: OpeningLine[]) => {
      const copy = [...lines];
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    return {
      white: shuffle(OPENING_LINES.filter((line) => line.playerColor === 'white')),
      black: shuffle(OPENING_LINES.filter((line) => line.playerColor === 'black'))
    };
  }

  static next(color: PlayerColor): OpeningLine {
    const options = this.cache[color];
    if (options.length === 0) {
      throw new Error(`No openings configured for color: ${color}`);
    }

    // Simple round-robin shuffle by rotating array when exhausted.
    const index = this.rotationIndex[color];
    const opening = options[index % options.length];
    this.rotationIndex[color] = (index + 1) % options.length;
    return opening;
  }
}
