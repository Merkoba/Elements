// Game end screen and game report

App.on_finish = () => {
  if (App.count > 0) {
    App.stop_loop()
  }

  App.playing = false
  App.start_music_fadeout()
  App.set_cursors_default()

  DOM.el(`#start`).innerHTML = `Play Again`
  DOM.remove_class(`#start`, `btn_stop`)
}

App.ended = () => {
  let cleared = DOM.els(`.gone`).length === App.elements.length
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

  DOM.el(`#title`).innerHTML = `Game Ended`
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

    DOM.ev(`#end_play_again`, `click`, () => {
      App.start()
    })

    DOM.ev(`#end_hint_dis`, `click`, () => {
      App.disable_hints()
    })

    DOM.ev(`#end_rep`, `click`, () => {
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

  DOM.ev(`#end_play_again`, `click`, () => {
    App.start()
  })

  DOM.ev(`#end_show_hs`, `click`, () => {
    App.show_highscores(App.options.advanced)
  })

  DOM.ev(`#end_rep`, `click`, () => {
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
    ov += `<div class='report_stat'><div class='report_stat_label'>Elements Gone</div><div class='report_stat_val'>` + DOM.els(`.gone`).length + `</div></div>`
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

  DOM.el(`#report_setting`).insertAdjacentHTML(`afterend`, ov)

  DOM.ev(`#rep_copy`, `click`, () => {
    App.copy_report()
  })
}

App.copy_report = () => {
  let body = document.querySelector(`#msg .modal_body`)
  App.copy_to_clipboard(body.innerText.replace(`Copy To Clipboard`, ``).replace(/\n\s*\n/g, `\n`).trim())
}
