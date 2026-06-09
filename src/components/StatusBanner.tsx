import type { Player, GameStatus } from '@/types';

type StatusBannerProps = {
  status: GameStatus;
  winner: Player | null;
  currentPlayer: Player;
};

export default function StatusBanner({ status, winner, currentPlayer }: StatusBannerProps) {
  if (status === 'won' && winner) {
    const color = winner === 'X' ? '#6366f1' : '#f43f5e';
    const glow = winner === 'X' ? 'rgba(99,102,241,0.5)' : 'rgba(244,63,94,0.5)';
    return (
      <div
        className="mb-6 px-8 py-3 rounded-full font-bold text-lg tracking-wide"
        style={{
          color,
          background: `rgba(${winner === 'X' ? '99,102,241' : '244,63,94'},0.15)`,
          border: `1px solid ${color}`,
          boxShadow: `0 0 20px ${glow}`,
        }}
      >
        🎉 Player {winner} wins!
      </div>
    );
  }

  if (status === 'draw') {
    return (
      <div
        className="mb-6 px-8 py-3 rounded-full font-bold text-lg tracking-wide"
        style={{
          color: '#38bdf8',
          background: 'rgba(56,189,248,0.1)',
          border: '1px solid rgba(56,189,248,0.5)',
          boxShadow: '0 0 20px rgba(56,189,248,0.3)',
        }}
      >
        🤝 It&apos;s a Draw!
      </div>
    );
  }

  const color = currentPlayer === 'X' ? '#6366f1' : '#f43f5e';
  return (
    <div className="mb-6 text-slate-400 text-sm tracking-widest uppercase">
      Player{' '}
      <span className="font-bold" style={{ color }}>
        {currentPlayer}
      </span>
      {' '}to play
    </div>
  );
}
