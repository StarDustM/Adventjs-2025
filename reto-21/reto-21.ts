
function clearGifts(warehouse: string[][], drops: number[]): string[][] {
  const cols = warehouse[0].length;

  for (const colIndex of drops) {
    let placedRow = -1;
    
    for (let r = warehouse.length - 1; r >= 0; r--) {
      if (warehouse[r][colIndex] === '.') {
        warehouse[r][colIndex] = '#';
        placedRow = r;
        break;
      }
    }

    if (placedRow !== -1) {
      if (warehouse[placedRow].every(cell => cell === '#')) {
        warehouse.splice(placedRow, 1);
        warehouse.unshift(new Array(cols).fill('.'));
      }
    }
  }

  return warehouse;
}

console.log(clearGifts(
  [
    ['.', '.', '.'],
    ['.', '.', '.'],
    ['#', '.', '#']
  ],
  [1]
))
/*
1. El regalo cae en la columna 1
2. La fila 2 se convierte en [# # #].
3. La fila 2 está completa, el robot la limpia.
6. Se añade una nueva fila vacía en la posición 0.

Resultado:
[
  ['.', '.', '.'],
  ['.', '.', '.'],
  ['.', '.', '.']
]
*/

console.log(clearGifts(
  [
    ['.', '.', '#'],
    ['#', '.', '#'],
    ['#', '.', '#']
  ],
  [0, 1, 2]
))

/*
1. El regalo cae en la columna 0
2. El regalo cae en la columna 1
3. La fila 2 se convierte en [# # #]
4. La fila 2 está completa, el robot la limpia

Por ahora queda así:
[
  ['.', '.', '.']
  ['#', '.', '#'],
  ['#', '.', '#'],
]

5. El regalo cae en la columna 2

Resultado:
[
  ['.', '.', '#'],
  ['#', '.', '#'],
  ['#', '.', '#']
]
*/