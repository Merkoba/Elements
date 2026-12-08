// High score storage and the High Scores window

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
