# Elements

New Look:

![Elements](elements.jpg)

Original Look:

![Elements](elements_old.jpg)

**An original real-time browser strategy game about buying and selling fictional elements — with freezing, Lit chains, trio combos, and quadratic bonus stacking.**

Built with zero build steps using vanilla JavaScript, HTML, CSS, and jQuery, Elements pits you against a 30-tick market of 54 oscillating elements. Time your buys and sells in **Core** mode, or dive into **Advanced** mode to freeze peaks, ignite Lit elements, align massive multi-trio waves, and chase billion-point scores.

---

## Why Elements?

At first glance, Elements looks like a stock-market grid — underneath, it's actually a **real-time rhythmic combo-stacking puzzle game**.

Instead of aligning tiles in *space* like Tetris or Puyo, you align them in **time** against a global metronome tick:

- **Every tick is a frantic triage window** — 54 tiles move together in lockstep, forcing split-second decisions on what to buy, what to hold, what to stall, and what to cash out.
- **Risk vs. greed multiplier chasing** — You can settle for small, safe payouts, or stall half the board to detonate 12, 15, or 21 **Lit** elements on the *exact same tick* for an explosive quadratic score multiplier.
- **High mechanical skill ceiling** — With deterministic seeds, 4 speed curves, and multi-button mouse clicking for rapid freezing, every seed plays like a speedrun/score-attack puzzle you can optimize over and over.

---

## Design Intent: Charge the Biggest Wave

Elements is an **execution game**, not a strategy game. The optimal line in Advanced mode is no secret: gather as many elements as you can, sync them up, and release them all as one enormous Lit wave. Bigger waves are *meant* to win — the quadratic trio stacking is deliberate, not an oversight.

The challenge is pulling it off. Every tile you bring into sync is more energy poured into a single final blast, and holding it together takes focus and precise, fast mouse control under a ticking clock. One misclick, one tile out of phase, one tick too slow — and your wave comes out a stack smaller than it could have been.

- **Head-to-head**, two players chase the same goal: whoever charges and releases the bigger wave wins. When waves are equal, the small Core-economy details — a sale a bit higher here, a cheaper pause there — break the tie.
- **Solo**, it's a personal score attack: build a bigger wave than last time and watch the billions pop up.

Speed modes set the difficulty of the charge: `Slow` is where you learn to gather the whole board, `Fast` is where even the best hands start dropping tiles.

---

## High-Score Metas

The real depth of Elements opens up in **Advanced Mode**, where top runs push past **1,000,000,000+ points** by combining a few key metas:

### 1. Free Alignment at `0`
Selling and buying an element in the same tick freezes it for the next tick. At **`0` profit**, both buying and selling cost `0` points — meaning you can **stall elements at `0` for free** to synchronize them onto the exact same rising cycle so they all peak at `1,000,000` together.

### 2. Mid-Climb Sync Pauses *(Phase Alignment)*
Elements rising out of step never reach `1,000,000` on the same tick, so they can't be frozen and lit together. The fix is to **pause the leaders**: if some tiles are at `600,000 UP` and others at `800,000 UP`, freeze the `800,000` ones for **1 tick**. They hold at `800,000` while the `600,000` ones climb to meet them — next tick the whole group sits at `800,000`, in sync, and they all arrive at `1,000,000` together, ready for the 3-freeze ignition into Lit Trios.

| Tick | Laggards | Leaders | Action |
| :---: | :---: | :---: | :--- |
| T | `600,000 UP` | `800,000 UP` | Freeze the leaders |
| T+1 | `800,000 UP` | `800,000 UP` *(held)* | Synced — let them ride |
| T+2 | `1,000,000` | `1,000,000` | Start the 3-tick freeze loop on all of them |

- **Each `200,000` gap = 1 tick of pause** on the leaders (a `400,000` gap needs 2 pauses, etc.).
- **Pause cost = Buy − Sell price** at that profit: `200k → 800k`, `400k → 1.2M`, `600k → 1.2M`, `800k → 800k`, `1M → free`. The paused tile still pays its profit that tick, so pausing at `800,000` is the cheapest mid-climb fix.
- Always pause the **leaders**, never the laggards, and only while they're moving `UP` — this is how scattered tiles get gathered into the giant 4–7+ trio waves below.

### 3. The `1,000,000` Break-Even Freeze Loop
At **`1,000,000` profit**, the buy price (`5,000,000`) and sell price (`5,000,000`) are identical. Once you own a `1,000,000` element, freezing it (sell + buy) costs net `0` while still earning `+1,000,000` per tick — and after **3 consecutive freezes**, it ignites into a **Lit** element (`+5,000,000` tick payout + `25,000,000` sell price).

### 4. Quadratic Multi-Trio Stacking *(The Ultimate Meta)*
Selling **3 distinct Lit elements consecutively in the same tick** forms a **Lit Trio**. Each additional trio sold in that *same* tick increases the per-tile bonus stack (`1%`, `2%`, `3%`, `4%`…), so the final-score multiplier scales **quadratically**:

| Trios Sold in Same Tick | Lit Tiles Needed | Bonus Added by That Trio | Total Bonus from One Wave |
| :---: | :---: | :---: | :---: |
| 1 Trio | 3 | `+3%` (`1% × 3`) | **`+3%`** |
| 2 Trios | 6 | `+6%` (`2% × 3`) | **`+9%`** |
| 3 Trios | 9 | `+9%` (`3% × 3`) | **`+18%`** |
| 4 Trios | 12 | `+12%` (`4% × 3`) | **`+30%`** |
| 5 Trios | 15 | `+15%` (`5% × 3`) | **`+45%`** |
| 6 Trios | 18 | `+18%` (`6% × 3`) | **`+63%`** |
| 7 Trios | 21 | `+21%` (`7% × 3`) | **`+84%`** |

Resisting early single trios (`+3%`) to instead phase-align **mega-waves** of 4–7+ trios in one tick — while keeping your base score huge and never buying mid-cashout (which resets the consecutive trio counter) — is the heart of the high-score chase.

### 5. Multi-Button Mouse Clicking
Left, right, and middle mouse clicks all trigger buy/sell on tiles. Pressing **left + right click simultaneously** executes an instant sell + buy double-click, making it fast and rhythmic to freeze huge waves of elements within a single tick.

### 6. Avoiding the Debt Penalty & Core Mode Meta
- **Stay out of negative points** at tick end — ending a tick below `0` skips an extra tick (`-2` instead of `-1`), cutting into your alignment runway.
- **In Core Mode**, the optimal loop is sniping `0 UP` tiles for free and riding them all the way to `1,000,000 DOWN` (`+8,000,000` net per cycle), only buying `200,000`–`400,000 UP` tiles when your bankroll and remaining ticks guarantee a profit, and liquidating everything before tick `0`.

---

## How It Plays

Every game gives you **30 ticks** across a grid of **54 fictional elements** (Adamantium, Dilithium, Kryptonite, Mithril, Unobtanium, Vibranium, and more).

- Each element has a **Profit** between `-1,000,000` and `1,000,000` that shifts by `±200,000` every tick according to its direction (`UP` or `DOWN`), reversing automatically at the bounds.
- Tiles are **green** when profit is positive, **red** when negative, and **grey** at exactly `0`.
- Click any tile to **Buy** or **Sell** its patent. Owned patents pay out (or deduct) their current profit after each tick.
- Ending a tick with **negative points** costs an extra tick (`-2` instead of `-1`).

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

- **Freezing** — Selling and buying back an element in the same tick freezes it (blue), holding its profit and direction steady through the next tick.
- **Lit Elements** — Freezing a `1,000,000` element **3 ticks in a row** turns it **Lit** (yellow): its profit jumps to `5,000,000`, sell price to `25,000,000`, and buy price to `50,000,000`. Lit elements become **gone** (removed from play) on the following tick.
- **Lit Trios & Bonus Stacking** — Selling **3 distinct Lit elements consecutively in the same tick** forms a **Lit Trio** that adds a final-score percentage bonus to each of the 3 tiles. Selling multiple trios in the same tick stacks the bonus (`1%`, `2%`, `3%`… per tile).
- **Board Clear** — An Advanced run ends when ticks reach `0` or when all 54 elements are cleared (`gone`).

---

## Features

- **Interactive Tutorial** — New players get a welcome card offering a ~2 minute hands-on tutorial (replayable anytime from the Menu). Five short lessons on hand-built boards, with no timer — ticks advance only when you press **Next Tick** — teach every core technique: *Buy Low, Sell High*, *Freezing*, *Going Lit*, *Lit Trios*, and *Syncing Up*. Tutorial points never count toward high scores.
- **4 Speed Modes** — `Slow` (12s/tick), `Normal` (8s/tick), `Fast` (5s/tick), and `Linear` (accelerates from 12s down to 5s over the run).
- **Seeded Runs** — Play repeatable configurations with custom seeds (`#0`–`#999`), the **Daily** seed (same for everyone worldwide, rolls over at `00:00 UTC`), or **Random** (`#`) runs.
- **High Scores & Game Reports** — Separate `localStorage` leaderboards for Core and Advanced modes (Overall, per-speed, and per-seed), plus detailed tick-by-tick Game Reports with one-click clipboard export.
- **In-Game Strategy Guide, Hints & Auto-Fit Grid** — Read the built-in **Strategy & Meta** guide (the `Meta` button in the header, or from the Menu), enable visual hints while learning (scores with hints enabled are excluded from leaderboards), toggle music/SFX, and automatically fit the 54-tile grid to your viewport.

---

## Controls & Shortcuts

| Action | Input |
| :--- | :--- |
| Buy / Sell Patent | Click any part of a tile (Left, Right, or Middle click) |
| Start / Play Again | `Enter` |
| Pause / Resume | `Space` or click the tick counter |
| Next Tick (Tutorial) | `Space` or the `Next Tick` button |
| Open / Close Menu | `Backspace` or click `Menu` |
| Strategy & Meta Guide | Click `Meta` |
| Close Window / Stop Game | `Escape` |
| Scroll Top / Bottom (on overflow) | `ArrowUp` / `W` and `ArrowDown` / `S` |
| View Game Report | Click `Game Ended` (or `Game Report` on the end screen) |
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

Settings and high scores are stored in your browser's `localStorage`; if that data ever becomes corrupted, the game falls back to defaults instead of failing to load.

---

## Project Structure

Plain browser scripts sharing one global `App` object, loaded in order by `index.html` (no bundler, no modules):

| File | Contents |
| :--- | :--- |
| `js/data.js` | Element list, constants and shared game state (loads first) |
| `js/app.js` | Startup (`App.init`) and game lifecycle: start, stop, pause, HUD |
| `js/board.js` | Game engine: board generation and rendering, clicks, ticks, tick timer |
| `js/results.js` | End-of-game screen and Game Report |
| `js/highscores.js` | High score storage and the High Scores window |
| `js/settings.js` | Seed / speed / mode pickers, Daily seed, current setting |
| `js/options.js` | Saved options and the Options window |
| `js/hints.js` | Learning hints |
| `js/tutorial.js` | Interactive tutorial and the first-visit welcome card |
| `js/help.js` | Menu, Instructions, Strategy & Meta, About |
| `js/modals.js` | Modal dialog and header popover system |
| `js/audio.js` | Sound effects and music |
| `js/input.js` | Keyboard, header clicks, context menu, resize |
| `js/utils.js` | Small shared helpers |
| `libs/` | Third-party: jQuery, seedrandom, contextMenu |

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
./utils/check.sh   # lint js/ (third-party code in libs/ is skipped)
./utils/fix.sh     # lint and autofix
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
