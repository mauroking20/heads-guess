input.onGesture(Gesture.ScreenUp, function () {
    game.removeLife(1)
})
input.onGesture(Gesture.ScreenDown, function () {
    game.addScore(1)
})
input.onGesture(Gesture.Shake, function () {
    Index += randint(0, Wordlist.length - 1)
    basic.showString("" + (Wordlist[Index]))
})
let Index = 0
let Wordlist: string[] = []
Wordlist = [
"Puppy",
"Girraf",
"Monkey",
"Cat",
"Lizard",
"Crocodile",
"Wolf"
]
game.startCountdown(30000)
