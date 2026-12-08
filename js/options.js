// Saved options and the Options window

App.default_options = () => {
  return {fit: true, sounds: true, music: true, hints: false, advanced: true, seed: 1, speed: `Normal`}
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
