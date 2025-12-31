
type Glove = { hand: 'L' | 'R'; color: string }

function matchGloves(gloves: Glove[]): string[] {
  const leftHandedGloves: Record<string, number> = {}
  const rightHandedGloves: Record<string, number> = {}
  const pairs: string[] = []

  const addPair = (color: string) => {
    rightHandedGloves[color]!--;
    leftHandedGloves[color]!--;
    pairs.push(color);
  }

  gloves.forEach(({ hand, color }) => {
    if (hand == 'L') {
      leftHandedGloves[color] = (leftHandedGloves[color] || 0) + 1;
      if (rightHandedGloves[color]) {
        addPair(color);
      }
    } else {
      rightHandedGloves[color] = (rightHandedGloves[color] || 0) + 1;
      if (leftHandedGloves[color]) {
        addPair(color);
      }
    }
  })
  console.log(pairs);
  return pairs;
}

// 🧩 Ejemplos
const gloves: Glove[] = [
  { hand: 'L', color: 'red' },
  { hand: 'R', color: 'red' },
  { hand: 'R', color: 'green' },
  { hand: 'L', color: 'blue' },
  { hand: 'L', color: 'green' }
]

console.log(matchGloves(gloves))
// ["red", "green"]

const gloves2: Glove[] = [
  { hand: 'L', color: 'gold' },
  { hand: 'R', color: 'gold' },
  { hand: 'L', color: 'gold' },
  { hand: 'L', color: 'gold' },
  { hand: 'R', color: 'gold' }
]

console.log(matchGloves(gloves2))
// ["gold", "gold"]

const gloves3: Glove[] = [
  { hand: 'L', color: 'red' },
  { hand: 'R', color: 'green' },
  { hand: 'L', color: 'blue' }
]

console.log(matchGloves(gloves3))
// []

const gloves4: Glove[] = [
  { hand: 'L', color: 'green' },
  { hand: 'L', color: 'red' },
  { hand: 'R', color: 'red' },
  { hand: 'R', color: 'green' }
]

console.log(matchGloves(gloves4))
// ['red', 'green']