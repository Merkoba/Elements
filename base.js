App.elements = [
  {name: `Adamant`},
  {name: `Adamantite`},
  {name: `Adamantium`},
  {name: `Administratium`},
  {name: `Administrontium`},
  {name: `Aether`},
  {name: `Australium`},
  {name: `Badassium`},
  {name: `Bavarium`},
  {name: `Bombastium`},
  {name: `Bureaucratium`},
  {name: `Byzanium`},
  {name: `Carbonadium`},
  {name: `Cavorite`},
  {name: `Chronoton`},
  {name: `Cobalt Thorium G`},
  {name: `Collapsium`},
  {name: `Dilithium`},
  {name: `Divinium (E115)`},
  {name: `Duranium`},
  {name: `Durium`},
  {name: `Dust`},
  {name: `Element 99`},
  {name: `Element Zero`},
  {name: `Feminum`},
  {name: `Frinkonium`},
  {name: `Harbenite`},
  {name: `Ice-Nine`},
  {name: `Katchin`},
  {name: `Kryptonite`},
  {name: `Merkoba 51`},
  {name: `Meteorillium`},
  {name: `Mithril`},
  {name: `Nth Metal`},
  {name: `Octiron`},
  {name: `Orichalcum`},
  {name: `Polydenum`},
  {name: `Quadium`},
  {name: `Radium X`},
  {name: `Rearden Metal`},
  {name: `Redstone`},
  {name: `Scrith`},
  {name: `Timonium`},
  {name: `Transformium`},
  {name: `Tritanium`},
  {name: `Unobtanium`},
  {name: `Uridium`},
  {name: `Uru`},
  {name: `Verterium`},
  {name: `Vibranium`},
  {name: `Wishalloy`},
  {name: `Woodium`},
  {name: `Xirdalium`},
  {name: `Xithricit`},
]

App.main_title = `E l e m e n t s`
App.start_points = 0
App.start_count = 30
App.profits = [-1000000, -800000, -600000, -400000, -200000, 0, 200000, 400000, 600000, 800000, 1000000]
App.directions = [`up`, `down`]
App.msg_open = false
App.fmsg_open = false
App.ls_highscores = `highscores_v4`
App.ls_highscores_advanced = `highscores_advanced_v4`
App.ls_options = `options_v6`
App.msg_closeable = false
App.speed_slow = 12000
App.speed_normal = 8000
App.speed_fast = 5000
App.linear_diff = (App.speed_slow - App.speed_fast) / (App.start_count - 1)
App.count = 0
App.points = 0
App.music_fadeout_interval = undefined
App.playing = false
App.started = false
App.paused = false
App.last_highscore = ``
App.sold_on_tick = []
App.report = []
App.hs_setting = null
App.fmsg_mode = null
App.min_seed = 0
App.max_seed = 999
App.speeds = [`Slow`, `Normal`, `Fast`, `Linear`]

App.init = () => {
  App.get_options()
  App.overlay_clicked()
  App.key_detection()
  App.resize_events()
  App.music_control()
  App.check_firstime()
  Math.seedrandom()
  App.disable_context_menus()
  App.start_context_menus()
  App.update_title()
  App.left_side_clicks()
  App.title_clicks()
  App.right_side_clicks()
  App.succ()
}

App.check_start = () => {
  if ($(`#start`).html() === `Stop`) {
    App.stop()
  }
  else {
    App.start()
  }
}

App.check_escape = () => {
  if (App.msg_open || App.fmsg_open) {
    App.hide_overlay(true)
    App.hide_foverlay()
  }
  else if ($(`#title`).html() !== App.main_title) {
    App.stop()
  }
}

App.hide_and_stop = () => {
  if (App.msg_open || App.fmsg_open) {
    App.hide_overlay(true)
    App.hide_foverlay()
  }

  if ($(`#title`).html() !== App.main_title) {
    App.stop()
  }

  App.update_title()
}

App.set_title_state = (state) => {
  $(`#title`).removeClass(`title_starting title_playing title_paused title_ended`)

  if (state === `starting`) {
    $(`#title`).addClass(`title_starting`)
  }
  else if (state === `playing`) {
    $(`#title`).addClass(`title_playing`)
  }
  else if (state === `paused`) {
    $(`#title`).addClass(`title_paused`)
  }
  else if (state === `ended`) {
    $(`#title`).addClass(`title_ended`)
  }
}

App.start = () => {
  App.playing = true
  App.started = false
  App.paused = false
  App.stop_loop()
  App.set_speed()
  App.hide_overlays()
  $(`body`).removeClass(`splash_screen`)
  App.generate()
  App.fit()

  $(`#title`).html(`Starting Game`)
  App.set_title_state(`starting`)
  $(`#points`).html(``).removeClass(`points_negative`)
  $(`#start`).html(`Stop`).addClass(`btn_stop`)
  $(`#main_container`).focus()

  App.to_top()
  App.play(`started`)

  if (App.music_fadeout_interval !== undefined) {
    clearInterval(App.music_fadeout_interval)
  }

  App.play(`music`)
  App.clear_started()

  App.last_highscore = ``
  App.sold_on_tick = []
  App.report = []
  App.num_lit = 0
  App.num_lit_trios = 0
  App.gained_from_lit = 0
  App.ticks_skipped = 0
  App.bonus = 0
  App.bonus_points = 0
  App.lit_trios_on_tick = 0

  App.started_timeout = setTimeout(() => {
    $(`.element_patent_btn`).each(function() {
      $(this).css(`display`, `inline-block`)
    })

    App.points = App.start_points
    App.count = App.start_count
    App.update_points()
    App.update_counter()
    App.set_title_state(`playing`)
    App.set_cursors_pointer()
    App.loop()
    App.started = true
  }, 3700)
}

App.clear_started = () => {
  if (App.started_timeout !== undefined) {
    clearTimeout(App.started_timeout)
  }
}

App.generate = () => {
  $(`#main_container`).html(``)

  if (App.options.seed === -1) {
    Math.seedrandom()
  }
  else {
    Math.seedrandom(App.options.seed)
  }

  for (let i = 0; i < App.elements.length; i++) {
    let element = App.elements[i]
    element.owned = false
    element.id = i
    element.soldonce = false
    element.frozen = false
    element.freeze_chain = 0
    element.lit = false
    element.deactivated = false
    element.gone = false
    element.bonus = 0
    let index

    if (App.options.seed === 0.1) {
      index = 5
    }
    else {
      index = App.get_random_int(0, 10)
    }

    element.profit = App.profits[index]

    if (App.options.seed === 0.1) {
      if (i % 2 === 0) {
        index = 1
      }
      else {
        index = 0
      }
    }
    else {
      index = App.get_random_int(0, 1)
    }

    element.direction = App.directions[index]

    if ((element.profit === 1000000) && (element.direction === `up`)) {
      element.direction = `down`
    }
    else if ((element.profit === -1000000) && (element.direction === `down`)) {
      element.direction = `up`
    }

    let dir
    let dir_cls

    if (element.direction === `up`) {
      dir = `▲ UP`
      dir_cls = `dir_up`
    }
    else {
      dir = `▼ DOWN`
      dir_cls = `dir_down`
    }

    let s = ``
    s += `<div class='element_container cursor_default`

    s += ` ` + App.profit_class(element.profit)

    if (App.options.hints && ((element.profit === 0) || (element.profit === 200000)) && (element.direction === `up`)) {
      s += ` pulsating`
    }

    s += `'>`

    s += `<div class='element_name'>` + App.elements[i].name + `</div>`
    s += `<div class='element_profit'>` + App.format(element.profit) + `</div>`
    s += `<div class='element_direction ` + dir_cls + `'>` + dir + `</div>`
    s += `<button class='element_patent_btn' style='display:none'>Buy Patent</button>`
    s += `</div>`

    $(`#main_container`).append(s)
  }

  let id = 0

  $(`.element_container`).each(function() {
    // Intentionally accept all mouse buttons (left, right, middle) without filtering e.button.
    // This is part of the gameplay: it lets mouse players easily "double-click" (for example,
    // to quickly sell and buy back to freeze an element) by pressing left and right click together.
    $(this).on(`mousedown`, function() {
      if (App.playing && App.started && !App.paused) {
        App.click_events(this)
      }
    })

    $(this).data(`id`, id)
    id += 1
  })
}

App.fit = () => {
  if ($(`#main_container`).html() !== ``) {
    if (App.options.fit) {
      $(`#main_container`).addClass(`fit_grid`)
      $(`body`).addClass(`fit_mode`)
    }
    else {
      $(`#main_container`).removeClass(`fit_grid`)
      $(`body`).removeClass(`fit_mode`)
    }
  }
}

App.click_events = (parent) => {
  let element = App.elements[$(parent).data(`id`)]

  if (element.gone || element.frozen || element.deactivated) {
    return
  }

  let btn = $(parent).find(`.element_patent_btn`).get(0)

  if (btn.innerHTML === `Buy Patent`) {
    App.sold_on_tick = []
    let price

    if (element.profit <= 0) {
      price = Math.abs(element.profit)
    }
    else if (element.profit === 5000000) {
      price = 50000000
      App.gained_from_lit -= price
    }
    else {
      price = element.profit * 5
    }

    App.points -= price
    App.report.push(-price)
    element.owned = true

    if (App.options.advanced) {
      if (element.soldonce && !element.lit) {
        element.frozen = true

        $($(`.element_container`).get(element.id)).removeClass(`green red neutral`)
        $($(`.element_container`).get(element.id)).addClass(`blue`)

        if (element.profit === 1000000) {
          element.freeze_chain += 1
        }
      }
    }

    $(parent).addClass(`owned`)
    $(btn).addClass(`btn_sell`)
    $(btn).html(`Sell Patent`)
  }
  else {
    let price

    if (element.profit <= 0) {
      price = 0
    }
    else if (element.profit === 5000000) {
      price = 25000000
      App.gained_from_lit += price
    }
    else {
      price = element.profit * (element.profit / 200000)
    }

    App.points += price
    App.report.push(price)
    element.owned = false

    $(parent).removeClass(`owned`)
    $(btn).removeClass(`btn_sell`)
    $(btn).html(`Buy Patent`)

    if (App.options.advanced) {
      element.soldonce = true
      App.sold_on_tick.push(element)

      if (App.sold_on_tick.length > 3) {
        App.sold_on_tick.splice(0, 1)
      }

      if (App.sold_on_tick.length > 2) {
        if (App.sold_on_tick[0].profit === 5000000) {
          if ((App.sold_on_tick[0].profit === App.sold_on_tick[1].profit) && (App.sold_on_tick[0].profit === App.sold_on_tick[2].profit)) {
            let id1 = App.sold_on_tick[0].id
            let id2 = App.sold_on_tick[1].id
            let id3 = App.sold_on_tick[2].id

            if ((id1 !== id2) && (id1 !== id3) && (id2 !== id3)) {
              App.num_lit_trios += 1
              App.lit_trios_on_tick += 1

              App.sold_on_tick[0].bonus = App.lit_trios_on_tick
              App.sold_on_tick[1].bonus = App.lit_trios_on_tick
              App.sold_on_tick[2].bonus = App.lit_trios_on_tick

              App.sold_on_tick[0].deactivated = true
              App.sold_on_tick[1].deactivated = true
              App.sold_on_tick[2].deactivated = true

              $($($(`.element_container`).get(id1)).find(`.element_patent_btn`).get(0)).remove()
              $($($(`.element_container`).get(id2)).find(`.element_patent_btn`).get(0)).remove()
              $($($(`.element_container`).get(id3)).find(`.element_patent_btn`).get(0)).remove()

              $($(`.element_container`).get(id1)).addClass(`pulsetrio`)
              $($(`.element_container`).get(id2)).addClass(`pulsetrio`)
              $($(`.element_container`).get(id3)).addClass(`pulsetrio`)

              App.sold_on_tick = []
            }
          }
        }
      }
    }
  }

  App.update_points()

  if (App.options.hints) {
    App.check_all_hints()
  }
}

App.profit_class = (profit) => {
  if (profit > 0) {
    return `green`
  }
  else if (profit < 0) {
    return `red`
  }

  return `neutral`
}

App.change_profit = (element) => {
  let change

  if (element.direction === `up`) {
    change = 200000
  }
  else {
    change = -200000
  }

  element.profit += change

  if (element.profit <= -1000000) {
    element.direction = `up`
    $($(`.element_container`).get(element.id)).find(`.element_direction`).removeClass(`dir_down`).addClass(`dir_up`).html(`▲ UP`)
  }

  if (element.profit >= 1000000) {
    element.direction = `down`
    $($(`.element_container`).get(element.id)).find(`.element_direction`).removeClass(`dir_up`).addClass(`dir_down`).html(`▼ DOWN`)
  }
}

App.format = (n) => {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, `,`)
}

App.TickTimer = function(callback, delay) {
  let timer_id, start, remaining = delay

  this.pause = function() {
    clearTimeout(timer_id)

    if (this.active) {
      remaining -= new Date() - start
    }

    this.active = false
  }

  this.resume = function() {
    start = new Date()
    clearTimeout(timer_id)
    timer_id = setTimeout(callback, remaining)
    this.active = true
  }

  this.resume()
}

App.loop = () => {
  App.tick_timer = new App.TickTimer(() => {
    if (App.count > 0) {
      App.tick()
    }

    if (App.count > 0) {
      if (App.options.speed === `Linear`) {
        App.loop_speed = App.speed_slow - (App.linear_diff * (App.start_count - App.count))
      }

      App.loop()
    }
  }, App.loop_speed)
}

App.stop_loop = () => {
  App.count = 0

  if (App.tick_timer !== undefined) {
    App.tick_timer.pause()
  }
}

App.tick = () => {
  App.count -= 1

  if (App.points < 0) {
    App.subtract_count()
  }

  App.report.push(`;` + App.count + `;`)
  App.sold_on_tick = []
  App.lit_trios_on_tick = 0
  App.remove_pulsetrios()

  for (let i = 0; i < App.elements.length; i++) {
    let element = App.elements[i]

    if (element.gone) {
      continue
    }

    let cont = $(`.element_container`).get(i)

    if (element.lit) {
      App.gone(cont, element)
      continue
    }

    element.soldonce = false

    if (element.frozen) {
      element.frozen = false
      $(cont).removeClass(`blue`)

      if (element.freeze_chain === 3) {
        element.lit = true
        element.profit = 5000000
        App.num_lit += 1
        App.gained_from_lit += element.profit
      }
    }
    else {
      element.freeze_chain = 0
      App.change_profit(element)
    }

    $(cont).find(`.element_profit`).html(App.format(element.profit))

    if (element.lit) {
      $(cont).addClass(`yellow`)
      $(cont).find(`.element_direction`).removeClass(`dir_up dir_down`).addClass(`dir_lit`).html(`★ LIT`)
    }
    else {
      $(cont).removeClass(`green red neutral`)
      $(cont).addClass(App.profit_class(element.profit))
    }

    if (element.owned) {
      App.points += element.profit
      App.report.push(element.profit)
    }
  }

  App.update_counter()
  App.update_points()

  if (App.options.hints) {
    App.check_all_hints()
  }

  App.check_state()
}

App.gone = (cont, element) => {
  $(cont).removeClass(`yellow`)
  $(cont).removeClass(`owned`)
  $(cont).removeClass(`cursor_pointer`)
  $(cont).addClass(`cursor_default`)
  $(cont).addClass(`gone`)

  if (element.bonus > 0) {
    $(cont).html(`<div class='bonus'>` + element.bonus + `</div>`)
    App.bonus += element.bonus
  }
  else {
    $(cont).html(``)
  }

  element.owned = false
  element.lit = false

  if (element.deactivated) {
    element.deactivated = false
  }

  element.gone = true
}

App.make_all_gone = () => {
  for (let i = 0; i < App.elements.length; i++) {
    App.gone($(`.element_container`).get(i), App.elements[i])
  }
}

App.remove_pulsetrios = () => {
  $(`.pulsetrio`).each(function() {
    $(this).removeClass(`pulsetrio`)
  })
}

App.check_hint = (element) => {
  let cont = $(`.element_container`).get(element.id)
  $(cont).removeClass(`pulsating`)

  if (element.gone || element.frozen || element.deactivated) {
    return
  }

  if (App.count > 1) {
    if ((element.direction === `down`) && element.owned) {
      $(cont).addClass(`pulsating`)
    }
    else if ((element.profit === 0) && (element.direction === `up`) && !element.owned) {
      $(cont).addClass(`pulsating`)
    }
    else if ((element.profit > 0) && (element.profit < 1000000) && (element.direction === `up`) && !element.owned) {
      if (App.points >= element.profit * 5) {
        $(cont).addClass(`pulsating`)
      }
    }
  }
  else if (App.count === 1) {
    if (element.owned) {
      if ((element.profit === -200000) && (element.direction === `up`)) {
        return
      }
      else if ((element.profit === 0) && (element.direction === `up`)) {
        return
      }
      else if ((element.profit === 200000) && (element.direction === `up`)) {
        return
      }

      $(cont).addClass(`pulsating`)
    }
    else if ((element.profit === 0) && (element.direction === `up`)) {
      $(cont).addClass(`pulsating`)
    }
  }
}

App.check_all_hints = () => {
  for (let i = 0; i < App.elements.length; i++) {
    App.check_hint(App.elements[i])
  }
}

App.update_points = () => {
  let s = App.format(App.points)

  if ((App.bonus > 0) && (App.count > 0)) {
    s += ` <span class='points_bonus'>(+` + App.bonus + `%)</span>`
  }

  $(`#points`).html(s)

  if (App.points < 0) {
    $(`#points`).addClass(`points_negative`)
  }
  else {
    $(`#points`).removeClass(`points_negative`)
  }
}

App.check_state = () => {
  if (App.count === 0) {
    App.ended()
  }
  else if ($(`.gone`).length === App.elements.length) {
    App.ended()
  }
  else {
    App.play(`pup`)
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

  $(`#inst_strategy`).on(`click`, () => {
    App.show_strategy()
  })
}

App.show_strategy = () => {
  let s = `<div class='inst_content'>`

  s += `<div class='strategy_callout'>Beneath the market theme, Elements is a <strong>real-time rhythmic combo game</strong>. Instead of matching tiles in space, you align waves of tiles in <strong>time</strong> so huge groups ignite into Lit Trios on the exact same tick.</div>`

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

  $(`#strat_inst`).on(`click`, () => {
    App.show_instructions()
  })
}

App.default_options = () => {
  return {fit: true, sounds: true, music: true, hints: false, advanced: true, seed: 1, speed: `Normal`}
}

App.read_json = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key))
  }
  catch (err) {
    return null
  }
}

App.get_options = () => {
  let stored = App.read_json(App.ls_options)

  if ((stored === null) || (typeof stored !== `object`) || Array.isArray(stored)) {
    App.options = App.default_options()
    App.update_options()
  }
  else {
    App.options = {...App.default_options(), ...stored}
  }

  if (App.speeds.indexOf(App.options.speed) === -1) {
    App.options.speed = `Normal`
  }

  for (let key of [`fit`, `sounds`, `music`, `hints`, `advanced`]) {
    App.options[key] = Boolean(App.options[key])
  }

  let valid_seed = (App.options.seed === -1) || (App.options.seed === 0.1) || ((typeof App.options.seed === `number`) && !isNaN(App.options.seed) && (App.options.seed >= App.min_seed) && (App.options.seed <= App.max_seed))

  if (!valid_seed) {
    App.options.seed = App.get_random_int(App.min_seed, App.max_seed)
  }

  App.change_seed(App.options.seed, false)
  App.change_speed(App.options.speed, false)
  App.change_mode(App.options.advanced, false)
}

App.update_options = () => {
  localStorage.setItem(App.ls_options, JSON.stringify(App.options))
}

App.show_options = () => {
  let s = `<div class='options_list'>`

  s += `<label class='option_row' for='chk_fit'><span class='option_label'>Automatically Fit Grid</span>`

  if (App.options.fit) {
    s += `<input id='chk_fit' type='checkbox' checked>`
  }
  else {
    s += `<input id='chk_fit' type='checkbox'>`
  }

  s += `</label><label class='option_row' for='chk_sounds'><span class='option_label'>Enable Sounds</span>`

  if (App.options.sounds) {
    s += `<input id='chk_sounds' type='checkbox' checked>`
  }
  else {
    s += `<input id='chk_sounds' type='checkbox'>`
  }

  s += `</label><label class='option_row' for='chk_music'><span class='option_label'>Enable Music</span>`

  if (App.options.music) {
    s += `<input id='chk_music' type='checkbox' checked>`
  }
  else {
    s += `<input id='chk_music' type='checkbox'>`
  }

  s += `</label><label class='option_row' for='chk_hints'><span class='option_label'>Enable Hints</span>`

  if (App.options.hints) {
    s += `<input id='chk_hints' type='checkbox' checked>`
  }
  else {
    s += `<input id='chk_hints' type='checkbox'>`
  }

  s += `</label></div>`

  App.msg(s, false, `Options`)

  $(`#chk_fit`).on(`change`, function() {
    App.options.fit = $(this).prop(`checked`)
    App.update_options()
    App.fit()
  })

  $(`#chk_sounds`).on(`change`, function() {
    App.options.sounds = $(this).prop(`checked`)
    App.update_options()

    if (!App.options.sounds) {
      App.stop_all_sounds()
    }
  })

  $(`#chk_music`).on(`change`, function() {
    App.options.music = $(this).prop(`checked`)
    App.update_options()

    if (!App.options.music) {
      App.mute_music()
    }
    else {
      App.unmute_music()
    }
  })

  $(`#chk_hints`).on(`change`, function() {
    App.options.hints = $(this).prop(`checked`)
    App.update_options()

    if (App.playing) {
      App.start()
    }
  })
}

App.show_about = () => {
  let s = ``

  s += `<div>Idea and development by <strong>madprops</strong></div>`
  s += `<div class='about_version'>Version ` + App.version + `</div>`
  s += `<div><a target='_blank' rel='noopener noreferrer' href='https://merkoba.com'>https://merkoba.com</a></div>`

  App.msg(s, false, `About`)
}

App.overall_keys = [`Overall`, `Overall - Slow`, `Overall - Normal`, `Overall - Fast`, `Overall - Linear`]

App.get_highscores = (advanced) => {
  if (advanced) {
    App.highscores = App.read_json(App.ls_highscores_advanced)
  }
  else {
    App.highscores = App.read_json(App.ls_highscores)
  }

  if ((App.highscores === null) || (typeof App.highscores !== `object`) || Array.isArray(App.highscores)) {
    App.highscores = {
      "Overall": [[0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``]],
      "Overall - Slow": [[0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``]],
      "Overall - Normal": [[0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``]],
      "Overall - Fast": [[0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``]],
      "Overall - Linear": [[0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``], [0, ``]],
    }

    if (advanced) {
      localStorage.setItem(App.ls_highscores_advanced, JSON.stringify(App.highscores))
    }
    else {
      localStorage.setItem(App.ls_highscores, JSON.stringify(App.highscores))
    }
  }
  else {
    // Repair missing or malformed Overall lists so saving a score can never crash
    for (let key of App.overall_keys) {
      if (!Array.isArray(App.highscores[key]) || (App.highscores[key].length === 0)) {
        App.highscores[key] = Array.from({length: 10}, () => [0, ``])
      }
    }

    let keys = Object.keys(App.highscores)

    for (let i = 0; i < keys.length; i++) {
      if (keys[i].indexOf(`Overall`) !== -1) {
        continue
      }

      if (!Array.isArray(App.highscores[keys[i]]) || (App.highscores[keys[i]].length === 0)) {
        delete App.highscores[keys[i]]
        continue
      }

      let sum = App.highscores[keys[i]].reduce((a, b) => a + b, 0)

      if (sum === 0) {
        delete App.highscores[keys[i]]
      }
    }
  }
}

App.get_setting_highscores = (setting, advanced) => {
  App.get_highscores(advanced)
  let scores = App.highscores[setting]

  if (scores === undefined) {
    App.highscores[setting] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    return App.highscores[setting]
  }

  return scores
}

App.get_setting = () => {
  let s

  if (App.options.seed === -1) {
    s = `#`
  }
  else if (App.options.seed === 0.1) {
    s = `Fun`
  }
  else {
    s = `#` + parseInt(App.options.seed)
  }

  s += ` - ` + App.options.speed
  return s
}

App.get_mode_text = () => {
  let m

  if (App.options.advanced) {
    m = `Adv`
  }
  else {
    m = `Core`
  }

  return m
}

App.get_full_setting = () => {
  return App.get_setting() + ` : ` + App.get_mode_text()
}

App.start_setting = (setting, advanced) => {
  let sd = setting.split(` - `)[0].replace(`#`, ``).trim()

  if (sd === ``) {
    App.change_seed(`-1`, false)
  }
  else if (sd === `Fun`) {
    App.change_seed(`0.1`, false)
  }
  else {
    App.change_seed(sd, false)
  }

  App.change_speed(setting.split(` - `)[1].trim(), false)
  App.change_mode(advanced, false)
  App.update_options()
  App.start()
}

App.show_highscores = (advanced) => {
  App.get_highscores(advanced)
  let s

  if (advanced) {
    s = `<div id='hs_type_toggle' class='hs_type unselectable' title='Switch to Core'>Advanced ⇄</div>`
  }
  else {
    s = `<div id='hs_type_toggle' class='hs_type unselectable' title='Switch to Advanced'>Core ⇄</div>`
  }

  s += `<div class='hs_select unselectable'><select id='hs_setting_select'>`

  s += `<option value='Overall'>Overall</option>`
  s += `<option value='Overall - Slow'>Overall - Slow</option>`
  s += `<option value='Overall - Normal'>Overall - Normal</option>`
  s += `<option value='Overall - Fast'>Overall - Fast</option>`
  s += `<option value='Overall - Linear'>Overall - Linear</option>`

  let keys = Object.keys(App.highscores)
  let setting

  if (App.hs_setting === null) {
    setting = App.get_setting()
  }
  else {
    setting = App.hs_setting
  }

  if (keys.indexOf(setting) === -1) {
    keys.push(setting)
  }

  keys.sort()

  for (let i = 0; i < keys.length; i++) {
    let key = keys[i]

    if (key.indexOf(`Overall`) !== -1) {
      continue
    }

    s += `<option value='` + key + `'>` + key + `</option>`
  }

  s += `</select></div><div id='scores'></div>`
  App.msg(s, false, `High Scores`)

  $(`#hs_type_toggle`).on(`click`, () => {
    if (advanced) {
      App.show_highscores(false)
    }
    else {
      App.show_highscores(true)
    }
  })

  $(`#msg`).find(`option`).each(function() {
    if ($(this).val() === setting) {
      $(this).prop(`selected`, true)
    }
  })

  App.show_scores($(`#hs_setting_select option:selected`).val(), advanced)

  if (advanced) {
    $(`#hs_setting_select`).on(`change`, () => {
      App.show_scores($(`#hs_setting_select option:selected`).val(), true)
    })
  }
  else {
    $(`#hs_setting_select`).on(`change`, () => {
      App.show_scores($(`#hs_setting_select option:selected`).val(), false)
    })
  }
}

App.show_scores = (setting, advanced) => {
  App.hs_setting = setting
  let scores = App.get_setting_highscores(setting, advanced)
  let s = `<div class='hs_list'>`
  let actions = ``

  if (setting.indexOf(`Overall`) !== -1) {
    for (let i = 0; i < scores.length; i++) {
      let hs = scores[i][0]
      let ss = scores[i][1]
      let t, p, m

      if (hs === 0) {
        s += `<div class='hs_item'><span class='hs_rank'>#` + (i + 1) + `</span><span class='hs_empty'>----</span></div>`
      }
      else {
        if (App.last_highscore !== ``) {
          let parts = App.last_highscore.split(`=`)
          t = parts[0]
          p = parseInt(parts[1])
          m = parts[2]
        }

        let recent = (App.last_highscore !== ``) && (((m === `Advanced`) && advanced) || ((m === `Core`) && !advanced)) && (ss === t) && (hs === p)
        let cls = `hs_item clickable_score`

        if (recent) {
          cls += ` hs_recent`
        }

        s += `<div class='` + cls + `' data-ss='` + ss + `'>`
        s += `<span class='hs_rank'>#` + (i + 1) + `</span>`
        s += `<span class='setting_small'>` + ss + `</span>`
        s += `<span class='hs_value'>` + App.format(hs) + `</span>`
        s += `</div>`
      }
    }

    s += `</div>`

    if (setting === `Overall`) {
      actions += `<div id='hs_clear' class='linkydiv linky_danger unselectable'>Clear High Scores</div>`
    }
  }
  else {
    for (let i = 0; i < scores.length; i++) {
      let hs = scores[i]
      let t, p, m

      if (hs === 0) {
        s += `<div class='hs_item'><span class='hs_rank'>#` + (i + 1) + `</span><span class='hs_empty'>----</span></div>`
      }
      else {
        if (App.last_highscore !== ``) {
          let parts = App.last_highscore.split(`=`)
          t = parts[0]
          p = parseInt(parts[1])
          m = parts[2]
        }

        let recent = (App.last_highscore !== ``) && (((m === `Advanced`) && advanced) || ((m === `Core`) && !advanced)) && (setting === t) && (hs === p)
        let cls = `hs_item`

        if (recent) {
          cls += ` hs_recent`
        }

        s += `<div class='` + cls + `'>`
        s += `<span class='hs_rank'>#` + (i + 1) + `</span>`
        s += `<span class='hs_value'>` + App.format(hs) + `</span>`
        s += `</div>`
      }
    }

    s += `</div>`
    actions += `<div id='hs_play_again' class='linkydiv unselectable'>Play Again</div>`
  }

  actions += `<div id='hs_copy_hs' class='linkydiv'>Copy To Clipboard</div>`
  s += `<div class='modal_actions'>` + actions + `</div>`

  $(`#scores`).html(s)
  $(`#hs_setting_select`).val(setting)
  $(`#msg .modal_body`).scrollTop(0)

  $(`.clickable_score`).on(`click`, function() {
    App.show_scores($(this).data(`ss`), advanced)
  })

  $(`#hs_clear`).on(`click`, () => {
    App.clear_highscores(advanced)
  })

  $(`#hs_play_again`).on(`click`, () => {
    App.start_setting(setting, advanced)
  })

  $(`#hs_copy_hs`).on(`click`, () => {
    App.copy_highscores(setting, advanced)
  })
}

App.copy_highscores = (setting, advanced) => {
  let scores = App.get_setting_highscores(setting, advanced)
  let s = setting

  if (advanced) {
    s += ` : Adv\n`
  }
  else {
    s += ` : Core\n`
  }

  if (setting.indexOf(`Overall`) !== -1) {
    for (let i = 0; i < scores.length; i++) {
      let hs = scores[i][0]
      let ss = scores[i][1]

      if (hs === 0) {
        s += `----`
      }
      else {
        s += App.format(hs) + ` (` + ss + `)`
      }

      s += `\n`
    }
  }
  else {
    for (let i = 0; i < scores.length; i++) {
      let hs = scores[i]

      if (hs === 0) {
        s += `----`
      }
      else {
        s += App.format(hs)
      }

      s += `\n`
    }
  }

  App.copy_to_clipboard(s)
}

App.show_report = () => {
  let pts = App.start_points
  let s = ``

  s += `<div id='report_setting'>` + App.get_full_setting() + `</div>`
  s += `<div class='grey_highlight'>Tick ` + App.start_count + ` (` + App.format(pts) + `)</div>`

  let cnt = App.start_count
  let total_tpts_positive = 0
  let total_tpts_negative = 0
  let tpts_positive = 0
  let tpts_negative = 0

  for (let i = 0; i < App.report.length; i++) {
    let item = App.report[i]

    if ((typeof item === `string`) && item.startsWith(`;`)) {
      cnt = item.replace(/;/g, ``)

      s += `<div class='report_summary'>Positive: ` + App.format(tpts_positive) + ` | Negative: ` + App.format(tpts_negative) + ` | Balance: ` + App.format(tpts_positive + tpts_negative) + `</div>`
      s += `<div class='grey_highlight'>Tick ` + cnt + ` (` + App.format(pts) + `)</div>`

      tpts_positive = 0
      tpts_negative = 0
    }
    else if (item !== 0) {
      pts += item

      if (item > 0) {
        s += `<div class='report_line green_color'>+` + App.format(item) + `</div>`
        tpts_positive += item
        total_tpts_positive += item
      }
      else {
        s += `<div class='report_line red_color'>` + App.format(item) + `</div>`
        tpts_negative += item
        total_tpts_negative += item
      }
    }
  }

  s += `<div class='report_summary'>Positive: ` + App.format(tpts_positive) + ` | Negative: ` + App.format(tpts_negative) + ` | Balance: ` + App.format(tpts_positive + tpts_negative) + `</div>`
  s += `<div class='modal_actions'><div id='rep_copy' class='linkydiv'>Copy To Clipboard</div></div>`

  App.msg(s, false, `Game Report`)

  let ov = `<div class='report_overview'>`

  if (App.options.advanced) {
    ov += `<div class='report_stat'><div class='report_stat_label'>Elements Lit</div><div class='report_stat_val'>` + App.num_lit + `</div></div>`
    ov += `<div class='report_stat'><div class='report_stat_label'>Lit Trios Sold</div><div class='report_stat_val'>` + App.num_lit_trios + `</div></div>`
    ov += `<div class='report_stat'><div class='report_stat_label'>Lit Points</div><div class='report_stat_val'>` + App.format(App.gained_from_lit) + `</div></div>`
    ov += `<div class='report_stat'><div class='report_stat_label'>Elements Gone</div><div class='report_stat_val'>` + $(`.gone`).length + `</div></div>`
  }

  ov += `<div class='report_stat'><div class='report_stat_label'>Total Positive</div><div class='report_stat_val green_color'>` + App.format(total_tpts_positive) + `</div></div>`
  ov += `<div class='report_stat'><div class='report_stat_label'>Total Negative</div><div class='report_stat_val red_color'>` + App.format(total_tpts_negative) + `</div></div>`

  if (App.options.advanced) {
    ov += `<div class='report_stat'><div class='report_stat_label'>Balance</div><div class='report_stat_val'>` + App.format(total_tpts_positive + total_tpts_negative) + `</div></div>`
    ov += `<div class='report_stat'><div class='report_stat_label'>Bonus</div><div class='report_stat_val'>` + App.bonus + `% (` + App.format(App.bonus_points) + `)</div></div>`
  }

  ov += `<div class='report_stat'><div class='report_stat_label'>Final Balance</div><div class='report_stat_val'>` + App.format(App.points) + `</div></div>`
  ov += `<div class='report_stat'><div class='report_stat_label'>Ticks Skipped</div><div class='report_stat_val'>` + App.ticks_skipped + `</div></div>`
  ov += `</div>`

  $(ov).insertAfter($(`#report_setting`))

  $(`#rep_copy`).on(`click`, () => {
    App.copy_report()
  })
}

App.copy_report = () => {
  let body = document.querySelector(`#msg .modal_body`)
  App.copy_to_clipboard(body.innerText.replace(`Copy To Clipboard`, ``).replace(/\n\s*\n/g, `\n`).trim())
}

App.set_speed = () => {
  if ((App.options.speed === `Slow`) || (App.options.speed === `Linear`)) {
    App.loop_speed = App.speed_slow
  }
  else if (App.options.speed === `Normal`) {
    App.loop_speed = App.speed_normal
  }
  else if (App.options.speed === `Fast`) {
    App.loop_speed = App.speed_fast
  }
}

App.on_finish = () => {
  if (App.count > 0) {
    App.stop_loop()
  }

  App.playing = false
  App.start_music_fadeout()
  App.set_cursors_default()

  $(`#start`).html(`Play Again`).removeClass(`btn_stop`)
}

App.ended = () => {
  let cleared = $(`.gone`).length === App.elements.length
  let end_title

  if (cleared) {
    end_title = `Board Cleared!`
  }
  else {
    end_title = `Time's Up!`
  }

  App.on_finish()

  if ((App.points > 0) && (App.bonus > 0)) {
    App.bonus_points = Math.round(App.points * (App.bonus / 100))
    App.points = App.points + App.bonus_points
    App.update_points()
  }

  $(`#title`).html(`Game Ended`)
  App.set_title_state(`ended`)

  let score_html = `<div class='end_score_box'><div class='end_score_label'>Final Score</div><div class='end_score_value'>` + App.format(App.points) + `</div>`

  if (App.options.hints) {
    let s = score_html + `</div><div class='btn_stack'>`
    s += `<button id='end_play_again' class='dialog_btn btn_primary menu_button'>Play Again</button>`
    s += `<button id='end_hint_dis' class='dialog_btn menu_button'>Disable Hints</button>`
    s += `<button id='end_rep' class='dialog_btn menu_button'>Game Report</button>`
    s += `</div>`

    App.msg(s, true, end_title)
    App.play(`ended`)

    $(`#end_play_again`).on(`click`, () => {
      App.start()
    })

    $(`#end_hint_dis`).on(`click`, () => {
      App.disable_hints()
    })

    $(`#end_rep`).on(`click`, () => {
      App.show_report()
    })

    return
  }

  let btns = `<div class='btn_stack'><button id='end_play_again' class='dialog_btn btn_primary menu_button'>Play Again</button><button id='end_show_hs' class='dialog_btn menu_button'>High Scores</button><button id='end_rep' class='dialog_btn menu_button'>Game Report</button></div>`
  let setting = App.get_setting()
  let hs = App.get_setting_highscores(setting, App.options.advanced)
  let overall = App.highscores.Overall
  let overall_speed = App.highscores[`Overall - ` + App.options.speed]

  if (!App.options.hints && (App.points > hs[hs.length - 1])) {
    if (App.points > hs[0]) {
      App.msg(score_html + `<div class='end_badge'>New High Score!</div></div>` + btns, true, end_title)
      App.play(`highscore`)

      hs.push(App.points)
      hs.sort(function(a, b){return b - a})
      hs.splice(10, hs.length)

      if (App.options.advanced) {
        localStorage.setItem(App.ls_highscores_advanced, JSON.stringify(App.highscores))
      }
      else {
        localStorage.setItem(App.ls_highscores, JSON.stringify(App.highscores))
      }
    }
    else {
      App.msg(score_html + `</div>` + btns, true, end_title)
      App.play(`ended`)

      if (hs.indexOf(App.points) === -1) {
        hs.push(App.points)
        hs.sort(function(a, b){return b - a})
        hs.splice(10, hs.length)

        if (App.options.advanced) {
          localStorage.setItem(App.ls_highscores_advanced, JSON.stringify(App.highscores))
        }

        else {
          localStorage.setItem(App.ls_highscores, JSON.stringify(App.highscores))
        }
      }
    }
  }
  else {
    App.msg(score_html + `</div>` + btns, true, end_title)
    App.play(`ended`)
  }

  $(`#end_play_again`).on(`click`, () => {
    App.start()
  })

  $(`#end_show_hs`).on(`click`, () => {
    App.show_highscores(App.options.advanced)
  })

  $(`#end_rep`).on(`click`, () => {
    App.show_report()
  })

  overall.sort(function(a, b) {
    let x = a[0]
    let y = b[0]
    return y - x
  })

  if (App.points > overall_speed[overall_speed.length - 1][0]) {
    overall_speed.push([App.points, setting])

    overall_speed.sort(function(a, b) {
      let x = a[0]
      let y = b[0]

      return y - x
    })

    let counted = []
    let ncounted = []

    for (let i = 0; i < overall_speed.length; i++) {
      if ((overall_speed[i][1] === ``) || (ncounted.indexOf(overall_speed[i][1]) === -1)) {
        counted.push(overall_speed[i])
        ncounted.push(overall_speed[i][1])

        if (counted.length === 10) {
          break
        }
      }
    }

    App.highscores[`Overall - ` + App.options.speed] = counted

    if (App.options.advanced) {
      localStorage.setItem(App.ls_highscores_advanced, JSON.stringify(App.highscores))
    }
    else {
      localStorage.setItem(App.ls_highscores, JSON.stringify(App.highscores))
    }
  }

  if (App.points > overall[overall.length - 1][0]) {
    overall.push([App.points, setting])

    overall.sort(function(a, b) {
      let x = a[0]
      let y = b[0]

      return y - x
    })

    let counted = []
    let ncounted = []

    for (let i = 0; i < overall.length; i++) {
      if ((overall[i][1] === ``) || (ncounted.indexOf(overall[i][1]) === -1)) {
        counted.push(overall[i])
        ncounted.push(overall[i][1])

        if (counted.length === 10) {
          break
        }
      }
    }

    App.highscores.Overall = counted

    if (App.options.advanced) {
      localStorage.setItem(App.ls_highscores_advanced, JSON.stringify(App.highscores))
    }
    else {
      localStorage.setItem(App.ls_highscores, JSON.stringify(App.highscores))
    }
  }

  App.last_highscore = setting + `=` + App.points

  if (App.options.advanced) {
    App.last_highscore += `=Advanced`
  }
  else {
    App.last_highscore += `=Core`
  }
}

App.overlay_clicked = () => {
  $(`#overlay`).on(`click`, () => {
    App.hide_overlay()
  })

  $(`#foverlay`).on(`click`, () => {
    App.hide_foverlay()
  })
}

App.hide_overlays = () => {
  App.hide_overlay(true)
  App.hide_foverlay()
}

App.hide_overlay = (force = false) => {
  if (App.msg_open && (App.msg_closeable || force)) {
    $(`#overlay`).css(`display`, `none`)
    $(`#msg`).css(`display`, `none`)
    $(`#msg`).html(``)
    App.msg_open = false
    App.msg_closeable = false
  }
}

App.msg = (txt, temp_disable = false, title = ``) => {
  App.hide_foverlay()

  let header = `<div class='modal_header'><div class='modal_title'>` + title + `</div><button class='modal_close' aria-label='Close'>&times;</button></div>`
  let content = header + `<div class='modal_body'>` + txt + `</div>`

  $(`#overlay`).css(`display`, `block`)
  $(`#msg`).html(content)
  $(`#msg`).css(`display`, `flex`)
  $(`#msg .modal_body`).scrollTop(0)
  $(`#msg`)[0].focus()

  $(`#msg .modal_close`).on(`click`, () => {
    App.hide_overlay()
  })

  if (temp_disable) {
    $(`.dialog_btn, .modal_close`).prop(`disabled`, true)
    App.msg_closeable = false

    setTimeout(() => {
      $(`.dialog_btn, .modal_close`).prop(`disabled`, false)
      App.msg_closeable = true
    }, 1000)
  }
  else {
    App.msg_closeable = true
  }

  App.hs_setting = null
  App.msg_open = true
}

App.msg_align_btns = (alt = false) => {
  if (alt) {
    $(`#msg`).find(`.dialog_btn`).each(function() {
      $(this).width($(this).outerWidth())
    })
  }
  else {
    let w = 0

    $(`#msg`).find(`.dialog_btn`).each(function() {
      w = Math.max(w, $(this).outerWidth())
    })

    $(`#msg`).find(`.dialog_btn`).each(function() {
      $(this).width(w)
    })
  }
}

App.hide_foverlay = () => {
  if (App.fmsg_open) {
    $(`#foverlay`).css(`display`, `none`)
    $(`#fmsg`).css(`display`, `none`)
    $(`#fmsg`).html(``)
    App.fmsg_open = false
    App.fmsg_mode = null
  }
}

App.fmsg = (txt, el, title = ``) => {
  App.hide_overlay()

  if (el === App.fmsg_mode) {
    App.hide_foverlay()
    return false
  }

  let header = `<div class='fmsg_header'><span class='fmsg_title'>` + title + `</span><button class='fmsg_close' aria-label='Close'>&times;</button></div>`
  let content = header + `<div class='fmsg_body'>` + txt + `</div>`

  $(`#fmsg`).css(`display`, `flex`)
  $(`#fmsg`).css(`left`, `auto`)
  $(`#fmsg`).css(`right`, `auto`)
  $(`#fmsg`).html(content)
  $(`#foverlay`).css(`display`, `block`)
  $(`#fmsg .fmsg_body`).scrollTop(0)
  $(`#fmsg`)[0].focus()

  $(`#fmsg .fmsg_close`).on(`click`, () => {
    App.hide_foverlay()
  })

  App.fmsg_open = true
  App.fmsg_mode = el
  return true
}

App.fmsg_align_btns = (alt = false) => {
  if (alt) {
    $(`#fmsg`).find(`.dialog_btn`).each(function() {
      $(this).width($(this).outerWidth())
    })
  }
  else {
    let w = 0

    $(`#fmsg`).find(`.dialog_btn`).each(function() {
      w = Math.max(w, $(this).outerWidth())
    })

    $(`#fmsg`).find(`.dialog_btn`).each(function() {
      $(this).width(w)
    })
  }
}

App.position_fmsg = (el) => {
  $(`#fmsg`).css(`top`, $(`#top`).outerHeight() + 6)
  let rect = $(`#` + el)[0].getBoundingClientRect()
  let left = rect.left - ($(`#fmsg`).outerWidth() / 2) + (rect.width / 2)

  if (left < 8) {
    left = 8
  }

  if ((left + $(`#fmsg`).outerWidth()) > (document.documentElement.clientWidth - 8)) {
    $(`#fmsg`).css(`left`, `auto`)
    $(`#fmsg`).css(`right`, 8)
  }
  else {
    $(`#fmsg`).css(`left`, left)
  }
}

App.refresh = () => {
  location.reload()
}

App.play = (what) => {
  if (what === `music`) {
    if (App.options.music) {
      App.unmute_music()
    }
    else {
      App.mute_music()
    }

    App.play_audio($(`#music`)[0])
  }
  else if (App.options.sounds) {
    App.play_audio($(`#` + what)[0])
  }
}

App.play_audio = (audio) => {
  audio.pause()
  audio.currentTime = 0
  App.safe_play(audio)
}

App.safe_play = (audio) => {
  // play() returns a promise that rejects under autoplay restrictions
  let promise = audio.play()

  if (promise !== undefined) {
    promise.catch(() => {})
  }
}

App.music_control = () => {
  $(`#music`)[0].ontimeupdate = function() {
    if ((App.count > 0) && (this.currentTime > 73.2)) {
      this.currentTime = 4.5
    }
  }
}

App.pause_music = () => {
  $(`#music`)[0].pause()
}

App.resume_music = () => {
  App.safe_play($(`#music`)[0])
}

App.mute_music = () => {
  $(`#music`)[0].volume = 0
}

App.unmute_music = () => {
  $(`#music`)[0].volume = 1
}

App.start_music_fadeout = () => {
  if (App.music_fadeout_interval !== undefined) {
    clearInterval(App.music_fadeout_interval)
  }

  App.music_fadeout_interval = setInterval(App.music_fadeout, 100)
}

App.music_fadeout = () => {
  let new_volume = $(`#music`)[0].volume - 0.01

  if (new_volume >= 0) {
    $(`#music`)[0].volume = new_volume
  }
  else {
    if (App.music_fadeout_interval !== undefined) {
      clearInterval(App.music_fadeout_interval)
    }

    $(`#music`)[0].volume = 0
    $(`#music`)[0].pause()
    $(`#music`)[0].currentTime = 0
  }
}

App.to_top = () => {
  window.scrollTo(0, 0)
}

App.update_counter = () => {
  $(`#title`).html(App.count)
}

App.seed_picker = () => {
  let s = ``

  s += `<input id='seed_input' placeholder='0 – 999' type='number'>`
  s += `<div class='btn_stack'>`
  s += `<div class='btn_row'>`
  s += `<button id='seed_check_seed' class='dialog_btn btn_primary'>Ok</button>`
  s += `<button id='seed_random_seed' class='dialog_btn' title='Roll a random seed'>?</button>`
  s += `</div>`
  s += `<button id='seed_daily' class='dialog_btn'>Daily</button>`
  s += `<button id='seed_random' class='dialog_btn'>Random</button>`
  s += `</div>`

  if (App.fmsg(s, `seed`, `Seed`)) {
    App.position_fmsg(`seed`)
  }

  $(`#seed_check_seed`).on(`click`, () => {
    App.check_seed()
  })

  $(`#seed_random_seed`).on(`click`, () => {
    App.get_random_seed()
  })

  $(`#seed_daily`).on(`click`, () => {
    App.daily()
  })

  $(`#seed_random`).on(`click`, () => {
    App.change_seed(-1)
  })

  $(`#seed_input`).attr(`type`, `number`)
  $(`#seed_input`).attr(`max`, App.max_seed)
  $(`#seed_input`).attr(`min`, App.min_seed)

  $(`#seed_input`).on(`input`, function() {
    $(this).val(parseInt($(this).val()))

    if ($(this).val().length > 3) {
      $(this).val($(this).val().substring(0, 3))
    }
  })

  if (App.options.seed !== -1) {
    $(`#seed_input`).val(App.options.seed)
  }

  $(`#seed_input`).focus()
}

App.check_seed = () => {
  let input = $(`#seed_input`).val().trim()

  if (input === ``) {
    $(`#seed_input`).focus()
    return false
  }

  if (isNaN(input)) {
    $(`#seed_input`).focus()
    return false
  }

  if ((input < 0) || (input > App.max_seed)) {
    $(`#seed_input`).focus()
    return false
  }

  App.change_seed(input)
}

App.change_seed = (s, save = true) => {
  let seed

  if (s.toString() === `0.1`) {
    seed = 0.1
  }
  else {
    seed = parseInt(s)

    if (isNaN(seed)) {
      $(`#seed_input`).focus()
      return false
    }
  }

  App.options.seed = seed

  if (App.options.seed === -1) {
    $(`#seed`).html(`#`)
  }
  else if (App.options.seed === 0.1) {
    $(`#seed`).html(`Fun`)
  }
  else {
    $(`#seed`).html(`#` + App.options.seed)
  }

  if (save) {
    App.update_options()
  }

  App.hide_and_stop()
}

App.get_random_seed = () => {
  Math.seedrandom()
  let r = App.get_random_int(App.min_seed, App.max_seed)

  if (parseInt($(`#seed_input`).val()) === r) {
    r += 1

    if (r > App.max_seed) {
      r = App.min_seed
    }
  }

  $(`#seed_input`).val(r).focus()
}

App.get_daily = () => {
  let d = new Date()
  let s = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
  Math.seedrandom(s)
  return App.get_random_int(App.min_seed, App.max_seed)
}

App.daily = () => {
  App.change_seed(App.get_daily())
}

App.speed_picker = () => {
  let speeds = App.speeds
  let s = `<div class='btn_stack'>`

  for (let i = 0; i < speeds.length; i++) {
    let sp = speeds[i]
    let cls = `dialog_btn`

    if (App.options.speed === sp) {
      cls += ` btn_active`
    }

    s += `<button id='speed_` + sp.toLowerCase() + `' class='` + cls + `'>` + sp + `</button>`
  }

  s += `</div>`

  if (App.fmsg(s, `speed`, `Speed`)) {
    App.position_fmsg(`speed`)
  }

  $(`#speed_slow`).on(`click`, () => {
    App.change_speed(`Slow`)
  })

  $(`#speed_normal`).on(`click`, () => {
    App.change_speed(`Normal`)
  })

  $(`#speed_fast`).on(`click`, () => {
    App.change_speed(`Fast`)
  })

  $(`#speed_linear`).on(`click`, () => {
    App.change_speed(`Linear`)
  })
}

App.change_speed = (what, save = true) => {
  App.options.speed = what
  $(`#speed`).html(what)

  if (save) {
    App.update_options()
  }

  App.hide_and_stop()
}

App.mode_picker = () => {
  let core_cls = `dialog_btn`
  let adv_cls = `dialog_btn`

  if (App.options.advanced) {
    adv_cls += ` btn_active`
  }
  else {
    core_cls += ` btn_active`
  }

  let s = `<div class='btn_stack'>`
  s += `<button id='mode_core' class='` + core_cls + `'>Core</button>`
  s += `<button id='mode_advanced' class='` + adv_cls + `'>Advanced</button>`
  s += `</div>`

  if (App.fmsg(s, `mode`, `Mode`)) {
    App.position_fmsg(`mode`)
  }

  $(`#mode_core`).on(`click`, () => {
    App.change_mode(false)
  })

  $(`#mode_advanced`).on(`click`, () => {
    App.change_mode(true)
  })
}

App.change_mode = (advanced, save = true) => {
  App.options.advanced = advanced
  $(`#mode`).html(App.get_mode_text())

  if (save) {
    App.update_options()
  }

  App.hide_and_stop()
}

App.get_random_int = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

App.check_firstime = () => {
  if (localStorage.getItem(`firstime`) === null) {
    App.show_instructions()
    localStorage.setItem(`firstime`, `check`)
  }
}

App.key_detection = () => {
  $(document).on(`keydown`, function(e) {
    if (!$(`input`).is(`:focus`)) {
      if (e.key === `Backspace`) {
        App.toggle_menu()
        e.preventDefault()
        return
      }
      else if (e.key === `Enter`) {
        if (!App.playing && !App.fmsg_open && (!App.msg_open || (App.msg_closeable && ($(`#title`).html() === `Game Ended`)))) {
          App.start()
          e.preventDefault()
          return
        }
      }
      else if (e.key === ` `) {
        App.toggle_pause()
        e.preventDefault()
        return
      }
    }
    else if (e.key === `Enter`) {
      if ($(`#seed_input`).is(`:focus`)) {
        App.check_seed()
        return
      }
    }

    if (e.key === `Escape`) {
      App.check_escape()
    }

    if (!App.msg_open && !App.fmsg_open && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if ((e.key === `ArrowDown`) || (e.key === `s`) || (e.key === `S`)) {
        window.scrollTo(0, document.documentElement.scrollHeight)
      }
      else if ((e.key === `ArrowUp`) || (e.key === `w`) || (e.key === `W`)) {
        window.scrollTo(0, 0)
      }
    }
  })
}

App.stop = () => {
  App.playing = false
  App.clear_started()
  App.stop_loop()
  App.stop_all_audio()
  App.hide_overlays()
  $(`#main_container`).html(``).removeClass(`fit_grid`)
  $(`#title`).html(App.main_title)
  App.set_title_state(`idle`)
  $(`#points`).html(``).removeClass(`points_negative`)
  $(`#start`).html(`Start`).removeClass(`btn_stop`)
  $(`body`).removeClass(`fit_mode`).addClass(`splash_screen`)
}

App.stop_all_sounds = () => {
  $(`.sound`).each(function() {
    this.pause()
    this.currentTime = 0
  })
}

App.stop_the_music = () => {
  $(`#music`)[0].pause()
  $(`#music`)[0].currentTime = 0
}

App.stop_all_audio = () => {
  App.stop_all_sounds()
  App.stop_the_music()
}

App.show_menu = () => {
  let s = `<div id='msg_menu' class='btn_stack'>`

  s += `<button id='menu_instructions' class='dialog_btn menu_button'>Instructions</button>`
  s += `<button id='menu_strategy' class='dialog_btn menu_button'>Strategy &amp; Meta</button>`
  s += `<button id='menu_highscores' class='dialog_btn menu_button'>High Scores</button>`
  s += `<button id='menu_options' class='dialog_btn menu_button'>Options</button>`
  s += `<button id='menu_about' class='dialog_btn menu_button'>About</button>`
  s += `</div>`

  App.msg(s, false, `Menu`)

  $(`#menu_instructions`).on(`click`, () => {
    App.show_instructions()
  })

  $(`#menu_strategy`).on(`click`, () => {
    App.show_strategy()
  })

  $(`#menu_highscores`).on(`click`, () => {
    App.show_highscores(App.options.advanced)
  })

  $(`#menu_options`).on(`click`, () => {
    App.show_options()
  })

  $(`#menu_about`).on(`click`, () => {
    App.show_about()
  })
}

App.toggle_menu = () => {
  if ($(`#msg_menu`).length === 0) {
    App.show_menu()
  }
  else {
    App.hide_overlay()
  }
}

App.clear_highscores = (advanced) => {
  let conf

  if (advanced) {
    conf = confirm(`This will delete all your Advanced high scores. Are you sure?`)
  }
  else {
    conf = confirm(`This will delete all your Core high scores. Are you sure?`)
  }

  if (conf) {
    if (advanced) {
      localStorage.removeItem(App.ls_highscores_advanced)
    }
    else {
      localStorage.removeItem(App.ls_highscores)
    }

    App.show_highscores(advanced)
  }
}

let resize_timer = (() => {
  let timer

  return function() {
    clearTimeout(timer)
    timer = setTimeout(() => {
      App.fit()
    }, 350)
  }
})()

App.resize_events = () => {
  $(window).on(`resize`, () => {
    resize_timer()
  })
}

App.play_with_hints = () => {
  App.options.hints = true
  App.update_options()
  App.start()
}

App.disable_hints = () => {
  App.options.hints = false
  App.update_options()
  $(`#end_hint_dis`).remove()

  $(`.element_container`).each(function() {
    $(this).removeClass(`pulsating`)
  })
}

App.title_click = () => {
  if (App.playing && App.started) {
    App.toggle_pause()
  }
  else if ($(`#title`).html() === App.main_title) {
    App.show_about()
  }
  else if ($(`#title`).html() === `Game Ended`) {
    App.show_report()
  }
}

App.title_double_click = () => {
  if ($(`#title`).html() === `Starting Game`) {
    if (App.options.seed === 0.1) {
      App.change_seed(`-1`)
    }

    else {
      App.change_seed(`0.1`)
    }

    App.start()
  }
}

App.toggle_pause = () => {
  if ((App.tick_timer !== undefined) && App.playing && App.started) {
    if (App.tick_timer.active) {
      App.tick_timer.pause()
      App.pause_music()
      App.paused = true
      $(`#title`).html(`Paused`)
      App.set_title_state(`paused`)
      App.set_cursors_default()
    }
    else {
      App.tick_timer.resume()
      App.resume_music()
      App.update_counter()
      App.set_title_state(`playing`)
      App.paused = false
      App.set_cursors_pointer()
    }
  }
}

App.set_cursors_pointer = () => {
  $(`.element_container`).each(function() {
    if (!$(this).hasClass(`gone`)) {
      $(this).removeClass(`cursor_default`).addClass(`cursor_pointer`)
    }
  })
}

App.set_cursors_default = () => {
  $(`.element_container`).each(function() {
    if (!$(this).hasClass(`gone`)) {
      $(this).removeClass(`cursor_pointer`).addClass(`cursor_default`)
    }
  })
}

App.succ = () => {
  console.log(`%cThis is a browser feature intended for developers. If someone told you to copy-paste something here to enable a feature, it is a scam and might give them access to your memes.`, `color: red; font-size: x-large`)
}

App.get_setting_title = () => {
  return `Elements (` + App.get_full_setting() + `)`
}

App.update_title = () => {
  document.title = App.get_setting_title()
}

App.disable_context_menus = () => {
  $(`#main_container`)[0].addEventListener(`contextmenu`, event => event.preventDefault())
  $(`#overlay`)[0].addEventListener(`contextmenu`, event => event.preventDefault())
  $(`#foverlay`)[0].addEventListener(`contextmenu`, event => event.preventDefault())
  $(`#left_side`)[0].addEventListener(`contextmenu`, event => event.preventDefault())
  $(`#title_container`)[0].addEventListener(`contextmenu`, event => event.preventDefault())
  $(`#right_side`)[0].addEventListener(`contextmenu`, event => event.preventDefault())
}

App.start_context_menus = () => {
  $.contextMenu(
    {
      selector: `#title`,
      items:
		{
		  lsc1:
			{
			  name: `Copy Setting To Clipboard`, callback(key, opt) {
			    App.copy_setting()
			  },
			},
		},
    })
}

App.copy_setting = () => {
  App.copy_to_clipboard(App.get_setting_title())
}

App.copy_to_clipboard = (s) => {
  let fallback = () => {
    // navigator.clipboard is unavailable outside secure contexts (e.g. plain http on a LAN)
    let area = document.createElement(`textarea`)
    area.value = s
    area.style.position = `fixed`
    area.style.opacity = `0`
    document.body.appendChild(area)
    area.select()

    try {
      document.execCommand(`copy`)
    }
    catch (err) {
      console.error(err)
    }

    area.remove()
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(s).catch(fallback)
  }
  else {
    fallback()
  }

  App.play(`pup2`)
}

App.subtract_count = () => {
  App.count -= 1

  if (App.count < 0) {
    App.count = 0
  }
  else {
    App.ticks_skipped += 1
  }
}

App.left_side_clicks = () => {
  $(`#seed`).on(`click`, () => {
    App.seed_picker()
  })

  $(`#speed`).on(`click`, () => {
    App.speed_picker()
  })

  $(`#mode`).on(`click`, () => {
    App.mode_picker()
  })

  $(`#start`).on(`click`, () => {
    App.check_start()
  })
}

App.title_clicks = () => {
  $(`#title`).on(`click`, () => {
    App.title_click()
  })

  $(`#title`).on(`dblclick`, () => {
    App.title_double_click()
  })
}

App.right_side_clicks = () => {
  $(`#points`).on(`click`, () => {
    App.show_highscores(App.options.advanced)
  })

  $(`#strategy`).on(`click`, () => {
    App.show_strategy()
  })

  $(`#menu`).on(`click`, () => {
    App.show_menu()
  })
}