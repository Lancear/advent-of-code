class Pattern {

  private readonly pattern: string[];

  constructor(pattern: string[]) {
    this.pattern = pattern;
  }

  public get startWaypoint() {
    return this.pattern[0];
  }

  public distanceBetween(currWaypoint: string, nextWaypoint: string) {
    const currPosition = this.pattern.indexOf(currWaypoint);
    const nextPosition = this.pattern.indexOf(nextWaypoint);

    const distance = (nextPosition + this.pattern.length - currPosition) % this.pattern.length;
    return distance || this.pattern.length;
  }

  public sortWaypointsByFurthestDistance() {
    return [this.pattern[0], ...this.pattern.slice(1).toReversed()];
  }
}

class Instructions {

  private readonly pattern: Pattern;
  private readonly instructions: string[];

  constructor(pattern: Pattern, instructions: string[]) {
    this.pattern = pattern;
    this.instructions = instructions;
  }

  public measureDistance() {
    let distance = 0;
    let currWaypoint = this.pattern.startWaypoint;

    for (const nextWaypoint of this.instructions) {
      distance += this.pattern.distanceBetween(currWaypoint, nextWaypoint);
      currWaypoint = nextWaypoint;
    }

    return distance;
  }

  public shuffleForLongestDistance() {
    const waypointCounts = this.countWaypoints();

    const instructions = this.pattern.sortWaypointsByFurthestDistance()
      .reduce<string>((acc, waypoint) => acc += waypoint.repeat(waypointCounts[waypoint]), '')
      .split('');

    return new Instructions(this.pattern, instructions);
  }

  private countWaypoints() {
    return this.instructions.reduce<Record<string, number>>((counts, waypoint) => {
      counts[waypoint] ??= 0;
      counts[waypoint]++;
      return counts;
    }, {});
  }
}



const input = Deno.readTextFileSync('./day-2-input.txt');

const pattern = new Pattern(['r', 'o', 'y', 'g', 'b', 'v']);
const instructions = new Instructions(pattern, input.split('').slice(0, -1));

console.log('distance:', instructions.measureDistance());
console.log(
  'longest distance:', instructions.shuffleForLongestDistance().measureDistance()
);
