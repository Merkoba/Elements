// Learning hints (pulsing tiles)

App.check_hint = (element) => {
  let cont = $(`.element_container`).get(element.id)
  $(cont).removeClass(`pulsating`)

  if (element.gone || element.frozen || element.deactivated) {
    return
  }

  if (App.count > 1) {
    if ((element.direction === `down`) && element.owned) {
      $(cont).addClass(`pulsating`)
    }
    else if ((element.profit === 0) && (element.direction === `up`) && !element.owned) {
      $(cont).addClass(`pulsating`)
    }
    else if ((element.profit > 0) && (element.profit < 1000000) && (element.direction === `up`) && !element.owned) {
      if (App.points >= element.profit * 5) {
        $(cont).addClass(`pulsating`)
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

      $(cont).addClass(`pulsating`)
    }
    else if ((element.profit === 0) && (element.direction === `up`)) {
      $(cont).addClass(`pulsating`)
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
  $(`#end_hint_dis`).remove()

  $(`.element_container`).each(function() {
    $(this).removeClass(`pulsating`)
  })
}
