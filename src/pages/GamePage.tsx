import Board from '@/components/Board';
import ScoreBoard from '@/components/ScoreBoard';
import StatusBanner from '@/components/StatusBanner';
import { useGame } from '@/hooks/useGame';
import { RotateCcw, RefreshCw } from 'lucide-react';

export default function GamePage() {
  const { state, handleCellClick, resetGame, resetAll } = useGame();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}
    >
      <h1 className="text-5xl font-extrabold tracking-tight mb-2"
        style={{ color: '#38bdf8', textShadow: '0 0 30px rgba(56,189,248,0.4)' }}
      >
        Tic-Tac-Toe
      </h1>
      <p className="text-slate-400 text-sm mb-8 tracking-widest uppercase">Two Player Game</p>

      <ScoreBoard
        scoreX={state.scoreX}
        scoreO={state.scoreO}
        draws={state.draws}
        currentPlayer={state.currentPlayer}
        status={state.status}
      />

      <StatusBanner status={state.status} winner={state.winner} currentPlayer={state.currentPlayer} />

      <Board
        board={state.board}
        winningLine={state.winningLine}
        onCellClick={handleCellClick}
        status={state.status}
        currentPlayer={state.currentPlayer}
      />

      <div className="flex gap-4 mt-8">
        <button
          onClick={resetGame}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200 active:scale-95"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 15px rgba(99,102,241,0.4)' }}
        >
          <RotateCcw size={18} />
          New Round
        </button>
        <button
          onClick={resetAll}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-300 border border-slate-600 transition-all duration-200 hover:border-slate-400 hover:text-white active:scale-95"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          <RefreshCw size={18} />
          Reset All
        </button>
      </div>
    </div>
  );
}
