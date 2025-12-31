
function revealSantaRoute(routes: string[][]): string[] {
  const routeMap: { [key: string]: string } = {}
  for (const [origin, destination] of routes) {
    routeMap[origin] = destination
  }

  const fullRoute: string[] = [];
  let currentLocation = routes[0][0];
  while (currentLocation) {
    fullRoute.push(currentLocation)
    currentLocation = routeMap[currentLocation]
  }

  return fullRoute;
}

console.log(revealSantaRoute([
  ['MEX', 'CAN'],
  ['UK', 'GER'],
  ['CAN', 'UK']
]))
// → ['MEX', 'CAN', 'UK', 'GER']

console.log(revealSantaRoute([
  ['USA', 'BRA'],
  ['JPN', 'PHL'],
  ['BRA', 'UAE'],
  ['UAE', 'JPN'],
  ['CMX', 'HKN']
]))
// → ['USA', 'BRA', 'UAE', 'JPN', 'PHL']

console.log(revealSantaRoute([
  ['STA', 'HYD'],
  ['ESP', 'CHN']
]))
// → ['STA', 'HYD']