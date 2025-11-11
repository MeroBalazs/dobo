let x = 0
input.onButtonPressed(Button.A, function () {
    x = randint(1, 5)
    if (x == 1) {
        basic.showLeds(`
            . . # . .
            . # # . .
            . . # . .
            . . # . .
            . # # # .
            `)
    }
    if (x == 2) {
        basic.showLeds(`
            . # # . .
            # . . # .
            . . # . .
            . # . . .
            # # # # .
            `)
    }
    if (x == 3) {
        basic.showLeds(`
            . # # . .
            # . . # .
            . . # . .
            # . . # .
            . # # . .
            `)
    }
    if (x == 4) {
        basic.showLeds(`
            . . # . .
            . # # . .
            # . # . .
            # # # # .
            . . # . .
            `)
    }
    if (x == 5) {
        basic.showLeds(`
            # # # # .
            # . . . .
            # # # . .
            . . . # .
            # # # . .
            `)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
})
