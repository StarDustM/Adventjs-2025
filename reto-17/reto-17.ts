
function hasFourLights(board: string[][]): boolean {
  const rows = board.length;
  const cols = board[0].length;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c <= cols - 4; c++) {
      const color = board[r][c];
      if (color !== '.' &&
          color === board[r][c + 1] &&
          color === board[r][c + 2] &&
          color === board[r][c + 3]) {
        return true;
      }
    }
  }

  for (let c = 0; c < cols; c++) {
    for (let r = 0; r <= rows - 4; r++) {
      const color = board[r][c];
      if (color !== '.' &&
          color === board[r + 1][c] &&
          color === board[r + 2][c] &&
          color === board[r + 3][c]) {
        return true;
      }
    }
  }
  return false;
}

console.log(hasFourLights([
  ['.', '.', '.', '.', '.'],
  ['R', 'R', 'R', 'R', '.'],
  ['G', 'G', '.', '.', '.']
]))
// true → hay 4 luces rojas en horizontal

console.log(hasFourLights([
  ['.', 'G', '.', '.'],
  ['.', 'G', '.', '.'],
  ['.', 'G', '.', '.'],
  ['.', 'G', '.', '.']
]))
// true → hay 4 luces verdes en vertical

console.log(hasFourLights([
  ['R', 'G', 'R'],
  ['G', 'R', 'G'],
  ['G', 'R', 'G']
]))
// false → no hay 4 luces del mismo color seguidas
//Nota: El tablero puede ser de cualquier tamaño. No hay diagonales.