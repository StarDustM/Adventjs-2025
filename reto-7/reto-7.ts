
function drawTree(height: number, ornament: string, frequency: number): string {
  const baseSize = height * 2 - 1;
  const center = Math.ceil(baseSize / 2);
  
  let tree = '';
  let positions = frequency;
  for (let i = 0; i < height; i++) {
    let line = ' '.repeat(center - i - 1);
    for (let j = 0; j < 2 * i + 1; j++) {
      positions -= 1;
      if (positions === 0) {
        line += ornament;
        positions = frequency;
      } else {
        line += '*';
      }
    }
    tree += `${line}\n`;
  }
  tree += `${' '.repeat(center - 1)}#`
  return tree;
}

console.log(drawTree(5, 'o', 2))
//     *
//    o*o
//   *o*o*
//  o*o*o*o
// *o*o*o*o*
//     #

console.log(drawTree(3, '@', 3))
//   *
//  *@*
// *@**@
//   #

console.log(drawTree(4, '+', 1))
//    +
//   +++
//  +++++
//Просеем+++++++
//    #