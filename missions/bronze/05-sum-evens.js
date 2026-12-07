// B5 · Accumulate a sum
// Add the even numbers into a total box.

const list = [3, 4, 7, 10];
let total = 0;

for (const x of list) {
  if (x % 2 === 0) {
    total += x;
  }
}

console.log(total); // 14

// Bugs I hit and fixed by reading the console errors:
// - "Unexpected token ')'" at 3:15  -> an extra ")" in: let total = 0 );
// - "missing ) after argument list" -> a parenthesis opened but never closed
