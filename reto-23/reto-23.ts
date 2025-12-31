
function minStepsToDeliver(map: string[][]): number {
  const rows = map.length;
  const cols = map[0].length;

  let startPos: [number, number] = [0, 0];
  const houses: [number, number][] = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (map[r][c] === 'S') {
        startPos = [r, c];
      } else if (map[r][c] === 'G') {
        houses.push([r, c]);
      }
    }
  }

  const directions = [[0, 1], [-1, 0], [0, -1], [1, 0]]
  
  const distances = map.map(_ => Array(cols).fill(-1));
  const queue: [number, number][] = [];
  queue.push(startPos);
  distances[startPos[0]][startPos[1]] = 0;

  while (queue.length > 0) {
    const [row, col] = queue.shift()!;

    for (const direction of directions) {
      const newRow = row + direction[0];
      const newCol = col + direction[1];

      if (
        newRow >= 0 && newRow < rows && 
        newCol >= 0 && newCol < cols && 
        distances[newRow][newCol] === -1 && 
        map[newRow][newCol] !== '#'
      ) {
        distances[newRow][newCol] = distances[row][col] + 1;
        queue.push([newRow, newCol]);
      }
    }
  }

  let totals = 0;
  for(const [row, col] of houses) {
    const distance = distances[row][col];
    if (distance === -1) return -1;
    totals += distance;
  }
  return totals;
}

console.log(minStepsToDeliver([
  ['S', '.', 'G'],
  ['.', '#', '.'],
  ['G', '.', '.']
]))
// Resultado: 4

/* 
Explicación:
- Distancia mínima de S (0,0) a G (0,2): 2 pasos
- Distancia mínima de S (0,0) a G (2,0): 2 pasos
- Total: 2 + 2 = 4
*/

console.log(minStepsToDeliver([
  ['S', '#', 'G'],
  ['#', '#', '.'],
  ['G', '.', '.']
]))
// Resultado: -1
// (La casa en (0,2) es inalcanzable por los obstáculos)

console.log(minStepsToDeliver([['S', 'G']]))
// Resultado: 1