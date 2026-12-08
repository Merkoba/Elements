// Menu, Instructions, Strategy & Meta and About windows

App.show_menu = () => {
  let s = `<div id='msg_menu' class='btn_stack'>`

  s += `<button id='menu_tutorial' class='dialog_btn menu_button'>Tutorial</button>`
  s += `<button id='menu_instructions' class='dialog_btn menu_button'>Instructions</button>`
  s += `<button id='menu_strategy' class='dialog_btn menu_button'>Strategy &amp; Meta</button>`
  s += `<button id='menu_highscores' class='dialog_btn menu_button'>High Scores</button>`
  s += `<button id='menu_options' class='dialog_btn menu_button'>Options</button>`
  s += `<button id='menu_about' class='dialog_btn menu_button'>About</button>`
  s += `</div>`

  App.msg(s, false, `Menu`)

  DOM.ev(`#menu_tutorial`, `click`, () => {
    App.tut_start(0)
  })

  DOM.ev(`#menu_instructions`, `click`, () => {
    App.show_instructions()
  })

  DOM.ev(`#menu_strategy`, `click`, () => {
    App.show_strategy()
  })

  DOM.ev(`#menu_highscores`, `click`, () => {
    App.show_highscores(App.options.advanced)
  })

  DOM.ev(`#menu_options`, `click`, () => {
    App.show_options()
  })

  DOM.ev(`#menu_about`, `click`, () => {
    App.show_about()
  })
}

App.toggle_menu = () => {
  if (!DOM.el(`#msg_menu`)) {
    App.show_menu()
  }
  else {
    App.hide_overlay()
  }
}

App.show_instructions = () => {
  let s = `<div class='inst_content'>`

  s += `<img src='inst.gif?v=2' id='instgif'>`
  s += `<p>The goal is to get as many points as you can.</p>`
  s += `<p>Earn points by owning elements that have a positive profit. You lose points when you own elements that have a negative profit.</p>`
  s += `<p>You own an element by buying its patent. Point earnings or losses of owned patents occur after each tick.</p>`
  s += `<p>The prices for each profit point are shown below:</p>`
  s += `<table cellspacing=0><tr><th>Profit</th><th>Buy Price</th><th>Sell Price</th></tr><tr><td>1,000,000</td><td>5,000,000</td><td>5,000,000</td></tr><tr><td>800,000</td><td>4,000,000</td><td>3,200,000</td></tr><tr><td>600,000</td><td>3,000,000</td><td>1,800,000</td></tr><tr><td>400,000</td><td>2,000,000</td><td>800,000</td></tr><tr><td>200,000</td><td>1,000,000</td><td>200,000</td></tr><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>-200,000</td><td>200,000</td><td>0</td></tr><tr><td>-400,000</td><td>400,000</td><td>0</td></tr><tr><td>-600,000</td><td>600,000</td><td>0</td></tr><tr><td>-800,000</td><td>800,000</td><td>0</td></tr><tr><td>-1,000,000</td><td>1,000,000</td><td>0</td></tr></table>`
  s += `<p>Changes in profit are either +200,000 or -200,000 per tick. The direction (UP or DOWN) shows whether profit will increase or decrease, reversing at 1,000,000 and -1,000,000. Tiles are green when profit is positive, red when negative, and grey at 0.</p>`
  s += `<p>You can click any part of a tile with any mouse button to buy or sell — pressing left and right click together lets you double-click quickly.</p>`
  s += `<p>Change the seed (#) for predictable initial configurations, or change the speed (5, 8, or 12 seconds per tick; Linear scales from 12s down to 5s).</p>`
  s += `<p>If you end a tick with negative points, the tick counter decreases by 2 instead of 1. The game ends when the tick counter reaches 0.</p>`
  s += `<div class='inst_section_title'>Core Mode</div>`
  s += `<p>Maximize your points by selling high while spending as little as possible.</p>`
  s += `<p>The ideal play is buying at 0 UP (costs 0) and selling at 1,000,000 DOWN, earning 8,000,000 total (200k + 400k + 600k + 800k + 1M + 5M).</p>`
  s += `<p>Sell falling elements before they lose value or turn red, and cash out before the final tick ends.</p>`
  s += `<div class='inst_section_title'>Advanced Mode</div>`
  s += `<p>Maximize your score by freezing elements, creating Lit elements, and stacking Lit Trios.</p>`
  s += `<p>Selling and buying an element in the same tick <strong>freezes</strong> it (blue), holding its state through the next tick.</p>`
  s += `<p>Freezing a 1,000,000 element <strong>3 times in a row</strong> makes it <strong>Lit</strong> (yellow): profit is 5,000,000, sell price is 25,000,000, and buy price is 50,000,000. Lit elements disappear (gone) after the next tick.</p>`
  s += `<p>Selling <strong>3 Lit elements in a row</strong> during the same tick forms a <strong>Lit Trio</strong>, granting a final-score percentage bonus per tile. Stacking multiple trios in the same tick increases the stack: the 1st trio gives 1% per tile (+3%), the 2nd gives 2% per tile (+6%), and so on.</p>`
  s += `<p>An Advanced game also ends if all elements become gone. Use freeze to align 3 elements — or multiple trios — to become Lit at the same time.</p>`
  s += `<div class='inst_section_title'>Shortcuts</div>`
  s += `<p><strong>Enter</strong> starts a game or plays again. <strong>Space</strong> or clicking the tick counter pauses/resumes.</p>`
  s += `<p><strong>Backspace</strong> toggles the menu. <strong>Escape</strong> closes dialogs or stops the current game.</p>`
  s += `<p>Click <strong>Game Ended</strong> for the game report, click your <strong>points</strong> for high scores, and right-click the title to copy your current setting.</p>`
  s += `<p>When overflowing, use <strong>UpArrow / W</strong> and <strong>DownArrow / S</strong> to jump to the top or bottom.</p>`
  s += `<div class='modal_actions'><button id='inst_strategy' class='dialog_btn btn_primary'>High-Score Strategy &amp; Meta</button></div>`
  s += `</div>`

  App.msg(s, false, `Instructions`)

  DOM.ev(`#inst_strategy`, `click`, () => {
    App.show_strategy()
  })
}

App.show_strategy = () => {
  let s = `<div class='inst_content'>`

  s += `<div class='strategy_callout'>Beneath the market theme, Elements is a <strong>real-time rhythmic combo game</strong>. Instead of matching tiles in space, you align waves of tiles in <strong>time</strong> so huge groups ignite into Lit Trios on the exact same tick.</div>`

  s += `<div class='strategy_callout'>It's an <strong>execution game</strong>: the goal is no secret. Gather the board, sync it up, and release it as <strong>one giant wave</strong>. Bigger waves win, by design. Every tile you bring along charges the blast, and one misclick or one tick too slow costs you a stack.</div>`

  s += `<div class='inst_section_title'>1. Free Alignment at 0</div>`
  s += `<p>Selling and buying a tile in the same tick <strong>freezes</strong> it for the next tick. At <strong>0 profit</strong>, both buying and selling cost <strong>0</strong> — so you can stall early tiles at 0 for free until a whole group is rising together on the exact same cycle.</p>`

  s += `<div class='inst_section_title'>2. Mid-Climb Sync Pauses (Phase Alignment)</div>`
  s += `<p>Groups that are rising out of step will never hit 1,000,000 together. If some tiles sit at <strong>600,000 UP</strong> and others at <strong>800,000 UP</strong>, <strong>freeze the 800,000 ones for 1 tick</strong>: they hold at 800,000 while the 600,000 ones climb to meet them. Next tick the whole group is at 800,000, in sync, and they all reach <strong>1,000,000 on the same tick</strong> — ready to be frozen 3 times together and ignite into Lit Trios at once.</p>`
  s += `<p>Each 200,000 gap = 1 tick of pause on the leaders (a 400,000 gap = 2 pauses, and so on). A pause costs Buy minus Sell price (200k: 800k, 400k: 1.2M, 600k: 1.2M, 800k: 800k, 1M: free), and the paused tile still pays its profit that tick. Pausing at 800,000 is the cheapest late fix. Always pause the <strong>leaders</strong>, never the laggards, and keep everything moving UP.</p>`

  s += `<div class='inst_section_title'>3. The 1,000,000 Break-Even Freeze Loop</div>`
  s += `<p>At <strong>1,000,000</strong>, Buy Price (5M) equals Sell Price (5M). Freezing an owned 1,000,000 tile is <strong>net-zero cost</strong> while still paying <strong>+1,000,000</strong> every tick. Freeze it <strong>3 ticks in a row</strong> and it turns <strong>Lit</strong> (+5,000,000 tick payout and 25,000,000 sell value).</p>`

  s += `<div class='inst_section_title'>4. Quadratic Trio Stacking (The Ultimate Meta)</div>`
  s += `<p>Selling <strong>3 distinct Lit tiles consecutively in the same tick</strong> scores a <strong>Lit Trio</strong>. Every extra trio sold in that <em>same</em> tick raises the per-tile bonus (1%, 2%, 3%, 4%…), so the multiplier explodes quadratically:</p>`
  s += `<table cellspacing=0><tr><th>Same-Tick Trios</th><th>Lit Tiles</th><th>Trio Bonus</th><th>Wave Total</th></tr><tr><td>1 Trio</td><td>3</td><td>+3% (1% &times; 3)</td><td><strong>+3%</strong></td></tr><tr><td>2 Trios</td><td>6</td><td>+6% (2% &times; 3)</td><td><strong>+9%</strong></td></tr><tr><td>3 Trios</td><td>9</td><td>+9% (3% &times; 3)</td><td><strong>+18%</strong></td></tr><tr><td>4 Trios</td><td>12</td><td>+12% (4% &times; 3)</td><td><strong>+30%</strong></td></tr><tr><td>5 Trios</td><td>15</td><td>+15% (5% &times; 3)</td><td><strong>+45%</strong></td></tr><tr><td>6 Trios</td><td>18</td><td>+18% (6% &times; 3)</td><td><strong>+63%</strong></td></tr><tr><td>7 Trios</td><td>21</td><td>+21% (7% &times; 3)</td><td><strong>+84%</strong></td></tr></table>`
  s += `<p>Don't settle for isolated +3% trios when you can hold out and detonate <strong>4 to 7+ trios in one massive tick</strong>. Just make sure you <strong>never buy any tile mid-cashout</strong> — buying resets your consecutive trio streak.</p>`

  s += `<div class='inst_section_title'>5. Fast Left + Right Mouse Clicking</div>`
  s += `<p>Left, right, and middle clicks all buy/sell tiles. Pressing <strong>left + right click simultaneously</strong> performs an instant sell + buy double-click — essential for freezing waves of 12–21 tiles inside a single tick.</p>`

  s += `<div class='inst_section_title'>6. Protect Your Ticks</div>`
  s += `<p>Avoid ending a tick with <strong>negative points</strong> — debt skips an extra tick (-2 instead of -1), shrinking your runway for late-game mega-stacks.</p>`

  s += `<div class='modal_actions'><button id='strat_inst' class='dialog_btn'>Back to Instructions</button></div>`
  s += `</div>`

  App.msg(s, false, `Strategy & Meta`)

  DOM.ev(`#strat_inst`, `click`, () => {
    App.show_instructions()
  })
}

App.show_about = () => {
  let s = ``

  s += `<div>Idea and development by <strong>madprops</strong></div>`
  s += `<div class='about_version'>Version ` + App.version + `</div>`
  s += `<div><a target='_blank' rel='noopener noreferrer' href='https://merkoba.com'>https://merkoba.com</a></div>`

  App.msg(s, false, `About`)
}
