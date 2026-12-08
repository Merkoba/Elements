// Small shared helpers

App.format = (n) => {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, `,`)
}

App.get_random_int = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

App.read_json = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key))
  }
  catch (err) {
    return null
  }
}

App.copy_to_clipboard = (s) => {
  let fallback = () => {
    // navigator.clipboard is unavailable outside secure contexts (e.g. plain http on a LAN)
    let area = document.createElement(`textarea`)
    area.value = s
    area.style.position = `fixed`
    area.style.opacity = `0`
    document.body.appendChild(area)
    area.select()

    try {
      document.execCommand(`copy`)
    }
    catch (err) {
      console.error(err)
    }

    area.remove()
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(s).catch(fallback)
  }
  else {
    fallback()
  }

  App.play(`pup2`)
}
