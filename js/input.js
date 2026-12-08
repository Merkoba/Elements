// Keyboard, header clicks, context menus and resize handling

App.key_detection = () => {
  DOM.ev(document, `keydown`, (e) => {
    if (App.context_menu_open() && (e.key === `Escape`)) {
      App.hide_context_menu()
      e.preventDefault()
      return
    }

    let active = DOM.active()

    if (!active || (active.tagName !== `INPUT`)) {
      if (e.key === `Backspace`) {
        App.toggle_menu()
        e.preventDefault()
        return
      }
      else if (e.key === `Enter`) {
        if (!App.playing && !App.fmsg_open && (!App.msg_open || (App.msg_closeable && (DOM.el(`#title`).innerHTML === `Game Ended`)))) {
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
      if (active.id === `seed_input`) {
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
  DOM.ev(`#seed`, `click`, () => {
    App.seed_picker()
  })

  DOM.ev(`#speed`, `click`, () => {
    App.speed_picker()
  })

  DOM.ev(`#mode`, `click`, () => {
    App.mode_picker()
  })

  DOM.ev(`#start`, `click`, () => {
    App.check_start()
  })
}

App.title_clicks = () => {
  DOM.ev(`#title`, `click`, (e) => {
    if (e.detail === 3) {
      App.title_triple_click()
    }
    else {
      App.title_click()
    }
  })
}

App.right_side_clicks = () => {
  DOM.ev(`#points`, `click`, () => {
    App.show_highscores(App.options.advanced)
  })

  DOM.ev(`#strategy`, `click`, () => {
    App.show_strategy()
  })

  DOM.ev(`#menu`, `click`, () => {
    App.show_menu()
  })
}

App.title_click = () => {
  if (App.playing && App.started) {
    App.toggle_pause()
  }
  else if (DOM.el(`#title`).innerHTML === App.main_title) {
    App.show_about()
  }
  else if (DOM.el(`#title`).innerHTML === `Game Ended`) {
    App.show_report()
  }
}

App.title_triple_click = () => {
  if (DOM.el(`#title`).innerHTML === `Starting Game`) {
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
  for (let id of [`main_container`, `overlay`, `foverlay`, `left_side`, `title_container`, `right_side`]) {
    DOM.ev(`#` + id, `contextmenu`, (e) => {
      e.preventDefault()
    })
  }
}

App.start_context_menus = () => {
  App.context_menu(`#title`, [
    {name: `Copy Setting To Clipboard`, action: () => App.copy_setting()},
  ])

  // Close on scroll, resize or losing focus
  DOM.evs(window, `resize blur`, () => {
    App.hide_context_menu()
  })

  DOM.ev(window, `scroll`, () => {
    App.hide_context_menu()
  }, true)
}

// Show a small menu of {name, action} items when the element is right-clicked
App.context_menu = (el, items) => {
  DOM.ev(el, `contextmenu`, (e) => {
    e.preventDefault()
    App.show_context_menu(items, e.clientX, e.clientY)
  })
}

App.show_context_menu = (items, x, y) => {
  App.hide_context_menu()

  // A transparent layer under the menu swallows the click that closes it,
  // so dismissing the menu never also buys a tile or presses a button
  let layer = DOM.create(`div`, `context-menu-layer`)

  DOM.ev(layer, `mousedown`, (e) => {
    e.preventDefault()
    App.hide_context_menu()
  })

  DOM.ev(layer, `contextmenu`, (e) => {
    e.preventDefault()
  })

  let menu = DOM.create(`ul`, `context-menu-list`)

  for (let item of items) {
    let li = DOM.create(`li`, `context-menu-item`)
    li.textContent = item.name

    DOM.ev(li, `mouseenter`, () => {
      DOM.add_class(li, `context-menu-hover`)
    })

    DOM.ev(li, `mouseleave`, () => {
      DOM.remove_class(li, `context-menu-hover`)
    })

    DOM.ev(li, `mouseup`, (e) => {
      if (e.button === 2) {
        return
      }

      App.hide_context_menu()
      item.action()
    })

    menu.append(li)
  }

  document.body.append(layer, menu)

  // Keep the menu inside the viewport
  let rect = menu.getBoundingClientRect()
  let max_x = document.documentElement.clientWidth - rect.width - 4
  let max_y = document.documentElement.clientHeight - rect.height - 4
  menu.style.left = `${Math.max(4, Math.min(x, max_x))}px`
  menu.style.top = `${Math.max(4, Math.min(y, max_y))}px`
  App.context_menu_el = menu
  App.context_menu_layer = layer
}

App.hide_context_menu = () => {
  if (App.context_menu_el) {
    DOM.remove(App.context_menu_el)
    DOM.remove(App.context_menu_layer)
    App.context_menu_el = null
    App.context_menu_layer = null
  }
}

App.context_menu_open = () => {
  return Boolean(App.context_menu_el)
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
  DOM.ev(window, `resize`, () => {
    resize_timer()
  })
}
