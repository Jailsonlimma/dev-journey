// B7 · Count things
// Counting is not summing: add 1 each time an odd number shows up.
//
// What I learned:
// - total += 1 counts; total += x would sum
// - x % 2 === 1 means "x is odd"
// - return must come AFTER the for closes. Inside the for, it would
//   stop the function on the first lap (my first try returned 1, not 2).

function contarImpares(lista) {
  let total = 0;
  for (const x of lista) {
    if (x % 2 === 1) {
      total += 1;
    }
  }
  return total;
}

console.log(contarImpares([3, 4, 7, 10])); // 2
console.log(contarImpares([2, 4, 6]));     // 0
console.log(contarImpares([1, 1, 1]));     // 3
