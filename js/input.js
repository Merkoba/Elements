// Keyboard, header clicks, context menus and resize handling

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
        if (App.tutorial_active()) {
          if (!App.msg_open && !App.fmsg_open) {
            App.tut_next_tick()
          }
        }
        else {
          App.toggle_pause()
        }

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
