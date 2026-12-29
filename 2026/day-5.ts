const input = Deno.readTextFileSync('./day-5-input.txt');

const buttons = input
  .split(/\s/)
  .map(button => button.slice(1, -1))
  .filter(Boolean);

const MAX_NUMBER = 9999;

console.log(
  'sum of possible outcomes with max 3 button presses:', 
  sumAllPossibleOutcomes(buttons, 3)
);
console.log('sum of possible outcomes:', sumAllPossibleOutcomes(buttons));



function sumAllPossibleOutcomes(buttons: string[], maxButtonPresses?: number) {
  return [...findAllPossibleOutcomes(buttons, maxButtonPresses)]
    .reduce((sum, outcome) => sum + outcome, 0);
}

function findAllPossibleOutcomes(buttons: string[], maxButtonPresses?: number) {
  const functions = createFunctionsForButtons(buttons);

  let buttonPresses = 0;
  let outcomes = new Set([0]);

  while (!maxButtonPresses || buttonPresses < maxButtonPresses) {
    const newOutcomes = new Set<number>();

    for (const fn of functions) {
      for (const prevOutcome of outcomes) {
        const newOutcome = fn(prevOutcome);
        if (newOutcome <= MAX_NUMBER) newOutcomes.add(newOutcome);
      }
    }

    const prevOutcomesSize = outcomes.size;
    outcomes = outcomes.union(newOutcomes);

    const noNewOutcomes = prevOutcomesSize === outcomes.size;
    if (noNewOutcomes) break;

    buttonPresses++;
  }

  console.log("nr of possible outcomes:", outcomes.size);
  return outcomes;
}

function createFunctionsForButtons(buttons: string[]) {
  return buttons.map(button => {
    if (button === 'bksp') {
      return (num: number) => {
        const str = num.toString(10);
        return str.length === 1 ? 0 : parseInt(str.slice(0, -1), 10);
      }
    }

    if (button === 'oct') {
      return (num: number) => parseInt(num.toString(8), 10);
    }

    if (button[0] === '*') {
      const factor = parseInt(button.slice(1), 10);
      return (num: number) => num * factor;
    }

    if (button[0] === '/') {
      const divisor = parseInt(button.slice(1), 10);
      return (num: number) => Math.floor(num / divisor);
    }

    if (button.includes('->')) {
      const [search, replacement] = button.split('->');
      return (num: number) => parseInt(num.toString(10).replaceAll(search, replacement), 10)
    }

    return (num: number) => parseInt(num.toString(10) + button, 10);
  });
}
