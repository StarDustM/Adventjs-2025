
function maxDepth (s: string): number {
  let leftBrackets = 0;
  let closed = 0;
  let maxDepth = 0;

  for(const char of s) {
    if(char === '[') {
      leftBrackets += 1;
    } else {
      maxDepth = maxDepth > leftBrackets ? maxDepth : leftBrackets;
      leftBrackets -= 1;
      if (leftBrackets < 0) return -1;
      if (leftBrackets === 0) {
        closed += 1;
      } 
    }
  }
  return leftBrackets === 0 ? maxDepth : -1;
}

console.log(maxDepth('[]')) // -> 1
console.log(maxDepth('[[]]')) // -> 2
console.log(maxDepth('[][]')) // -> 1
console.log(maxDepth('[[][]]')) // -> 2
console.log(maxDepth('[[[]]]')) // -> 3
console.log(maxDepth('[][[]][]')) // -> 2
console.log(maxDepth('][')) // -> -1 (cierra antes de abrir)
console.log(maxDepth('[[[')) // -> -1 (faltan cierres)
console.log(maxDepth('[]]]')) // -> -1 (sobran cierres)
console.log(maxDepth('[][][')) // -> -1 (queda uno sin cerrar)