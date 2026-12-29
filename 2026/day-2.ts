const input = Deno.readTextFileSync('./day-2-input.txt');

const instructions = input.split('').slice(0, -1);

const pattern = ['r', 'o', 'y', 'g', 'b', 'v'];

console.log('distance:', measureInstructionsDistance(pattern, instructions));
console.log(
  'longest distance:', 
  measureInstructionsDistance(
    pattern, 
    shuffleInstructionsForLongestDistance(pattern, instructions),
  )
);



function measureInstructionsDistance(pattern: string[], instructions: string[]) {
  let currPosition = 0;
  let distance = 0;

  for (const instruction of instructions) {
    const nextPosition = getNextPosition(pattern, instruction);
    const d = measurePositionsDistance(pattern, currPosition, nextPosition);

    distance += d;
    currPosition = nextPosition;
  }

  return distance;
}

function getNextPosition(pattern: string[], instruction: string) {
  return pattern.indexOf(instruction);
}

function measurePositionsDistance(
  pattern: string[], 
  currPosition: number, 
  nextPosition: number,
) {
  return currPosition === nextPosition
    ? pattern.length
    : (nextPosition + pattern.length - currPosition) % pattern.length;
}

function shuffleInstructionsForLongestDistance(pattern: string[], instructions: string[]) {
  const furthestInstructions = [pattern[0], ...pattern.slice(1).toReversed()];
  const instructionCounts = countInstructions(instructions);

  const shuffledInstructions: string[] = [];

  for (const instruction of furthestInstructions) {
    shuffledInstructions.push(
      ...Array.from({ length: instructionCounts[instruction] })
        .fill(instruction) as string[]
    );
  }

  return shuffledInstructions;
}

function countInstructions(instructions: string[]) {
  const counts: Record<string, number> = {};
  
  for (const instruction of instructions) {
    counts[instruction] ??= 0;
    counts[instruction]++;
  }

  return counts;
}
