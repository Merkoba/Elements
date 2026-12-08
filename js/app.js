// App startup and game lifecycle: start, stop, pause, HUD updates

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

App.check_firstime = () => {
  if (localStorage.getItem(`firstime`) === null) {
    App.show_welcome()
    localStorage.setItem(`firstime`, `check`)
  }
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
  App.tut_exit()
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

App.stop = () => {
  App.tut_exit()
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

App.toggle_pause = () => {
  if (App.tutorial_active()) {
    return
  }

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

App.update_counter = () => {
  if (App.tutorial_active()) {
    $(`#title`).html(`Tutorial`)
    return
  }

  $(`#title`).html(App.count)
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

App.to_top = () => {
  window.scrollTo(0, 0)
}

App.tutorial_active = () => {
  return Boolean(App.tut && App.tut.active)
}

// Freezing, Lit and trios are Advanced rules; the tutorial always teaches them
App.is_advanced = () => {
  return App.options.advanced || App.tutorial_active()
}

App.refresh = () => {
  location.reload()
}

App.succ = () => {
  console.log(`%cThis is a browser feature intended for developers. If someone told you to copy-paste something here to enable a feature, it is a scam and might give them access to your memes.`, `color: red; font-size: x-large`)
}
