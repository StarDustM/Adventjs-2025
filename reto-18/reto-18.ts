
function hasFourInARow(board: string[][]): boolean {
  const rows = board.length;
  const cols = board[0].length;

  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1]
  ];

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const cell = board[i][j];
      if (cell !== '.') {
        for (const [deltaRow, deltaCol] of directions) {
          let count = 1;
          let r = i + deltaRow;
          let c = j + deltaCol;
          while (r >= 0 && r < rows && c >= 0 && c < cols && board[r][c] === cell) {
            count++;
            if (count === 4) return true;
            r += deltaRow;
            c += deltaCol;
          }
        }
      }
    }
  }

  return false;
}

console.log(hasFourInARow([
  ['R', '.', '.', '.'],
  ['.', 'R', '.', '.'],
  ['.', '.', 'R', '.'],
  ['.', '.', '.', 'R']
]))
// true → hay 4 luces rojas en diagonal ↘

console.log(hasFourInARow([
  ['.', '.', '.', 'G'],
  ['.', '.', 'G', '.'],
  ['.', 'G', '.', '.'],
  ['G', '.', '.', '.']
]))
// true → hay 4 luces verdes en diagonal ↙

console.log(hasFourInARow([
  ['R', 'R', 'R', 'R'],
  ['G', 'G', '.', '.'],
  ['.', '.', '.', '.'],
  ['.', '.', '.', '.']
]))
// true → hay 4 luces rojas en horizontal

console.log(hasFourInARow([
  ['R', 'G', 'R'],
  ['G', 'R', 'G'],
  ['G', 'R', 'G']
]))
// false → no hay 4 luces del mismo color seguidas