
function drawGift(size: number, symbol: string): string {
  if (size < 2) return '';
  let gift = `${symbol.repeat(size)}
`;
  for (let i = 0; i < size - 2; i++) {
    gift += `${symbol}${' '.repeat(size - 2)}${symbol}
`;
  }
  gift += `${symbol.repeat(size)}`;
  return gift;
}

// 🧩 Ejemplos
const g1 = drawGift(4, '*')
console.log(g1)
/*
 ****
 *  *
 *  *
 ****
 */

const g2 = drawGift(3, '#')
console.log(g2)
/*
###
# #
###
*/

const g3 = drawGift(2, '-')
console.log(g3)
/*
--
--
*/

const g4 = drawGift(1, '+')
console.log(g4)
// ""  pobre becario…