# Dev Journey

![Rank](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FJailsonlimma%2Fdev-journey%2Fmain%2Fprogress.json&query=%24.rank&label=rank&color=d69a6a)
![XP](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FJailsonlimma%2Fdev-journey%2Fmain%2Fprogress.json&query=%24.xp&label=XP&color=5fd99a)

My battle pass for learning programming from the ground up, from logic to full stack.

**Live page:** https://jailsonlimma.github.io/dev-journey/

## How it works

- Six ranks, each tied to real skills and to what someone at that level can do.
- Every rank is a list of missions ending in a boss project. Each mission is a lesson: explanation, practice activities, then an exam to pass.
- A step-by-step debugger shows code running line by line, and medals level up from bronze to silver to gold as skills grow.
- A mission only counts when its code is committed in [`missions/`](missions/).
- [`progress.json`](progress.json) is the single source of truth. The page and the badges above read from it.

## Ranks

| Rank | Skills | Comparable to |
|------|--------|---------------|
| Bronze | Variables, conditions, loops | Reads and predicts simple code |
| Silver | Functions, objects, arrays, debugging | Solves logic exercises alone |
| Gold | DOM, forms, fetch | Builds interactive landing pages |
| Platinum | Git, React, deploy | Has a portfolio to show |
| Diamond | Node.js, APIs, SQL, auth | Junior job candidate |
| Master | Full stack app with tests | Hireable junior developer |

## Achievements

| Badge | Status |
|-------|--------|
| Loop Reader | Unlocked |
| First Code | Unlocked |
| Accumulator | Unlocked |
| Function Maker | Unlocked |
| Bronze Cleared | In progress |
| JavaScript | Locked |
| Front-end | Locked |
| Git & GitHub | Locked |
| Back-end | Locked |
| Full Stack | Locked |

## Run it locally

Open `index.html` in a browser. The page works offline with built-in progress, and reads `progress.json` when served (for example on GitHub Pages).
