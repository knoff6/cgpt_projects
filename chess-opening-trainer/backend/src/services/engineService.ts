import Stockfish from 'stockfish';

interface EngineRequest {
  fen: string;
  depth?: number;
  movetime?: number;
}

interface EngineResponse {
  bestMove: string | null;
  pv?: string;
  evaluation?: number;
}

export class EngineService {
  private static instance: EngineService;

  // Stockfish typings are limited; using generic worker type keeps things simple for now.
  private engine: ReturnType<typeof Stockfish> | null = null;

  static getInstance(): EngineService {
    if (!this.instance) {
      this.instance = new EngineService();
    }
    return this.instance;
  }

  async init(): Promise<void> {
    if (!this.engine) {
      this.engine = Stockfish();
      this.engine.postMessage('uci');
      // Fire and forget basic init; consumers await readiness via readyok message later if needed.
      this.engine.postMessage('isready');
    }
  }

  async getBestMove({ fen, depth = 18, movetime }: EngineRequest): Promise<EngineResponse> {
    await this.init();

    if (!this.engine) {
      return { bestMove: null };
    }

    return new Promise((resolve) => {
      let resolved = false;

      const handleMessage = (event: { data: string }) => {
        const { data } = event;
        if (typeof data === 'string' && data.startsWith('bestmove')) {
          const [, move, ...rest] = data.split(' ');
          const pvIndex = rest.indexOf('pv');
          const pv = pvIndex !== -1 ? rest.slice(pvIndex + 1).join(' ') : undefined;
          resolved = true;
          if (this.engine) {
            this.engine.onmessage = null;
          }
          resolve({ bestMove: move === '(none)' ? null : move, pv });
        }
      };

      if (this.engine) {
        this.engine.onmessage = handleMessage as unknown as (event: { data: string }) => void;
      }
      this.engine.postMessage('ucinewgame');
      this.engine.postMessage(`position fen ${fen}`);
      const limits = movetime ? `movetime ${movetime}` : `depth ${depth}`;
      this.engine.postMessage(`go ${limits}`);

      // Safety timeout – if engine does not respond, resolve gracefully.
      setTimeout(() => {
        if (!resolved) {
          if (this.engine) {
            this.engine.onmessage = null;
          }
          resolve({ bestMove: null });
        }
      }, 1000 + (movetime ?? depth * 50));
    });
  }
}
