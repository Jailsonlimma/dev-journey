// B6 · Make it a function
// The B5 sum, wrapped in a function that RETURNS the total.
// Now any list can go in, without rewriting the loop.
//
// What I learned:
// - function somarPares(lista) creates a reusable "machine"
// - (lista) is the input: the list arrives from outside
// - return total is the output: it hands the result back to the caller
// - return sits AFTER the for, so it only runs when the sum is finished

function somarPares(lista) {
  let total = 0;
  for (const x of lista) {
    if (x % 2 === 0) {
      total += x;
    }
  }
  return total;
}

console.log(somarPares([3, 4, 7, 10])); // 14
console.log(somarPares([1, 3, 5]));     // 0
console.log(somarPares([2, 2, 5]));     // 4
