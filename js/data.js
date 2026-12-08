// Element list, constants and shared game state

App.elements = [
  {name: `Adamant`},
  {name: `Adamantite`},
  {name: `Adamantium`},
  {name: `Administratium`},
  {name: `Administrontium`},
  {name: `Aether`},
  {name: `Australium`},
  {name: `Badassium`},
  {name: `Bavarium`},
  {name: `Bombastium`},
  {name: `Bureaucratium`},
  {name: `Byzanium`},
  {name: `Carbonadium`},
  {name: `Cavorite`},
  {name: `Chronoton`},
  {name: `Cobalt Thorium G`},
  {name: `Collapsium`},
  {name: `Dilithium`},
  {name: `Divinium (E115)`},
  {name: `Duranium`},
  {name: `Durium`},
  {name: `Dust`},
  {name: `Element 99`},
  {name: `Element Zero`},
  {name: `Feminum`},
  {name: `Frinkonium`},
  {name: `Harbenite`},
  {name: `Ice-Nine`},
  {name: `Katchin`},
  {name: `Kryptonite`},
  {name: `Merkoba 51`},
  {name: `Meteorillium`},
  {name: `Mithril`},
  {name: `Nth Metal`},
  {name: `Octiron`},
  {name: `Orichalcum`},
  {name: `Polydenum`},
  {name: `Quadium`},
  {name: `Radium X`},
  {name: `Rearden Metal`},
  {name: `Redstone`},
  {name: `Scrith`},
  {name: `Timonium`},
  {name: `Transformium`},
  {name: `Tritanium`},
  {name: `Unobtanium`},
  {name: `Uridium`},
  {name: `Uru`},
  {name: `Verterium`},
  {name: `Vibranium`},
  {name: `Wishalloy`},
  {name: `Woodium`},
  {name: `Xirdalium`},
  {name: `Xithricit`},
]

App.base_elements = App.elements

App.main_title = `E l e m e n t s`

App.start_points = 0

App.start_count = 30

App.profits = [-1000000, -800000, -600000, -400000, -200000, 0, 200000, 400000, 600000, 800000, 1000000]

App.directions = [`up`, `down`]

App.msg_open = false

App.fmsg_open = false

App.ls_highscores = `highscores_v4`

App.ls_highscores_advanced = `highscores_advanced_v4`

App.ls_options = `options_v6`

App.msg_closeable = false

App.speed_slow = 12000

App.speed_normal = 8000

App.speed_fast = 5000

App.linear_diff = (App.speed_slow - App.speed_fast) / (App.start_count - 1)

App.count = 0

App.points = 0

App.music_fadeout_interval = undefined

App.playing = false

App.started = false

App.paused = false

App.last_highscore = ``

App.sold_on_tick = []

App.report = []

App.hs_setting = null

App.fmsg_mode = null

App.min_seed = 0

App.max_seed = 999

App.speeds = [`Slow`, `Normal`, `Fast`, `Linear`]
