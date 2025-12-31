
type Gift = string | number | boolean
type Workshop = Record<string, any>
type Path = string[]

function findGiftPath(workshop: Workshop, gift: Gift): Path {

  for (const key in workshop) {
    const value = workshop[key]
    if (value === gift) {
      return [key]
    } else if (typeof value === 'object' && value !== null) {
      const subPath = findGiftPath(value, gift)
      if (subPath.length > 0) {
        return [key, ...subPath]
      }
    }
  }
  return []
}


// Ejemplos:

const workshop = {
  storage: {
    shelf: {
      box1: {
        col: 'train',
      },
      box2: 'switch'
    },
    box: 'car'
  },
  gift: 'doll'
}

console.log(findGiftPath(workshop, ''))
// ➜ ['storage', 'shelf', 'box1']

console.log(findGiftPath(workshop, 'switch'))
// ➜ ['storage', 'shelf', 'box2']

console.log(findGiftPath(workshop, 'car'))
// ➜ ['storage', 'box']

console.log(findGiftPath(workshop, 'doll'))
// ➜ ['gift']

console.log(findGiftPath(workshop, 'plane'))
// ➜ []