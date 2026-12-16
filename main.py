def on_button_pressed_a():
    basic.show_icon(IconNames.HAPPY)
    music.play(music.built_in_playable_melody(Melodies.ENTERTAINER), music.PlaybackMode.UNTIL_DONE)
    basic.show_icon(IconNames.HAPPY)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_b():
    basic.show_icon(IconNames.SAD)
    music.play(music.built_in_playable_melody(Melodies.FUNERAL), music.PlaybackMode.UNTIL_DONE)
    basic.show_icon(IconNames.SAD)
input.on_button_pressed(Button.B, on_button_pressed_b)

def on_logo_pressed():
    basic.show_icon(IconNames.SMALL_HEART)
    music.play_tone(400, music.beat(BeatFraction.SIXTEENTH))
    music.play_tone(200, music.beat(BeatFraction.SIXTEENTH))
    music.play_tone(600, music.beat(BeatFraction.SIXTEENTH))
input.on_logo_event(TouchButtonEvent.PRESSED, on_logo_pressed)

def on_gesture_shake():
    basic.show_icon(IconNames.CONFUSED)
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

def on_forever():
    if input.is_gesture(Gesture.TILT_LEFT):
        basic.show_arrow(ArrowNames.WEST)
    elif input.is_gesture(Gesture.TILT_RIGHT):
        basic.show_arrow(ArrowNames.EAST)
    elif input.is_gesture(Gesture.LOGO_UP):
        basic.show_arrow(ArrowNames.NORTH)
    elif input.is_gesture(Gesture.LOGO_DOWN):
        basic.show_arrow(ArrowNames.SOUTH)
    else:
        basic.clear_screen()
basic.forever(on_forever)

basic.show_icon(IconNames.HEART)