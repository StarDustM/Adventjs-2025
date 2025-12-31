
function findUnsafeGifts(warehouse: string[]): number {

  const isVigiled = (i: number, j: number, rows: number, cols: number) => {
    for (const dir of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const deltar = i + dir[0];
      const deltac = j + dir[1];
      if (!(deltar < 0 || deltar >= rows || deltac < 0 || deltac >= cols)) {
        if (warehouse[deltar][deltac] === '#') {
          return true;
        }
      }
    }
    return false;
  }
  let gifts = 0;
  const rows = warehouse.length;
  for (let i = 0; i < rows; i++) {
    const cols = warehouse[i].length;
    for (let j = 0; j < cols; j++) {
      if(warehouse[i][j] === '*') {
        if (!isVigiled(i, j, rows, cols)) {
          gifts += 1;
        }
      }
    }
  }
  return gifts;
}

console.log(findUnsafeGifts([
  '.*.',
  '*#*',
  '.*.'
])) // ➞ 0)

// Todos los regalos están junto a una cámara

console.log(findUnsafeGifts([
  '...',
  '.*.',
  '...'
])) // ➞ 1

// Este regalo no tiene cámaras alrededor

console.log(findUnsafeGifts([
  '*.*',
  '...',
  '*#*'
])) // ➞ 2
// Los regalos en las esquinas superiores no tienen cámaras alrededor

console.log(findUnsafeGifts([
  '.....',
  '.*.*.',
  '..#..',
  '.*.*.',
  '.....'
])) // ➞ 4

// Los cuatro regalos no tienen cámaras, porque están en diagonal a la cámara