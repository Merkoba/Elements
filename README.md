# Elements

![Elements](elements.jpg)

**An original real-time browser strategy game about buying and selling fictional elements — with freezing, Lit chains, trio combos, and bonus stacking.**

Built with zero build steps using vanilla JavaScript, HTML, CSS, and jQuery, Elements pits you against a 30-tick market of 54 oscillating elements. Time your buys and sells in **Core** mode, or dive into **Advanced** mode to freeze peaks, ignite Lit elements, align multi-trio stacks, and push for massive multiplier scores.

---

## How It Plays

Every game gives you **30 ticks** across a grid of **54 fictional elements** (Adamantium, Dilithium, Kryptonite, Mithril, Unobtanium, Vibranium, and more).

- Each element has a **Profit** between `-1,000,000` and `1,000,000` that shifts by `±200,000` every tick according to its direction (`UP` or `DOWN`), reversing automatically at the bounds.
- Click any tile to **Buy** or **Sell** its patent. Owned patents pay out (or deduct) their current profit after each tick.
- Ending a tick with **negative points** costs an extra tick (`-2` instead of `-1`).
- **Fast Mouse Clicking:** Left, right, and middle mouse buttons all trigger buy/sell on tiles — pressing left and right click together lets you rapidly sell and buy back in one motion.

### Patent Price Table

| Profit | Buy Price | Sell Price |
| ---: | ---: | ---: |
| `1,000,000` | `5,000,000` | `5,000,000` |
| `800,000` | `4,000,000` | `3,200,000` |
| `600,000` | `3,000,000` | `1,800,000` |
| `400,000` | `2,000,000` | `800,000` |
| `200,000` | `1,000,000` | `200,000` |
| `0` | `0` | `0` |
| `-200,000` | `200,000` | `0` |
| `-400,000` | `400,000` | `0` |
| `-600,000` | `600,000` | `0` |
| `-800,000` | `800,000` | `0` |
| `-1,000,000` | `1,000,000` | `0` |

---

## Game Modes

### Core Mode
Pure market timing: buy low (ideally at `0 UP` for `0` points), ride the climb, and sell at `1,000,000 DOWN` for `5,000,000` (`8,000,000` total profit per full cycle) while dumping falling patents before they go red.

### Advanced Mode *(Default)*
Adds combo-driven board control on top of Core rules:

- **Freezing** — Selling and buying back an element in the same tick freezes it (blue), holding its profit and direction steady through the next tick. Use freezing to hold peaks or synchronize elements on the same cycle.
- **Lit Elements** — Freezing a `1,000,000` element **3 ticks in a row** turns it **Lit** (yellow): its profit jumps to `5,000,000`, sell price to `25,000,000`, and buy price to `50,000,000`. Lit elements become **gone** (removed from play) on the following tick.
- **Lit Trios & Bonus Stacking** — Selling **3 distinct Lit elements consecutively in the same tick** forms a **Lit Trio** that adds a final-score percentage bonus to each of the 3 tiles. Stacking multiple trios in the same tick increases the bonus per tile:
  - 1st trio in a tick: **1%** per tile (`+3%`)
  - 2nd trio in the same tick: **2%** per tile (`+6%`)
  - 3rd trio in the same tick: **3%** per tile (`+9%`), and so on
- **Board Clear** — An Advanced run ends when ticks reach `0` or when all 54 elements are cleared (`gone`).

---

## Features

- **4 Speed Modes** — `Slow` (12s/tick), `Normal` (8s/tick), `Fast` (5s/tick), and `Linear` (accelerates from 12s down to 5s over the run).
- **Seeded Runs** — Play repeatable configurations with custom seeds (`#0`–`#999`), the **Daily** seed, or **Random** (`#`) runs.
- **High Scores & Game Reports** — Separate `localStorage` leaderboards for Core and Advanced modes (Overall, per-speed, and per-seed), plus detailed tick-by-tick Game Reports with one-click clipboard export.
- **Optional Hints & Auto-Fit Grid** — Enable visual hints while learning (scores with hints enabled are excluded from leaderboards), toggle music/SFX, and automatically scale the grid to fit your viewport.

---

## Controls & Shortcuts

| Action | Input |
| :--- | :--- |
| Buy / Sell Patent | Click any part of a tile (Left, Right, or Middle click) |
| Start / Play Again | `Enter` |
| Pause / Resume | `Space` or click the tick counter |
| Open / Close Menu | `Backspace` |
| Close Window / Stop Game | `Escape` |
| Scroll Top / Bottom (on overflow) | `ArrowUp` / `W` and `ArrowDown` / `S` |
| View Game Report | Click `Game Ended` |
| View High Scores | Click the points display (click `Core` / `Advanced` to switch) |
| Copy Current Setting | Right-click the title |

---

## Running Locally

Elements is a static web app with no build step. Open `index.html` directly in a browser, or serve the repository with any static HTTP server:

```bash
git clone https://github.com/merkoba/elements.git
cd elements
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## Development & Linting

ESLint check and autofix scripts live in `utils/`:

### With Nix Flakes

```bash
nix develop --command ./utils/check.sh
nix develop --command ./utils/fix.sh
```

### With Node.js / npm

```bash
npm install
./utils/check.sh
./utils/fix.sh
```

---

## License

Elements is **dual-licensed**:

### 1. Open Source — GNU AGPLv3

Elements is free and open-source software licensed under the **GNU Affero General Public License v3.0** ([LICENSE](LICENSE)).

You are free to use, study, modify, and self-host it. If you distribute a modified version or run a modified instance over a network for others to interact with, you **must** release your full modified source code under the AGPL-3.0 license.

### 2. Commercial License

If you wish to host a modified proprietary instance, integrate Elements into a closed-source product, or deploy it commercially without the source-disclosure obligations of AGPL-3.0, a **commercial license** is available.

For commercial licensing inquiries, contact **Merkoba** at [merkoba.com](https://merkoba.com) or via [GitHub](https://github.com/merkoba/elements).
