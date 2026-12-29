const input = Deno.readTextFileSync('./day-4-input.txt');

const damagedBarcodes = input
  .split('\n')
  .filter(Boolean);

const DAMAGED_COLOR = '?';

console.log("reprint cost:", calculateTotalReprintCost(damagedBarcodes));
console.log("reprint cost as one barcode:", calculateBarcodeReprintCost(damagedBarcodes.join('')));



function calculateTotalReprintCost(damagedBarcodes: string[]) {
  return damagedBarcodes
    .map(barcode => calculateBarcodeReprintCost(barcode))
    .reduce((cost, instructions) => cost + instructions, 0);
}

function calculateBarcodeReprintCost(damagedBarcode: string) {
  const positionsByColor = collectPositionsByColor(damagedBarcode);

  const nrOfColors = Object.keys(positionsByColor).length;
  if (nrOfColors === 0) return 1;

  let patternLength = nrOfColors;

  while (hasPatternCollisions(positionsByColor, patternLength)) {
    patternLength++;
  }

  return patternLength;
}

function collectPositionsByColor(damagedBarcode: string) {
  const positionsByColor: Record<string, number[]> = {};

  for (let idx = 0; idx < damagedBarcode.length; idx++) {
    const color = damagedBarcode[idx];

    if (color !== DAMAGED_COLOR) {
      positionsByColor[color] ??= [];
      positionsByColor[color].push(idx);
    }
  }

  return positionsByColor;
}

function hasPatternCollisions(positionsByColor: Record<string, number[]>, patternLength: number) {
  let usedPatternIndices = new Set();

  for (const color in positionsByColor) {
    const neededPatternIndices = new Set(positionsByColor[color].map(position => position % patternLength));

    const sizeWithoutCollision = usedPatternIndices.size + neededPatternIndices.size;
    usedPatternIndices = usedPatternIndices.union(neededPatternIndices);

    if (sizeWithoutCollision > usedPatternIndices.size) return true;
  }

  return false;
}
