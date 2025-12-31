
function canEscape(maze: string[][]): boolean {
  const rows = maze.length;
  const cols = maze[0].length;
  const visited = maze.map(r => Array(r.length).fill(false));

  const directions = [
    [0, 1],
    [-1, 0],
    [0, -1],
    [1, 0],
  ]

  let startRow = maze.findIndex(r => r.includes('S'));
  let startCol = maze[startRow]?.findIndex(c => c === 'S');

  const stack: [number, number][] = [];
  stack.push([startRow, startCol]);
  visited[startRow][startCol] = true;

  while (stack.length > 0) {
    const [row, col] = stack.pop()!;

    if (maze[row][col] === 'E') return true;

    for (const direction of directions) {
      const newRow = row + direction[0];
      const newCol = col + direction[1];

      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols && 
        !visited[newRow][newCol] && maze[newRow][newCol] !== '#'
      ) {
        visited[newRow][newCol] = true;
        stack.push([newRow, newCol]);
      }
    }
  }

  return false;
}

console.log(canEscape([
  ['S', '.', '#', '.'],
  ['#', '.', '#', '.'],
  ['.', '.', '.', '.'],
  ['#', '#', '#', 'E']
]))
// → true

console.log(canEscape([
  ['S', '#', '#'],
  ['.', '#', '.'],
  ['.', '#', 'E']
]))
// → false

console.log(canEscape([['S', 'E']]))
// → true

console.log(canEscape([
  ['S', '.', '.', '.', '.'],
  ['#', '#', '#', '#', '.'],
  ['.', '.', '.', '.', '.'],
  ['.', '#', '#', '#', '#'],
  ['.', '.', '.', '.', 'E']
]))
// → true

console.log(canEscape([
  ['S', '.', '.'],
  ['.', '.', '.'],
  ['#', '#', '#'],
  ['.', '.', 'E']
]))
// → false