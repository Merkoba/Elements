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
  let main = DOM.el(`#main_container`)
  let html = ``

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

    html += s
  }

  main.innerHTML = html

  for (let [id, cont] of App.containers().entries()) {
    // Intentionally accept all mouse buttons (left, right, middle) without filtering e.button.
    // This is part of the gameplay: it lets mouse players easily "double-click" (for example,
    // to quickly sell and buy back to freeze an element) by pressing left and right click together.
    DOM.ev(cont, `mousedown`, () => {
      if (App.playing && App.started && !App.paused) {
        App.click_events(cont)
      }
    })

    DOM.dataset(cont, `id`, id)
  }
}

// Element tiles in board order (index matches element.id)
App.containers = () => {
  return DOM.els(`.element_container`)
}

App.container = (id) => {
  return App.containers()[id]
}

App.fit = () => {
  if (App.tutorial_active()) {
    return
  }

  if (DOM.el(`#main_container`).innerHTML !== ``) {
    DOM.toggle_class(`#main_container`, `fit_grid`, App.options.fit)
    DOM.toggle_class(document.body, `fit_mode`, App.options.fit)
  }
}

App.click_events = (parent) => {
  let element = App.elements[DOM.dataset(parent, `id`)]

  if (element.gone || element.frozen || element.deactivated) {
    return
  }

  if (App.tutorial_active() && !App.tut_allow_click(element)) {
    return
  }

  let btn = DOM.el(`.element_patent_btn`, parent)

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

        let cont = App.container(element.id)
        DOM.remove_class(cont, `green red neutral`)
        DOM.add_class(cont, `blue`)

        if (element.profit === 1000000) {
          element.freeze_chain += 1
        }
      }
    }

    DOM.add_class(parent, `owned`)
    DOM.add_class(btn, `btn_sell`)
    btn.innerHTML = `Sell Patent`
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

    DOM.remove_class(parent, `owned`)
    DOM.remove_class(btn, `btn_sell`)
    btn.innerHTML = `Buy Patent`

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

              for (let id of [id1, id2, id3]) {
                let cont = App.container(id)
                DOM.remove(DOM.el(`.element_patent_btn`, cont))
                DOM.add_class(cont, `pulsetrio`)
              }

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
    App.set_direction_label(element, `dir_up`, `▲ UP`)
  }

  if (element.profit >= 1000000) {
    element.direction = `down`
    App.set_direction_label(element, `dir_down`, `▼ DOWN`)
  }
}

App.set_direction_label = (element, cls, text) => {
  let dir = DOM.el(`.element_direction`, App.container(element.id))

  if (!dir) {
    return
  }

  DOM.remove_class(dir, `dir_up dir_down dir_lit`)
  DOM.add_class(dir, cls)
  dir.innerHTML = text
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
  let containers = App.containers()

  for (let i = 0; i < App.elements.length; i++) {
    let element = App.elements[i]

    if (element.gone) {
      continue
    }

    let cont = containers[i]

    if (element.lit) {
      App.gone(cont, element)
      continue
    }

    element.soldonce = false

    if (element.frozen) {
      element.frozen = false
      DOM.remove_class(cont, `blue`)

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

    DOM.el(`.element_profit`, cont).innerHTML = App.format(element.profit)

    if (element.lit) {
      DOM.add_class(cont, `yellow`)
      App.set_direction_label(element, `dir_lit`, `★ LIT`)
    }
    else {
      DOM.remove_class(cont, `green red neutral`)
      DOM.add_class(cont, App.profit_class(element.profit))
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
  DOM.remove_class(cont, `yellow owned cursor_pointer`)
  DOM.add_class(cont, `cursor_default gone`)

  if (element.bonus > 0) {
    cont.innerHTML = `<div class='bonus'>` + element.bonus + `</div>`
    App.bonus += element.bonus
  }
  else {
    DOM.empty(cont)
  }

  element.owned = false
  element.lit = false

  if (element.deactivated) {
    element.deactivated = false
  }

  element.gone = true
}

App.make_all_gone = () => {
  let containers = App.containers()

  for (let i = 0; i < App.elements.length; i++) {
    App.gone(containers[i], App.elements[i])
  }
}

App.remove_pulsetrios = () => {
  for (let cont of DOM.els(`.pulsetrio`)) {
    DOM.remove_class(cont, `pulsetrio`)
  }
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
  else if (DOM.els(`.gone`).length === App.elements.length) {
    App.ended()
  }
  else {
    App.play(`pup`)
  }
}
