import React, { useState } from 'react';
import { createBoard, CELL_STATE } from '../game/gameLogic';
import Cell from './Cell';
import './Board.css';

const ROWS = 10;
const COLS = 10;
const BOMBS = 10;

const Board: React.FC = () => {
  const [board, setBoard] = useState(createBoard(ROWS, COLS, BOMBS));
  const [gameOver, setGameOver] = useState(false);

  const handleCellClick = (row: number, col: number) => {
    if (gameOver) return;

    const newBoard = [...board];
    const cell = newBoard[row][col];

    if (cell.state !== CELL_STATE.HIDDEN) {
      return;
    }

    if (cell.hasBomb) {
      setGameOver(true);
      // Reveal all bombs
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (newBoard[r][c].hasBomb) {
            newBoard[r][c] = { ...newBoard[r][c], state: CELL_STATE.REVEALED };
          }
        }
      }
      setBoard(newBoard);
      alert('Game Over!');
      return;
    }

    revealCell(newBoard, row, col);
    setBoard(newBoard);
  };

  const revealCell = (board: any[][], row: number, col: number) => {
    if (
      row < 0 ||
      row >= ROWS ||
      col < 0 ||
      col >= COLS ||
      board[row][col].state !== CELL_STATE.HIDDEN
    ) {
      return;
    }

    board[row][col] = { ...board[row][col], state: CELL_STATE.REVEALED };

    if (board[row][col].adjacentBombs === 0) {
      for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
          revealCell(board, row + r, col + c);
        }
      }
    }
  };

  const handleContextMenu = (e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    if (gameOver) return;

    const newBoard = [...board];
    const cell = newBoard[row][col];

    if (cell.state === CELL_STATE.HIDDEN) {
      newBoard[row][col] = { ...cell, state: CELL_STATE.FLAGGED };
    } else if (cell.state === CELL_STATE.FLAGGED) {
      newBoard[row][col] = { ...cell, state: CELL_STATE.HIDDEN };
    }

    setBoard(newBoard);
  };

  const resetGame = () => {
    setBoard(createBoard(ROWS, COLS, BOMBS));
    setGameOver(false);
  };

  return (
    <div>
      <h1>Minesweeper</h1>
      <div
        className="board"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 30px)`,
        }}
      >
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              {...cell}
              onClick={() => handleCellClick(rowIndex, colIndex)}
              onContextMenu={(e) => handleContextMenu(e, rowIndex, colIndex)}
            />
          ))
        )}
      </div>
      <button onClick={resetGame}>New Game</button>
    </div>
  );
};

export default Board;
