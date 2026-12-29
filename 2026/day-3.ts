const input = Deno.readTextFileSync('./day-3-input.txt');

const inputGrid = input
  .split('\n')
  .filter(Boolean);

const TREE = '#';

console.log("squares of trees:", countSquaresOfTrees(inputGrid));
console.log("squares of trees in any rotation:", countSquaresOfTreesInAnyRotation(inputGrid));

// To optimize checks approach using sides:
// Combinate tree positions into all possible pairs as sides 
// Then try to find the perpendicular side to complete to square 



function countSquaresOfTrees(grid: string[]) {
  let nrOfTreeSquares = 0;

  for (let rowIdx = 0; rowIdx < grid.length; rowIdx++) {
    const topRow = grid[rowIdx];

    for (let colIdx = 0; colIdx < topRow.length; colIdx++) {
      const topLeft = topRow[colIdx];

      if (topLeft !== TREE) continue;

      const maxRowSpan = grid.length - rowIdx;
      const maxColSpan = topRow.length - colIdx;
      const maxSize = Math.min(maxRowSpan, maxColSpan);

      for (let size = 1; size < maxSize; size++) {
        if (isSquareOfTrees(grid, { rowIdx, colIdx }, size)) {
          nrOfTreeSquares++;
        }
      }
    }
  }

  return nrOfTreeSquares;
}

function countSquaresOfTreesInAnyRotation(grid: string[]) {
  let nrOfTreeSquares = 0;

  for (let rowIdx = 0; rowIdx < grid.length; rowIdx++) {
    const row = grid[rowIdx];

    for (let colIdx = 0; colIdx < row.length; colIdx++) {
      const maxRowSpan = grid.length - rowIdx;
      const maxColSpan = row.length - colIdx;
      const maxSize = Math.min(maxRowSpan, maxColSpan);

      for (let size = 1; size < maxSize; size++) {
        for (let rotation = 0; rotation < size; rotation++) {
          if (isSquareOfTrees(grid, { rowIdx, colIdx }, size, rotation)) {
            nrOfTreeSquares++;
          }
        }
      }
    }
  }

  return nrOfTreeSquares;
}

function isSquareOfTrees(grid: string[], topLeftPosition: {rowIdx:number, colIdx:number}, size: number, rotation = 0) {
  const topLeft = grid[topLeftPosition.rowIdx][topLeftPosition.colIdx + rotation];
  const topRight = grid[topLeftPosition.rowIdx + rotation][topLeftPosition.colIdx + size];
  const bottomLeft = grid[topLeftPosition.rowIdx + size - rotation][topLeftPosition.colIdx];
  const bottomRight = grid[topLeftPosition.rowIdx + size][topLeftPosition.colIdx + size - rotation];

  return [topLeft, topRight, bottomLeft, bottomRight].every(place => place === TREE);
}

