// Modal dialog (msg) and header popover (fmsg) system

App.overlay_clicked = () => {
  $(`#overlay`).on(`click`, () => {
    App.hide_overlay()
  })

  $(`#foverlay`).on(`click`, () => {
    App.hide_foverlay()
  })
}

App.hide_overlays = () => {
  App.hide_overlay(true)
  App.hide_foverlay()
}

App.hide_overlay = (force = false) => {
  if (App.msg_open && (App.msg_closeable || force)) {
    $(`#overlay`).css(`display`, `none`)
    $(`#msg`).css(`display`, `none`)
    $(`#msg`).html(``)
    App.msg_open = false
    App.msg_closeable = false
  }
}

App.msg = (txt, temp_disable = false, title = ``) => {
  App.hide_foverlay()

  let header = `<div class='modal_header'><div class='modal_title'>` + title + `</div><button class='modal_close' aria-label='Close'>&times;</button></div>`
  let content = header + `<div class='modal_body'>` + txt + `</div>`

  $(`#overlay`).css(`display`, `block`)
  $(`#msg`).html(content)
  $(`#msg`).css(`display`, `flex`)
  $(`#msg .modal_body`).scrollTop(0)
  $(`#msg`)[0].focus()

  $(`#msg .modal_close`).on(`click`, () => {
    App.hide_overlay()
  })

  if (temp_disable) {
    $(`.dialog_btn, .modal_close`).prop(`disabled`, true)
    App.msg_closeable = false

    setTimeout(() => {
      $(`.dialog_btn, .modal_close`).prop(`disabled`, false)
      App.msg_closeable = true
    }, 1000)
  }
  else {
    App.msg_closeable = true
  }

  App.hs_setting = null
  App.msg_open = true
}

App.msg_align_btns = (alt = false) => {
  if (alt) {
    $(`#msg`).find(`.dialog_btn`).each(function() {
      $(this).width($(this).outerWidth())
    })
  }
  else {
    let w = 0

    $(`#msg`).find(`.dialog_btn`).each(function() {
      w = Math.max(w, $(this).outerWidth())
    })

    $(`#msg`).find(`.dialog_btn`).each(function() {
      $(this).width(w)
    })
  }
}

App.hide_foverlay = () => {
  if (App.fmsg_open) {
    $(`#foverlay`).css(`display`, `none`)
    $(`#fmsg`).css(`display`, `none`)
    $(`#fmsg`).html(``)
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

  $(`#fmsg`).css(`display`, `flex`)
  $(`#fmsg`).css(`left`, `auto`)
  $(`#fmsg`).css(`right`, `auto`)
  $(`#fmsg`).html(content)
  $(`#foverlay`).css(`display`, `block`)
  $(`#fmsg .fmsg_body`).scrollTop(0)
  $(`#fmsg`)[0].focus()

  $(`#fmsg .fmsg_close`).on(`click`, () => {
    App.hide_foverlay()
  })

  App.fmsg_open = true
  App.fmsg_mode = el
  return true
}

App.fmsg_align_btns = (alt = false) => {
  if (alt) {
    $(`#fmsg`).find(`.dialog_btn`).each(function() {
      $(this).width($(this).outerWidth())
    })
  }
  else {
    let w = 0

    $(`#fmsg`).find(`.dialog_btn`).each(function() {
      w = Math.max(w, $(this).outerWidth())
    })

    $(`#fmsg`).find(`.dialog_btn`).each(function() {
      $(this).width(w)
    })
  }
}

App.position_fmsg = (el) => {
  $(`#fmsg`).css(`top`, $(`#top`).outerHeight() + 6)
  let rect = $(`#` + el)[0].getBoundingClientRect()
  let left = rect.left - ($(`#fmsg`).outerWidth() / 2) + (rect.width / 2)

  if (left < 8) {
    left = 8
  }

  if ((left + $(`#fmsg`).outerWidth()) > (document.documentElement.clientWidth - 8)) {
    $(`#fmsg`).css(`left`, `auto`)
    $(`#fmsg`).css(`right`, 8)
  }
  else {
    $(`#fmsg`).css(`left`, left)
  }
}
