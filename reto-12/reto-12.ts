
function elfBattle(elf1: string, elf2: string): number {
  let life1 = 3;
  let life2 = 3;

  const dmg = (atk: string, def: string): number => {
    if (atk === "A") return def === "B" ? 0 : 1;
    if (atk === "F") return 2;
    return 0;
  };

  const rounds = Math.max(elf1.length, elf2.length);
  for (let i = 0; i < rounds; i++) {
    const move1 = elf1[i];
    const move2 = elf2[i];
    life1 -= dmg(move2, move1);
    life2 -= dmg(move1, move2);
    if (life1 <= 0 || life2 <= 0) break;
  }

  if (life1 <= 0 && life2 <= 0) return 0;
  if (life1 <= 0) return 2;
  if (life2 <= 0) return 1;
  return life1 === life2 ? 0 : life1 > life2 ? 1 : 2;
}

function elfBattle2(elf1: string, elf2: string): number {
  let life1 = 3;
  let life2 = 3;

  const getMove = (s: string, i: number) => s[i] ?? "";

  const damage = (atk: string, def: string): number =>
    atk === "F" ? 2 : atk === "A" && def !== "B" ? 1 : 0;

  const rounds = Math.max(elf1.length, elf2.length);

  for (let i = 0; i < rounds && life1 > 0 && life2 > 0; i++) {
    const m1 = getMove(elf1, i);
    const m2 = getMove(elf2, i);
    life1 -= damage(m2, m1);
    life2 -= damage(m1, m2);
  }
  const evaluateResult = (l1: number, l2: number): number => {
    if (l1 === l2) return 0;
    if (l1 <= 0) return 2;
    if (l2 <= 0) return 1;
    return l1 > l2 ? 1 : 2;
  };

  return evaluateResult(life1, life2);
}



console.log(elfBattle('A', 'B'))
// Ronda 1: A vs B -> Elfo 2 bloquea
// Resultado: Elfo 1 = 3 de vida
//            Elfo 2 = 3 de vida
// → 0

console.log(elfBattle('F', 'B'))
// Ronda 1: F vs B -> Elfo 2 recibe 2 de daño (F no se bloquea)
// Resultado: Elfo 1 = 3 de vida
//            Elfo 2 = 1 de vida
// → 1

console.log(elfBattle('AAB', 'BBA'))
// R1: A vs B → Elfo 2 bloquea
// R2: A vs B → Elfo 2 bloquea
// R3: B vs A → Elfo 1 bloquea
// Resultado: Elfo 1 = 3, Elfo 2 = 3
// → 0

console.log(elfBattle('AFA', 'BBA'))
// R1: A vs B → Elfo 2 bloquea
// R2: F vs B → Elfo 2 recibe 2 de daño (F no se bloquea)
// R3: A vs A → ambos -1
// Resultado: Elfo 1 = 2, Elfo 2 = 0
// → 1

console.log(elfBattle('AFAB', 'BBAF'))
// R1: A vs B → Elfo 2 bloquea
// R2: F vs B → Elfo 2 recibe 2 de daño (F no se bloquea)
// R3: A vs A → ambos -1 → Elfo 2 llega a 0 ¡Batalla termina!
// R4: no se juega, ya que Elfo 2 no tiene vida
// → 1

console.log(elfBattle('AA', 'FF'))
// R1: A vs F → Elfo 1 -2, Elfo 2 -1
// R2: A vs F → Elfo 1 -2, Elfo 2 -1 → Elfo 1 llega a -1
// → 2