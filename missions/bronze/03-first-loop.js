// B3 · My first for loop
// Print every item of a list, one per line.

const list = [3, 4, 7];

for (const x of list) {
  console.log(x);
}

// Output:
// 3
// 4
// 7
//
// What I learned by getting it wrong first:
// console.log(list) inside the loop printed the whole list 3 times,
// which proved the body runs once for each item.
