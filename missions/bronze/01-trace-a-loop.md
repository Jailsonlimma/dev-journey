# B1 + B2 · Trace a loop and the remainder operator

Goal: predict what a loop returns without running it, lap by lap.

```js
function f(list) {
  let total = 0;
  for (const x of list) {
    if (x % 2 === 0) {
      total += x;
    } else {
      total -= 1;
    }
  }
  return total;
}
console.log(f([3, 4, 7, 10]));
```

My trace for `f([3, 4, 7])`:

| lap | x | x % 2 | line that runs | total before | math  | total after |
|-----|---|-------|----------------|--------------|-------|-------------|
| 1   | 3 | 1     | `total -= 1`   | 0            | 0 - 1 | -1          |
| 2   | 4 | 0     | `total += x`   | -1           | -1 + 4| 3           |
| 3   | 7 | 1     | `total -= 1`   | 3            | 3 - 1 | 2           |

Then I predicted `f([2, 2, 5])` = **3** on paper and the console confirmed it.

What I learned:
- `%` gives the **remainder** of a division, not the result. Even numbers leave 0.
- A variable is a box. The value after one lap is the value before the next lap.
- `total += x` means `total = total + x`: read the box, add, store it back.
