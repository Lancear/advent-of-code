const input = Deno.readTextFileSync('./day-6-input.txt');

const inputLines = input
  .split('\n')
  .filter(Boolean);

const ID1_COORDS = [47, 30];
const ID2_COORDS = [29, 59];
const ID1_TO_ID2_COORDS_DIFF = [ID1_COORDS[0] - ID2_COORDS[0], ID1_COORDS[1] - ID2_COORDS[1]];

const graph = parseGraph(inputLines);
const grid = toGrid(graph);
const width = grid[0].length;
const height = grid.length;

const middle = grid[Math.floor(height / 2)][Math.floor(width / 2)];
console.log('id in the middle:', middle);
console.log('id 2026 coordinates:', findIdCoordinates(grid, '2026')?.join(','));



function parseGraph(inputLines: string[]) {
  const graph: Record<string, string[]> = {};

  for (const line of inputLines) {
    const [id, connections] = line.split('-');

    for (const connection of connections.split(',')) {
      graph[id] ??= [];
      graph[id].push(connection);

      graph[connection] ??= [];
      graph[connection].push(id);
    }
  }

  return graph;
}

function toGrid(graph: Record<string, string[]>) {
  const grid: string[][] = [];
  const nrOfIds = Object.keys(graph).length;
  
  let currRow = findFirstEdge(graph);
  let placedIds = new Set(currRow);
  grid.push(currRow);

  while (placedIds.size < nrOfIds) {
    currRow = currRow.map(id => graph[id].find(id => !placedIds.has(id))!);  
    placedIds = placedIds.union(new Set(currRow));
    grid.push(currRow);
  }
 
  return grid;
}

function findFirstEdge(graph: Record<string, string[]>) {
  const firstEdge = [];
  const placedIds = new Set();

  const firstCorner = Object.keys(graph).find((id) => graph[id].length === 2)!;
  firstEdge.push(firstCorner);
  placedIds.add(firstCorner);

  let currPos = graph[firstCorner][0];
  firstEdge.push(currPos);
  placedIds.add(currPos);

  while (graph[currPos].length !== 2) {
    currPos = graph[currPos].find(id => !placedIds.has(id) && graph[id].length < 4)!;
    firstEdge.push(currPos);
    placedIds.add(currPos);
  }

  return firstEdge;
}

function findIdCoordinates(grid: string[][], id: string) {
  const id1GridPosition = findId(grid, '1');
  const id2GridPosition = findId(grid, '2');
  const id1toid2Diff = [id1GridPosition[0] - id2GridPosition[0], id1GridPosition[1] - id2GridPosition[1]];
  
  const idGridPosition = findId(grid, id);
  const id1toidDiff = [id1GridPosition[0] - idGridPosition[0], id1GridPosition[1] - idGridPosition[1]];

  const isRotated = Math.abs(ID1_TO_ID2_COORDS_DIFF[0]) !== Math.abs(id1toid2Diff[0]);
  if (isRotated) {
    id1toid2Diff.reverse();
    id1toidDiff.reverse();
  }

  const isXFlipped = ID1_TO_ID2_COORDS_DIFF[0] === -id1toid2Diff[0];
  if (isXFlipped) {
    id1toid2Diff[0] *= -1;
    id1toidDiff[0] *= -1;
  }

  const isYFlipped = ID1_TO_ID2_COORDS_DIFF[1] === -id1toid2Diff[1];
  if (isYFlipped) {
    id1toid2Diff[1] *= -1;
    id1toidDiff[1] *= -1;
  }

  const orientationFound = ID1_TO_ID2_COORDS_DIFF[0] === id1toid2Diff[0] && ID1_TO_ID2_COORDS_DIFF[1] === id1toid2Diff[1];

  return orientationFound ? [ID1_COORDS[0] - id1toidDiff[0], ID1_COORDS[1] - id1toidDiff[1]] : undefined;
}

function findId(grid: string[][], id: string) {
  for (let rowIdx = 0; rowIdx < grid.length; rowIdx++) {
    const row = grid[rowIdx];

    for (let colIdx = 0; colIdx < row.length; colIdx++) {
      if (row[colIdx] === id) return [rowIdx, colIdx];
    }
  }

  return [-1, -1];
}
