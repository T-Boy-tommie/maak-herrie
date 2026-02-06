input.onButtonPressed(Button.A, function () {
    music.setVolume(255)
    basic.showLeds(`
        . . . . .
        # . # . #
        . # # # .
        . . # . .
        . # . # .
        `)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.LoopingInBackground)
})
input.onButtonPressed(Button.B, function () {
    music.stopAllSounds()
    basic.clearScreen()
})
