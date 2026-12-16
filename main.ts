input.onGesture(Gesture.ScreenUp, function () {
    music.stopAllSounds()
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
    music.play(music.builtInPlayableMelody(Melodies.JumpDown), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Happy)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showIcon(IconNames.SmallHeart)
    music.playTone(400, music.beat(BeatFraction.Sixteenth))
    music.playTone(200, music.beat(BeatFraction.Sixteenth))
    music.playTone(600, music.beat(BeatFraction.Sixteenth))
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Sad)
    music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Sad)
})
basic.showIcon(IconNames.Square)
