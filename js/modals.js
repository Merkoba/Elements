// Modal dialog (msg) and header popover (fmsg) system

App.overlay_clicked = () => {
  DOM.ev(`#overlay`, `click`, () => {
    App.hide_overlay()
  })

  DOM.ev(`#foverlay`, `click`, () => {
    App.hide_foverlay()
  })
}

App.hide_overlays = () => {
  App.hide_overlay(true)
  App.hide_foverlay()
}

App.hide_overlay = (force = false) => {
  if (App.msg_open && (App.msg_closeable || force)) {
    DOM.el(`#overlay`).style.display = `none`
    DOM.el(`#msg`).style.display = `none`
    DOM.empty(`#msg`)
    App.msg_open = false
    App.msg_closeable = false
  }
}

App.set_dialog_btns_disabled = (disabled) => {
  for (let btn of DOM.els(`.dialog_btn, .modal_close`)) {
    btn.disabled = disabled
  }
}

App.msg = (txt, temp_disable = false, title = ``) => {
  App.hide_foverlay()

  let header = `<div class='modal_header'><div class='modal_title'>` + title + `</div><button class='modal_close' aria-label='Close'>&times;</button></div>`
  let content = header + `<div class='modal_body'>` + txt + `</div>`
  let msg = DOM.el(`#msg`)

  DOM.el(`#overlay`).style.display = `block`
  msg.innerHTML = content
  msg.style.display = `flex`
  DOM.el(`.modal_body`, msg).scrollTop = 0
  msg.focus()

  DOM.ev(DOM.el(`.modal_close`, msg), `click`, () => {
    App.hide_overlay()
  })

  if (temp_disable) {
    App.set_dialog_btns_disabled(true)
    App.msg_closeable = false

    setTimeout(() => {
      App.set_dialog_btns_disabled(false)
      App.msg_closeable = true
    }, 1000)
  }
  else {
    App.msg_closeable = true
  }

  App.hs_setting = null
  App.msg_open = true
}

// Give every dialog button in a container the same width (or freeze each at its own width)
App.align_btns = (container, alt = false) => {
  let btns = DOM.els(`.dialog_btn`, container)

  if (alt) {
    for (let btn of btns) {
      App.set_outer_width(btn, btn.offsetWidth)
    }
  }
  else {
    let w = 0

    for (let btn of btns) {
      w = Math.max(w, btn.offsetWidth)
    }

    for (let btn of btns) {
      App.set_outer_width(btn, w)
    }
  }
}

// Set a border-box width regardless of the element's box-sizing
App.set_outer_width = (el, w) => {
  let style = getComputedStyle(el)

  if (style.boxSizing !== `border-box`) {
    w -= parseFloat(style.paddingLeft) + parseFloat(style.paddingRight)
    w -= parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth)
  }

  el.style.width = `${w}px`
}

App.msg_align_btns = (alt = false) => {
  App.align_btns(`#msg`, alt)
}

App.hide_foverlay = () => {
  if (App.fmsg_open) {
    DOM.el(`#foverlay`).style.display = `none`
    DOM.el(`#fmsg`).style.display = `none`
    DOM.empty(`#fmsg`)
    App.fmsg_open = false
    App.fmsg_mode = null
  }
}

App.fmsg = (txt, el, title = ``) => {
  App.hide_overlay()

  if (el === App.fmsg_mode) {
    App.hide_foverlay()
    return false
  }

  let header = `<div class='fmsg_header'><span class='fmsg_title'>` + title + `</span><button class='fmsg_close' aria-label='Close'>&times;</button></div>`
  let content = header + `<div class='fmsg_body'>` + txt + `</div>`
  let fmsg = DOM.el(`#fmsg`)

  fmsg.style.display = `flex`
  fmsg.style.left = `auto`
  fmsg.style.right = `auto`
  fmsg.innerHTML = content
  DOM.el(`#foverlay`).style.display = `block`
  DOM.el(`.fmsg_body`, fmsg).scrollTop = 0
  fmsg.focus()

  DOM.ev(DOM.el(`.fmsg_close`, fmsg), `click`, () => {
    App.hide_foverlay()
  })

  App.fmsg_open = true
  App.fmsg_mode = el
  return true
}

App.fmsg_align_btns = (alt = false) => {
  App.align_btns(`#fmsg`, alt)
}

App.position_fmsg = (el) => {
  let fmsg = DOM.el(`#fmsg`)
  fmsg.style.top = `${DOM.el(`#top`).offsetHeight + 6}px`
  let rect = DOM.el(`#` + el).getBoundingClientRect()
  let left = rect.left - (fmsg.offsetWidth / 2) + (rect.width / 2)

  if (left < 8) {
    left = 8
  }

  if ((left + fmsg.offsetWidth) > (document.documentElement.clientWidth - 8)) {
    fmsg.style.left = `auto`
    fmsg.style.right = `8px`
  }
  else {
    fmsg.style.left = `${left}px`
  }
}
