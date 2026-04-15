input.onGesture(Gesture.Shake, function () {
    if (Math.randomBoolean()) {
        basic.showLeds(`
            . . . . .
            . # # # .
            . # # # .
            . # # # .
            . . . . .
            `)
    } else if (false) {
        basic.showLeds(`
            . # # # .
            . # # # .
            . # # # .
            . # # # .
            . # # # .
            `)
    } else {
        basic.showLeds(`
            . . . # .
            . . # . .
            . # # . .
            # . # . .
            . . # . .
            `)
    }
})
