
function dropGifts(warehouse: string[][], drops: number[]): string[][] {
  const rows = warehouse.length;

  for (const col of drops) {
    let i = 0;
    while (i < rows - 1 && warehouse[i + 1][col] !== '#') {
      i += 1;
    }
    if (warehouse[i][col] === '.') {
      warehouse[i][col] = '#';
    }
  }
  return warehouse;
}

console.log(dropGifts(
  [
    ['.', '.', '.'],
    ['.', '#', '.'],
    ['#', '#', '.']
  ],
  [0]
))
/*
[
  ['.', '.', '.'],
  ['#', '#', '.'],
  ['#', '#', '.']
]
*/

console.log(dropGifts(
  [
    ['.', '.', '.'],
    ['#', '#', '.'],
    ['#', '#', '#']
  ],
  [0, 2]
))
/*
[
  ['#', '.', '.'],
  ['#', '#', '#'],
  ['#', '#', '#']
]
*/

console.log(dropGifts(
  [
    ['.', '.', '.'],
    ['.', '.', '.'],
    ['.', '.', '.']
  ],
  [0, 1, 2]
))
/*
[
  ['.', '.', '.'],
  ['.', '.', '.'],
  ['#', '#', '#']
]
*/

console.log(dropGifts(
  [
    ['#', '#'],
    ['#', '#']
  ],
  [0, 0]
))
/*
[
  ['#', '#'],
  ['#', '#']
]
*/