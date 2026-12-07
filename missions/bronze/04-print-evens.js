// B4 · Filter with if
// Print only the even numbers.

const list = [3, 4, 7, 10];

for (const x of list) {
  if (x % 2 === 0) {
    console.log(x);
  }
}

// Output:
// 4
// 10
//
// Note: an if does not need an else. When the condition is false,
// the loop simply moves on to the next item.
