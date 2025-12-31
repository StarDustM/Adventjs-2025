
type Factory = string[];
type Result = 'completed' | 'broken' | 'loop';

function runFactory(factory: Factory): Result {
  const directions: Record<string, [number, number]> = {
    '^': [-1, 0],
    'v': [1, 0],
    '<': [0, -1],
    '>': [0, 1]
  }
  const rows = factory.length;
  const cols = factory[0].length;

  let currentRow = 0;
  let currentCol = 0;
  let currentCell = factory[currentRow][currentCol];

  const visited = factory.map(_ => Array(cols).fill(false));

  const isBroken = () =>
    currentRow < 0 || currentRow >= rows || currentCol < 0 || currentCol >= cols;
  
  const isCompleted = () => currentCell == '.';
  
  const isLoop = () => visited[currentRow][currentCol];

  while (!isCompleted() && !isBroken() && !isLoop()) {
    visited[currentRow][currentCol] = true;
    currentRow += directions[currentCell][0]
    currentCol += directions[currentCell][1]
    if (!isBroken()) {
      currentCell = factory[currentRow][currentCol];
    }
  }
  if (isCompleted()) return 'completed';
  if (isBroken()) return 'broken';
  return 'loop';
}

console.log(runFactory(['>>.'])) // 'completed'
console.log(runFactory(['>>v','..<']) )// 'completed'
console.log(runFactory(['>v.','^..'])) // 'completed'
console.log(runFactory(['>>>'])) // 'broken'
console.log(runFactory(['>>v', '<<<'])) // 'broken'
console.log(runFactory(['^'])) // 'broken'
console.log(runFactory(['>><'])) // 'loop'
console.log(runFactory(['v.','^.'])) // 'loop'
console.log(runFactory(['>v', '^<'])) // 'loop'