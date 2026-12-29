const input = Deno.readTextFileSync('./day-2-input.txt');
const instructions = input.split('').slice(0, -1);
const pattern = ['r', 'o', 'y', 'g', 'b', 'v'];

console.log('distance:', measureInstructionsDistance(pattern, instructions));

const shuffledInstuctions = shuffleInstructionsForLongestDistance(pattern, instructions);
console.log('longest distance:', measureInstructionsDistance(pattern, shuffledInstuctions));



function measureInstructionsDistance(pattern: string[], instructions: string[]) {
  let distance = 0;
  let currWaypoint = pattern[0];

  for (const nextWaypoint of instructions) {
    distance += distanceBetweenWaypoints(pattern, currWaypoint, nextWaypoint);
    currWaypoint = nextWaypoint;
  }

  return distance;
}

function distanceBetweenWaypoints(pattern: string[], currWaypoint: string, nextWaypoint: string) {
  const currPosition = pattern.indexOf(currWaypoint);
  const nextPosition = pattern.indexOf(nextWaypoint);

  const distance = (nextPosition + pattern.length - currPosition) % pattern.length;
  return distance || pattern.length;
}

// simply sort the instructions based on the pattern value instead of counting and building anew
function shuffleInstructionsForLongestDistance(pattern: string[], instructions: string[]) {
  const waypointCounts = countWaypoints(instructions);
  return sortWaypointsByFurthestDistance(pattern)
    .reduce<string>((acc, waypoint) => acc += waypoint.repeat(waypointCounts[waypoint]), '')
    .split('');
}

function countWaypoints(instructions: string[]) {
  return instructions.reduce<Record<string, number>>((counts, waypoint) => {
    counts[waypoint] ??= 0;
    counts[waypoint]++;
    return counts;
  }, {});
}

function sortWaypointsByFurthestDistance(pattern: string[]) {
  return [pattern[0], ...pattern.slice(1).toReversed()];
}
