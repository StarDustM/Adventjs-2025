
type Board = string
type Moves = string
type Result = 'fail' | 'crash' | 'success';

function moveReno(board: Board, moves: Moves): Result {
  const rows = board
    .trim()
    .split('\n')
    .map((row) => row.split(''))
  const numRows = rows.length
  const numCols = rows[0].length

  let rowReno = rows.findIndex((r) => r.includes('@'))
  let colReno = rows[rowReno].findIndex((c) => c.includes('@'))

  const directions: Record<string, [number, number]> = {
    U: [-1, 0],
    D: [1, 0],
    L: [0, -1],
    R: [0, 1]
  }

  for (const move of moves) {
    const currentDirection = directions[move]
    rowReno += currentDirection[0]
    colReno += currentDirection[1]

    if (rowReno < 0 || rowReno >= numRows || colReno < 0 || colReno >= numCols)
      return 'crash'
    if (rows[rowReno][colReno] === '#') return 'crash'
    if (rows[rowReno][colReno] === '*') return 'success'
  }

  return 'fail'
}

let board = `
.....
.*#.*
.@...
.....
`
console.log(moveReno(board, 'D'))
// ➞ 'fail' -> se mueve pero no recoge nada

console.log(moveReno(board, 'U'))
// ➞ 'success' -> recoge algo (*) justo encima

console.log(moveReno(board, 'RU'))
// ➞ 'crash' -> choca contra un obstáculo (#)

console.log(moveReno(board, 'RRRUU'))
// ➞ 'success' -> recoge algo (*)

console.log(moveReno(board, 'DD'))
// ➞ 'crash' -> se choca con la parte de abajo del tablero

console.log(moveReno(board, 'UUU'))
// ➞ 'success' -> recoge algo del suelo (*) y luego se choca por arriba

console.log(moveReno(board, 'RR'))
// ➞ 'fail' -> se mueve pero no recoge nada