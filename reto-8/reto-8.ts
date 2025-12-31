
function findUniqueToy(toy: string): string {
  const counts: Record<string, number> = {};

  for (const ch of toy) {
    const lower = ch.toLowerCase();
    counts[lower] = (counts[lower] ?? 0) + 1;
  }

  for (const ch of toy) {
    if (counts[ch.toLowerCase()] === 1) {
      return ch;
    }
  }
  return '';
}

console.log(findUniqueToy('Gift')) // 'G'
console.log(findUniqueToy('sS')) // ''
console.log(findUniqueToy('reindeeR')) // 'i'
console.log(findUniqueToy('AaBbCc')) // ''
console.log(findUniqueToy('abcDEF')) // 'a'
console.log(findUniqueToy('aAaAaAF')) // 'F'
console.log(findUniqueToy('sTreSS')) // 'T'
console.log(findUniqueToy('z')) // 'z'