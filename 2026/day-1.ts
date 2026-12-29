const input = Deno.readTextFileSync('./day-1-input.txt');

const inputLines = input
  .split('\n')
  .filter(Boolean);

const idInventory = countIdInventory(inputLines);

const idsSortedByInventory =
  Object.entries(idInventory)
  .toSorted(([idA, inventoryA], [idB, inventoryB]) => inventoryB - inventoryA)
  .map(([id, inventory]) => id);

console.log("most common:", multiplyIds(idsSortedByInventory.slice(0, 3)));
console.log("least common:", multiplyIds(idsSortedByInventory.slice(-3)));



function countIdInventory(arr: string[]) {
  const inventory: Record<string, number> = {};
  
  for (const item of arr) {
    inventory[item] ??= 0;
    inventory[item]++;
  }

  return inventory;
}

function multiplyIds(ids: string[]) {
  return ids.reduce((acc, id) => acc *= parseInt(id, 10), 1);
}
