input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
    music.play(music.builtInPlayableMelody(Melodies.JumpDown), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Sad)
    music.play(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Sad)
})
input.onGesture(Gesture.Shake, function () {
    music.stopAllSounds()
    basic.showIcon(IconNames.Confused)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showIcon(IconNames.SmallHeart)
    music.playTone(400, music.beat(BeatFraction.Sixteenth))
    music.playTone(200, music.beat(BeatFraction.Sixteenth))
    music.playTone(600, music.beat(BeatFraction.Sixteenth))
})
basic.showIcon(IconNames.Heart)
basic.forever(function () {
    if (input.isGesture(Gesture.TiltLeft)) {
        basic.showArrow(ArrowNames.West)
    } else if (input.isGesture(Gesture.TiltRight)) {
        basic.showArrow(ArrowNames.East)
    } else if (input.isGesture(Gesture.LogoUp)) {
        basic.showArrow(ArrowNames.North)
    } else if (input.isGesture(Gesture.LogoDown)) {
        basic.showArrow(ArrowNames.South)
    }
})
