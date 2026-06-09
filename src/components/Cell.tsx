import clsx from 'clsx';
import type { CellValue } from '@/types';

type CellProps = {
  value: CellValue;
  index: number;
  isWinning: boolean;
  onClick: () => void;
  disabled: boolean;
};

export default function Cell({ value, isWinning, onClick, disabled }: CellProps) {
  const isEmpty = value === null;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'w-28 h-28 rounded-xl flex items-center justify-center text-5xl font-black transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-sky-400',
        {
          'cursor-pointer hover:scale-105 active:scale-95': !disabled && isEmpty,
          'cursor-default': disabled || !isEmpty,
        }
      )}
      style={{
        background: isWinning
          ? 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(244,63,94,0.3))'
          : 'rgba(51,65,85,0.9)',
        border: isWinning
          ? '2px solid rgba(99,102,241,0.8)'
          : '1px solid rgba(148,163,184,0.15)',
        boxShadow: isWinning
          ? '0 0 20px rgba(99,102,241,0.4), inset 0 0 20px rgba(99,102,241,0.1)'
          : '0 2px 8px rgba(0,0,0,0.3)',
        color: value === 'X' ? '#6366f1' : value === 'O' ? '#f43f5e' : 'transparent',
        textShadow: value
          ? value === 'X'
            ? '0 0 20px rgba(99,102,241,0.8)'
            : '0 0 20px rgba(244,63,94,0.8)'
          : 'none',
      }}
    >
      {value}
    </button>
  );
}
