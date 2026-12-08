// Game engine: board generation, rendering, clicks, ticks and the tick timer

App.generate = () => {
  if (App.options.seed === -1) {
    Math.seedrandom()
  }
  else {
    Math.seedrandom(App.options.seed)
  }

  for (let i = 0; i < App.elements.length; i++) {
    let element = App.elements[i]
    App.reset_element(element, i)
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
    App.fix_direction(element)
  }

  App.render_board(false)
}

App.reset_element = (element, id) => {
  element.owned = false
  element.id = id
  element.soldonce = false
  element.frozen = false
  element.freeze_chain = 0
  element.lit = false
  element.deactivated = false
  element.gone = false
  element.bonus = 0
}

App.fix_direction = (element) => {
  if ((element.profit === 1000000) && (element.direction === `up`)) {
    element.direction = `down`
  }
  else if ((element.profit === -1000000) && (element.direction === `down`)) {
    element.direction = `up`
  }
}

// Draws App.elements as tiles from their current state (also used by the tutorial)
App.render_board = (show_buttons) => {
  $(`#main_container`).html(``)

  for (let i = 0; i < App.elements.length; i++) {
    let element = App.elements[i]
    let dir
    let dir_cls

    if (element.lit) {
      dir = `★ LIT`
      dir_cls = `dir_lit`
    }
    else if (element.direction === `up`) {
      dir = `▲ UP`
      dir_cls = `dir_up`
    }
    else {
      dir = `▼ DOWN`
      dir_cls = `dir_down`
    }

    let s = ``
    s += `<div class='element_container cursor_default`

    if (element.lit) {
      s += ` yellow`
    }
    else if (element.frozen) {
      s += ` blue`
    }
    else {
      s += ` ` + App.profit_class(element.profit)
    }

    if (element.owned) {
      s += ` owned`
    }

    if (App.options.hints && !App.tutorial_active() && ((element.profit === 0) || (element.profit === 200000)) && (element.direction === `up`)) {
      s += ` pulsating`
    }

    s += `'>`

    let btn_cls = `element_patent_btn`
    let btn_txt = `Buy Patent`

    if (element.owned) {
      btn_cls += ` btn_sell`
      btn_txt = `Sell Patent`
    }

    let btn_style = ``

    if (!show_buttons) {
      btn_style = ` style='display:none'`
    }

    s += `<div class='element_name'>` + element.name + `</div>`
    s += `<div class='element_profit'>` + App.format(element.profit) + `</div>`
    s += `<div class='element_direction ` + dir_cls + `'>` + dir + `</div>`
    s += `<button class='` + btn_cls + `'` + btn_style + `>` + btn_txt + `</button>`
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
  if (App.tutorial_active()) {
    return
  }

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

  if (App.tutorial_active() && !App.tut_allow_click(element)) {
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

    if (App.is_advanced()) {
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

    if (App.is_advanced()) {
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

  if (App.tutorial_active()) {
    App.tut_after_click()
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

App.subtract_count = () => {
  App.count -= 1

  if (App.count < 0) {
    App.count = 0
  }
  else {
    App.ticks_skipped += 1
  }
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

App.check_state = () => {
  if (App.tutorial_active()) {
    App.play(`pup`)
    App.tut_after_tick()
    return
  }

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
