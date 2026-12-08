// Learning hints (pulsing tiles)

App.check_hint = (element) => {
  let cont = DOM.els(`.element_container`)[element.id]
  DOM.remove_class(cont, `pulsating`)

  if (element.gone || element.frozen || element.deactivated) {
    return
  }

  if (App.count > 1) {
    if ((element.direction === `down`) && element.owned) {
      DOM.add_class(cont, `pulsating`)
    }
    else if ((element.profit === 0) && (element.direction === `up`) && !element.owned) {
      DOM.add_class(cont, `pulsating`)
    }
    else if ((element.profit > 0) && (element.profit < 1000000) && (element.direction === `up`) && !element.owned) {
      if (App.points >= element.profit * 5) {
        DOM.add_class(cont, `pulsating`)
      }
    }
  }
  else if (App.count === 1) {
    if (element.owned) {
      if ((element.profit === -200000) && (element.direction === `up`)) {
        return
      }
      else if ((element.profit === 0) && (element.direction === `up`)) {
        return
      }
      else if ((element.profit === 200000) && (element.direction === `up`)) {
        return
      }

      DOM.add_class(cont, `pulsating`)
    }
    else if ((element.profit === 0) && (element.direction === `up`)) {
      DOM.add_class(cont, `pulsating`)
    }
  }
}

App.check_all_hints = () => {
  if (App.tutorial_active()) {
    return
  }

  for (let i = 0; i < App.elements.length; i++) {
    App.check_hint(App.elements[i])
  }
}

App.play_with_hints = () => {
  App.options.hints = true
  App.update_options()
  App.start()
}

App.disable_hints = () => {
  App.options.hints = false
  App.update_options()
  DOM.remove(`#end_hint_dis`)

  for (let cont of DOM.els(`.element_container`)) {
    DOM.remove_class(cont, `pulsating`)
  }
}
