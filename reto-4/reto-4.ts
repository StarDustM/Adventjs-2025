
function decodeSantaPin(code: string): string | null {
  
  const regex = /\[(.*?)\]/g;
  const blocks = code.match(regex);
  
  if (!blocks 
    || blocks.length !== 4 
    || blocks[0].slice(1, -1) === '<') return null;
  
  let pin = '';
  blocks.forEach((block) => {
    const expression = block.slice(1, -1);
    if (expression === '<') {
      pin += pin[pin.length - 1];
    } else {
      let digit = Number(expression[0]);
      for (let i = 1; i < expression.length; i++) {
        if (expression[i] === '+') {
          digit = (digit + 1) % 10;
        } else if (expression[i] === '-') {
          digit = (digit + 9) % 10;
        }
      }
      pin += digit.toString();
    }
  });
  console.log(pin);
  return pin;
}

console.log(decodeSantaPin('[1++][2-][3+][<]'))
// "3144"

console.log(decodeSantaPin('[9+][0-][4][<]'))
// "0944"

console.log(decodeSantaPin('[1+][2-]'))
console.log(decodeSantaPin("[1++] [3--] [<] [5+]"))
// null (solo 2 dígitos)