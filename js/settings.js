// Seed, speed and mode pickers and the current setting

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

App.get_setting_title = () => {
  return `Elements (` + App.get_full_setting() + `)`
}

App.update_title = () => {
  document.title = App.get_setting_title()
}

App.copy_setting = () => {
  App.copy_to_clipboard(App.get_setting_title())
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
  // UTC so every player in every timezone gets the same Daily seed
  let d = new Date()
  let s = `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`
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
