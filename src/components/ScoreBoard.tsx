import clsx from 'clsx';
import type { Player, GameStatus } from '@/types';

type ScoreBoardProps = {
  scoreX: number;
  scoreO: number;
  draws: number;
  currentPlayer: Player;
  status: GameStatus;
};

export default function ScoreBoard({ scoreX, scoreO, draws, currentPlayer, status }: ScoreBoardProps) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <ScoreCard
        label="Player X"
        score={scoreX}
        color="#6366f1"
        isActive={status === 'playing' && currentPlayer === 'X'}
        glow="rgba(99,102,241,0.4)"
      />
      <div className="flex flex-col items-center">
        <span className="text-slate-500 text-xs uppercase tracking-widest mb-1">Draws</span>
        <span className="text-2xl font-bold text-slate-400">{draws}</span>
      </div>
      <ScoreCard
        label="Player O"
        score={scoreO}
        color="#f43f5e"
        isActive={status === 'playing' && currentPlayer === 'O'}
        glow="rgba(244,63,94,0.4)"
      />
    </div>
  );
}

type ScoreCardProps = {
  label: string;
  score: number;
  color: string;
  isActive: boolean;
  glow: string;
};

function ScoreCard({ label, score, color, isActive, glow }: ScoreCardProps) {
  return (
    <div
      className={clsx(
        'flex flex-col items-center px-8 py-4 rounded-2xl transition-all duration-300 min-w-[110px]',
      )}
      style={{
        background: isActive
          ? `linear-gradient(135deg, rgba(30,41,59,0.9), rgba(30,41,59,0.7))`
          : 'rgba(30,41,59,0.5)',
        border: isActive ? `1px solid ${color}` : '1px solid rgba(148,163,184,0.1)',
        boxShadow: isActive ? `0 0 20px ${glow}` : 'none',
        transform: isActive ? 'scale(1.05)' : 'scale(1)',
      }}
    >
      <span className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color }}>
        {label}
      </span>
      <span className="text-4xl font-black" style={{ color }}>
        {score}
      </span>
      {isActive && (
        <span className="text-xs text-slate-400 mt-1 animate-pulse">Your turn</span>
      )}
    </div>
  );
}
