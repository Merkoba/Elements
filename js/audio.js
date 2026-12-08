// Sound effects and music

App.play = (what) => {
  if (what === `music`) {
    if (App.options.music) {
      App.unmute_music()
    }
    else {
      App.mute_music()
    }

    App.play_audio($(`#music`)[0])
  }
  else if (App.options.sounds) {
    App.play_audio($(`#` + what)[0])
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
  $(`#music`)[0].ontimeupdate = function() {
    if ((App.count > 0) && (this.currentTime > 73.2)) {
      this.currentTime = 4.5
    }
  }
}

App.pause_music = () => {
  $(`#music`)[0].pause()
}

App.resume_music = () => {
  App.safe_play($(`#music`)[0])
}

App.mute_music = () => {
  $(`#music`)[0].volume = 0
}

App.unmute_music = () => {
  $(`#music`)[0].volume = 1
}

App.start_music_fadeout = () => {
  if (App.music_fadeout_interval !== undefined) {
    clearInterval(App.music_fadeout_interval)
  }

  App.music_fadeout_interval = setInterval(App.music_fadeout, 100)
}

App.music_fadeout = () => {
  let new_volume = $(`#music`)[0].volume - 0.01

  if (new_volume >= 0) {
    $(`#music`)[0].volume = new_volume
  }
  else {
    if (App.music_fadeout_interval !== undefined) {
      clearInterval(App.music_fadeout_interval)
    }

    $(`#music`)[0].volume = 0
    $(`#music`)[0].pause()
    $(`#music`)[0].currentTime = 0
  }
}

App.stop_all_sounds = () => {
  $(`.sound`).each(function() {
    this.pause()
    this.currentTime = 0
  })
}

App.stop_the_music = () => {
  $(`#music`)[0].pause()
  $(`#music`)[0].currentTime = 0
}

App.stop_all_audio = () => {
  App.stop_all_sounds()
  App.stop_the_music()
}
