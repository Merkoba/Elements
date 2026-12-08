// Interactive tutorial and first-visit welcome card.
// Lessons run on small hand-built boards with no timer: a tick only happens
// when the player presses Next Tick, and each step only accepts the clicks it teaches.

App.tut = {
  active: false,
  lesson: 0,
  step: 0,
  nudge: ``,
}

App.ls_tutorial = `tutorial_v1`

// Shorthand for a tutorial tile by its index on the lesson board
App.tt = (i) => {
  return App.elements[i]
}

App.tut_lessons = [
  {
    name: `Buy Low, Sell High`,
    points: 0,
    tiles: [
      {name: `Carbonadium`, profit: 0, direction: `up`},
      {name: `Kryptonite`, profit: -600000, direction: `down`},
      {name: `Mithril`, profit: 600000, direction: `down`},
    ],
    steps: [
      {
        type: `action`,
        text: `Every tile has a <strong>Profit</strong> that moves 200,000 each tick, in the direction shown. <strong>Carbonadium</strong> is at <strong>0</strong> and going <strong>UP</strong>, and buying at 0 is free. Click it to buy its patent.`,
        targets: [0],
        check: () => App.tt(0).owned,
      },
      {
        type: `tick`,
        text: `You own it. After every tick, each tile you own pays out its profit. Press <strong>Next Tick</strong> (or Space).`,
      },
      {
        type: `tick`,
        text: () => `It climbed to <strong>${App.format(App.tt(0).profit)}</strong> and paid you that much. Keep pressing <strong>Next Tick</strong> until it reaches <strong>1,000,000</strong>.`,
        check: () => App.tt(0).profit === 1000000,
      },
      {
        type: `action`,
        text: `At 1,000,000 it turns <strong>DOWN</strong>, so it can only lose value from here. But its sell price just hit its maximum: <strong>5,000,000</strong>. Sell it now.`,
        targets: [0],
        check: () => !App.tt(0).owned,
      },
      {
        type: `done`,
        text: () => `You turned a free patent into <strong>${App.format(App.points)}</strong> points. That's the core of the game: buy cheap on the way up, sell at the peak, and drop falling tiles before they go red.`,
      },
    ],
  },
  {
    name: `Freezing`,
    points: 0,
    tiles: [
      {name: `Carbonadium`, profit: 0, direction: `up`, owned: true},
      {name: `Byzanium`, profit: 400000, direction: `up`},
    ],
    steps: [
      {
        type: `action`,
        text: `In Advanced mode you can <strong>freeze</strong> a tile: sell it and buy it back <strong>in the same tick</strong>. You already own Carbonadium. First, sell it.`,
        targets: [0],
        check: () => !App.tt(0).owned,
      },
      {
        type: `action`,
        text: `Now buy it back, before the tick ends.`,
        targets: [0],
        check: () => App.tt(0).frozen,
      },
      {
        type: `tick`,
        text: `It's <strong>frozen</strong> (blue). A frozen tile skips the next tick: its profit and direction stay put. At 0 this cost nothing. Press <strong>Next Tick</strong> and watch Byzanium move while Carbonadium holds still.`,
      },
      {
        type: `done`,
        text: `Byzanium moved, Carbonadium stayed at 0. Freezing lets you decide <strong>when</strong> a tile moves, and almost every advanced technique is built on that.`,
      },
    ],
  },
  {
    name: `Going Lit`,
    points: 0,
    tiles: [
      {name: `Vibranium`, profit: 1000000, direction: `down`, owned: true},
      {name: `Duranium`, profit: 200000, direction: `up`},
    ],
    steps: [
      ...tut_freeze_rounds(),
      {
        type: `action`,
        text: `It's <strong>Lit</strong>! Profit is now <strong>5,000,000</strong> and it sells for <strong>25,000,000</strong>. Lit tiles leave the board on the next tick, so sell it now.`,
        targets: [0],
        check: () => !App.tt(0).owned,
      },
      {
        type: `done`,
        text: `Lit tiles are hugely valuable on their own, but they're even better sold in threes.`,
      },
    ],
  },
  {
    name: `Lit Trios`,
    points: 0,
    tiles: [
      {name: `Adamantium`, lit: true, owned: true},
      {name: `Orichalcum`, lit: true, owned: true},
      {name: `Unobtanium`, lit: true, owned: true},
    ],
    steps: [
      {
        type: `action`,
        text: `Selling <strong>3 Lit tiles in a row, in the same tick</strong>, forms a <strong>Lit Trio</strong>, which adds a bonus to your final score. Sell all three.`,
        targets: [0, 1, 2],
        allow: (el) => el.owned,
        check: () => App.num_lit_trios >= 1,
      },
      {
        type: `tick`,
        text: `Lit Trio! Each of those tiles carries a <strong>1%</strong> bonus. Press <strong>Next Tick</strong>: they leave the board and bank their bonus.`,
      },
      {
        type: `done`,
        text: `<strong>+3%</strong> to your final score (see the points display). Trios stack when you sell several <strong>in the same tick</strong>: the 2nd trio is worth 2% per tile, the 3rd 3%, and so on. Four trios in one tick give <strong>+30%</strong>. Buying anything mid-cashout breaks the chain.`,
      },
    ],
  },
  {
    name: `Syncing Up`,
    points: 5000000,
    tiles: [
      {name: `Mithril`, profit: 600000, direction: `up`, owned: true},
      {name: `Uridium`, profit: 600000, direction: `up`, owned: true},
      {name: `Dilithium`, profit: 800000, direction: `up`, owned: true},
      {name: `Tritanium`, profit: 800000, direction: `up`, owned: true},
    ],
    steps: [
      {
        type: `action`,
        text: `To make big trio waves, tiles must reach 1,000,000 <strong>on the same tick</strong>. These two pairs are one step apart, so they never will. Fix it: <strong>freeze the two leaders</strong> (800,000) by selling and buying back each one.`,
        targets: [2, 3],
        check: () => App.tt(2).frozen && App.tt(3).frozen,
      },
      {
        type: `tick`,
        text: `Both leaders are frozen (it cost 800,000 each). Press <strong>Next Tick</strong>.`,
      },
      {
        type: `tick`,
        text: `The leaders held while the others caught up: all four are at <strong>800,000 UP</strong>, in sync. Press <strong>Next Tick</strong>.`,
      },
      {
        type: `done`,
        text: `All four reached <strong>1,000,000</strong> together. From here you'd freeze them 3 times as a group so they go Lit at once, then sell them as trios in a single tick. Each 200,000 gap needs one tick of pause, and you always pause the leaders. That's how billion-point runs are built.`,
      },
    ],
  },
]

// Lesson 3's three sell/buy/tick rounds (a hoisted function declaration, so the lesson list above can call it)
function tut_freeze_rounds() {
  let steps = []

  for (let n = 1; n <= 3; n++) {
    let intro

    if (n === 1) {
      intro = `<strong>Vibranium</strong> is at <strong>1,000,000</strong>, where buy and sell price are both 5,000,000, so freezing it is free. Freeze it <strong>3 ticks in a row</strong> and it turns <strong>Lit</strong>. Freeze 1 of 3: sell it.`
    }
    else {
      intro = `It held at 1,000,000 and paid you 1,000,000. Freeze ${n} of 3: sell it.`
    }

    steps.push({
      type: `action`,
      text: intro,
      targets: [0],
      check: () => !App.tt(0).owned,
    })

    steps.push({
      type: `action`,
      text: `Buy it back to complete freeze ${n} of 3.`,
      targets: [0],
      check: () => App.tt(0).frozen,
    })

    steps.push({
      type: `tick`,
      text: `Frozen (${n} of 3). Press <strong>Next Tick</strong>.`,
    })
  }

  return steps
}

App.tut_current = () => {
  return App.tut_lessons[App.tut.lesson].steps[App.tut.step]
}

App.tut_text = (step) => {
  if (typeof step.text === `function`) {
    return step.text()
  }

  return step.text
}

App.tut_start = (lesson) => {
  App.stop()
  App.hide_overlays()

  App.tut.active = true
  App.tut.lesson = lesson
  App.tut.step = 0
  App.tut.nudge = ``

  let def = App.tut_lessons[lesson]

  App.elements = def.tiles.map((t, i) => {
    let el = {name: t.name}
    App.reset_element(el, i)

    if (t.lit) {
      el.lit = true
      el.profit = 5000000
      el.direction = `down`
    }
    else {
      el.profit = t.profit
      el.direction = t.direction
      App.fix_direction(el)
    }

    el.owned = Boolean(t.owned)
    return el
  })

  App.sold_on_tick = []
  App.report = []
  App.num_lit = 0
  App.num_lit_trios = 0
  App.gained_from_lit = 0
  App.ticks_skipped = 0
  App.bonus = 0
  App.bonus_points = 0
  App.lit_trios_on_tick = 0
  App.points = def.points
  App.count = 999
  App.paused = false
  App.playing = true
  App.started = true

  DOM.remove_class(document.body, `splash_screen fit_mode`)
  DOM.add_class(document.body, `tutorial_mode`)
  DOM.remove_class(`#main_container`, `fit_grid`)
  DOM.add_class(`#main_container`, `tutorial_grid`)
  App.render_board(true)
  App.set_cursors_pointer()

  App.update_counter()
  App.set_title_state(`playing`)
  App.update_points()
  App.to_top()
  App.tut_render()
}

App.tut_exit = () => {
  if (!App.tut.active) {
    return
  }

  App.tut.active = false
  App.elements = App.base_elements
  App.playing = false
  App.started = false
  App.points = 0
  App.bonus = 0
  App.count = 0
  let bar = DOM.el(`#tutorial_bar`)
  DOM.empty(bar)
  bar.style.display = `none`
  DOM.empty(`#main_container`)
  DOM.remove_class(`#main_container`, `tutorial_grid`)
  DOM.remove_class(document.body, `tutorial_mode`)
}

App.tut_allow_click = (element) => {
  let step = App.tut_current()

  if (step.type === `tick`) {
    App.tut_set_nudge(`Press Next Tick (or Space) to continue.`)
    return false
  }

  if (step.type === `done`) {
    return false
  }

  let ok = (step.targets || []).includes(element.id)

  if (ok && step.allow) {
    ok = step.allow(element)
  }

  if (!ok) {
    App.tut_set_nudge(`Not that one. Click the highlighted tile.`)
  }

  return ok
}

App.tut_after_click = () => {
  let step = App.tut_current()
  App.tut.nudge = ``

  if ((step.type === `action`) && step.check()) {
    App.tut_advance()
  }
  else {
    App.tut_render()
  }
}

App.tut_next_tick = () => {
  if (!App.tut.active) {
    return
  }

  let step = App.tut_current()

  if (step.type === `tick`) {
    App.tick()
  }
  else if (step.type === `action`) {
    App.tut_set_nudge(`Finish this step first by clicking the highlighted tile.`)
  }
}

App.tut_after_tick = () => {
  let step = App.tut_current()
  App.tut.nudge = ``

  if (!step.check || step.check()) {
    App.tut_advance()
  }
  else {
    App.tut_render()
  }
}

App.tut_advance = () => {
  let steps = App.tut_lessons[App.tut.lesson].steps
  App.tut.step = Math.min(App.tut.step + 1, steps.length - 1)

  if (App.tut_current().type === `done`) {
    App.tut_mark_done(App.tut.lesson)
    App.play(`pup2`)
  }

  App.tut_render()
}

App.tut_set_nudge = (txt) => {
  App.tut.nudge = txt
  App.tut_render()
  let el = DOM.el(`#tutorial_bar .tut_nudge`)
  DOM.remove_class(el, `tut_shake`)
  void el.offsetWidth
  DOM.add_class(el, `tut_shake`)
}

App.tut_get_done = () => {
  try {
    let list = JSON.parse(localStorage.getItem(App.ls_tutorial))

    if (Array.isArray(list)) {
      return list
    }
  }
  catch (err) {
    // Ignore unreadable progress
  }

  return []
}

App.tut_mark_done = (lesson) => {
  let list = App.tut_get_done()

  if (!list.includes(lesson)) {
    list.push(lesson)
  }

  try {
    localStorage.setItem(App.ls_tutorial, JSON.stringify(list))
  }
  catch (err) {
    // Progress is a convenience only
  }
}

App.tut_render = () => {
  let lesson = App.tut_lessons[App.tut.lesson]
  let step = App.tut_current()
  let total = App.tut_lessons.length
  let done_list = App.tut_get_done()
  let last = App.tut.lesson === (total - 1)

  let dots = ``

  for (let i = 0; i < total; i++) {
    let cls = `tut_dot`

    if (i === App.tut.lesson) {
      cls += ` tut_dot_current`
    }

    if (done_list.includes(i)) {
      cls += ` tut_dot_done`
    }

    dots += `<button class='${cls}' data-lesson='${i}' title='${App.tut_lessons[i].name}'>${i + 1}</button>`
  }

  let s = ``
  s += `<div class='tut_head'>`
  s += `<div class='tut_title'><span class='tut_kicker'>Lesson ${App.tut.lesson + 1} of ${total}</span><span class='tut_name'>${lesson.name}</span></div>`
  s += `<div class='tut_dots'>${dots}</div>`
  s += `</div>`

  let text_cls = `tut_text`

  if (step.type === `done`) {
    text_cls += ` tut_text_done`
  }

  s += `<div class='${text_cls}'>${App.tut_text(step)}</div>`
  s += `<div class='tut_nudge'>${App.tut.nudge}</div>`
  s += `<div class='tut_actions'>`

  if (step.type === `done`) {
    if (last) {
      s += `<button id='tut_meta' class='dialog_btn btn_primary'>Strategy &amp; Meta</button>`
      s += `<button id='tut_play' class='dialog_btn'>Play a Game</button>`
    }
    else {
      s += `<button id='tut_next_lesson' class='dialog_btn btn_primary'>Next Lesson</button>`
    }

    s += `<button id='tut_restart' class='dialog_btn'>Replay Lesson</button>`
  }
  else {
    let dis = ``
    let cls = `dialog_btn btn_primary`

    if (step.type === `tick`) {
      cls += ` tut_pulse_btn`
    }
    else {
      dis = ` disabled`
    }

    s += `<button id='tut_tick' class='${cls}'${dis}>Next Tick</button>`
    s += `<button id='tut_restart' class='dialog_btn'>Restart Lesson</button>`
  }

  s += `<button id='tut_exit' class='dialog_btn'>Exit</button>`
  s += `</div>`

  let bar = DOM.el(`#tutorial_bar`)
  bar.innerHTML = s
  bar.style.display = `block`

  DOM.ev(`#tut_tick`, `click`, () => {
    App.tut_next_tick()
  })

  DOM.ev(`#tut_restart`, `click`, () => {
    App.tut_start(App.tut.lesson)
  })

  DOM.ev(`#tut_next_lesson`, `click`, () => {
    App.tut_start(App.tut.lesson + 1)
  })

  DOM.ev(`#tut_meta`, `click`, () => {
    App.show_strategy()
  })

  DOM.ev(`#tut_play`, `click`, () => {
    App.start()
  })

  DOM.ev(`#tut_exit`, `click`, () => {
    App.stop()
  })

  for (let dot of DOM.els(`.tut_dot`, bar)) {
    DOM.ev(dot, `click`, () => {
      App.tut_start(parseInt(dot.dataset.lesson))
    })
  }

  App.tut_highlight(step)
}

App.tut_highlight = (step) => {
  let containers = App.containers()

  for (let cont of containers) {
    DOM.remove_class(cont, `tut_target tut_dim`)
  }

  if (step.type !== `action`) {
    return
  }

  for (let el of App.elements) {
    if (el.gone) {
      continue
    }

    let cont = containers[el.id]
    let target = (step.targets || []).includes(el.id) && !el.frozen && !el.deactivated

    if (target && step.allow) {
      target = step.allow(el)
    }

    if (target) {
      DOM.add_class(cont, `tut_target`)
    }
    else {
      DOM.add_class(cont, `tut_dim`)
    }
  }
}

App.show_welcome = () => {
  let s = `<div class='welcome'>`
  s += `<p class='welcome_lead'>A real-time market of <strong>54 elements</strong> that rise and fall every few seconds.</p>`
  s += `<p>Buy low and sell high. Then learn to <strong>freeze</strong> tiles, make them <strong>Lit</strong>, and sell them in <strong>trios</strong> for huge score bonuses.</p>`
  s += `<div class='btn_stack'>`
  s += `<button id='welcome_tutorial' class='dialog_btn btn_primary menu_button'>Play the Tutorial (2 min)</button>`
  s += `<button id='welcome_play' class='dialog_btn menu_button'>Just Play</button>`
  s += `<button id='welcome_rules' class='dialog_btn menu_button'>Read the Rules</button>`
  s += `</div>`
  s += `<p class='welcome_note'>You can replay the tutorial anytime from the Menu.</p>`
  s += `</div>`

  App.msg(s, false, `Welcome to Elements`)

  DOM.ev(`#welcome_tutorial`, `click`, () => {
    App.tut_start(0)
  })

  DOM.ev(`#welcome_play`, `click`, () => {
    App.start()
  })

  DOM.ev(`#welcome_rules`, `click`, () => {
    App.show_instructions()
  })
}
