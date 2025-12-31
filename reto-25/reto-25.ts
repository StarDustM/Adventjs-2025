
function execute(code: string): number {
  let value = 0;
  let i = 0;

  const jumps: Record<number, number> = {};
  const stack: number[] = [];

  for (let j = 0; j < code.length; j++) {
    const char = code[j];
    if (char === '[' || char === '{') {
      stack.push(j);
    } else if (char === ']' || char === '}') {
      const openIndex = stack.pop()!;
        jumps[openIndex] = j;
        jumps[j] = openIndex;
    }
  }

  while (i < code.length) {
    const command = code[i];

    if (command === '+') {
      value++;
    } else if (command === '-') {
      value--;
    } else if (command === '[') {
      if (value === 0) i = jumps[i];
    } else if (command === ']') {
      if (value !== 0) i = jumps[i];
    } else if (command === '{') {
      if (value === 0) i = jumps[i];
    }

    i++;
  }

  return value;
}

console.log(execute('+++')) // 3
console.log(execute('+--')) // -1
console.log(execute('>+++[-]')) // 0
console.log(execute('>>>+{++}')) // 3
console.log(execute('+{[-]+}+')) // 2
console.log(execute('{+}{+}{+}')) // 0
console.log(execute('------[+]++')) // 2
console.log(execute('-[++{-}]+{++++}')) // 5