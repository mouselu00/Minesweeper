export const CELL_STATE = {
  HIDDEN: 'hidden',
  REVEALED: 'revealed',
  FLAGGED: 'flagged',
};

export const createBoard = (rows: number, cols: number, bombs: number) => {
  const board = Array(rows)
    .fill(null)
    .map(() =>
      Array(cols).fill({
        state: CELL_STATE.HIDDEN,
        hasBomb: false,
        adjacentBombs: 0,
      })
    );

  let bombsPlaced = 0;
  while (bombsPlaced < bombs) {
    const row = Math.floor(Math.random() * rows);
    const col = Math.floor(Math.random() * cols);
    if (!board[row][col].hasBomb) {
      board[row][col] = { ...board[row][col], hasBomb: true };
      bombsPlaced++;
    }
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (board[row][col].hasBomb) {
        continue;
      }
      let adjacentBombs = 0;
      for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
          if (r === 0 && c === 0) {
            continue;
          }
          const newRow = row + r;
          const newCol = col + c;
          if (
            newRow >= 0 &&
            newRow < rows &&
            newCol >= 0 &&
            newCol < cols &&
            board[newRow][newCol].hasBomb
          ) {
            adjacentBombs++;
          }
        }
      }
      board[row][col] = { ...board[row][col], adjacentBombs };
    }
  }

  return board;
};
