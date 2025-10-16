import React from 'react';
import { CELL_STATE } from '../game/gameLogic';

interface CellProps {
  state: string;
  hasBomb: boolean;
  adjacentBombs: number;
  onClick: () => void;
  onContextMenu: (e: React.MouseEvent) => void;
}

const Cell: React.FC<CellProps> = ({
  state,
  hasBomb,
  adjacentBombs,
  onClick,
  onContextMenu,
}) => {
  const renderContent = () => {
    if (state === CELL_STATE.REVEALED) {
      if (hasBomb) {
        return '💣';
      }
      return adjacentBombs > 0 ? adjacentBombs : '';
    }
    if (state === CELL_STATE.FLAGGED) {
      return '🚩';
    }
    return '';
  };

  return (
    <div
      className={`cell ${state}`}
      onClick={onClick}
      onContextMenu={onContextMenu}
    >
      {renderContent()}
    </div>
  );
};

export default Cell;
