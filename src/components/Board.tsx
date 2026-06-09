import clsx from 'clsx';
import type { BoardState, Player, GameStatus } from '@/types';
import Cell from '@/components/Cell';

type BoardProps = {
  board: BoardState;
  winningLine: number[] | null;
  onCellClick: (index: number) => void;
  status: GameStatus;
  currentPlayer: Player;
};

export default function Board({ board, winningLine, onCellClick, status }: BoardProps) {
  return (
    <div
      className={clsx(
        'grid gap-3 p-4 rounded-2xl',
        'grid-cols-3'
      )}
      style={{
        background: 'rgba(30,41,59,0.8)',
        border: '1px solid rgba(148,163,184,0.1)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      }}
    >
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          index={index}
          isWinning={winningLine ? winningLine.includes(index) : false}
          onClick={() => onCellClick(index)}
          disabled={status !== 'playing' || cell !== null}
        />
      ))}
    </div>
  );
}
