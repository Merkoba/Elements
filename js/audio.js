// Sound effects and music

App.play = (what) => {
  if (what === `music`) {
    if (App.options.music) {
      App.unmute_music()
    }
    else {
      App.mute_music()
    }

    App.play_audio(DOM.el(`#music`))
  }
  else if (App.options.sounds) {
    App.play_audio(DOM.el(`#` + what))
  }
}

App.play_audio = (audio) => {
  audio.pause()
  audio.currentTime = 0
  App.safe_play(audio)
}

App.safe_play = (audio) => {
  // play() returns a promise that rejects under autoplay restrictions
  let promise = audio.play()

  if (promise !== undefined) {
    promise.catch(() => {})
  }
}

App.music_control = () => {
  let music = DOM.el(`#music`)

  DOM.ev(music, `timeupdate`, () => {
    if ((App.count > 0) && (music.currentTime > 73.2)) {
      music.currentTime = 4.5
    }
  })
}

App.pause_music = () => {
  DOM.el(`#music`).pause()
}

App.resume_music = () => {
  App.safe_play(DOM.el(`#music`))
}

App.mute_music = () => {
  DOM.el(`#music`).volume = 0
}

App.unmute_music = () => {
  DOM.el(`#music`).volume = 1
}

App.start_music_fadeout = () => {
  if (App.music_fadeout_interval !== undefined) {
    clearInterval(App.music_fadeout_interval)
  }

  App.music_fadeout_interval = setInterval(App.music_fadeout, 100)
}

App.music_fadeout = () => {
  let new_volume = DOM.el(`#music`).volume - 0.01

  if (new_volume >= 0) {
    DOM.el(`#music`).volume = new_volume
  }
  else {
    if (App.music_fadeout_interval !== undefined) {
      clearInterval(App.music_fadeout_interval)
    }

    DOM.el(`#music`).volume = 0
    DOM.el(`#music`).pause()
    DOM.el(`#music`).currentTime = 0
  }
}

App.stop_all_sounds = () => {
  for (let sound of DOM.els(`.sound`)) {
    sound.pause()
    sound.currentTime = 0
  }
}

App.stop_the_music = () => {
  DOM.el(`#music`).pause()
  DOM.el(`#music`).currentTime = 0
}

App.stop_all_audio = () => {
  App.stop_all_sounds()
  App.stop_the_music()
}
