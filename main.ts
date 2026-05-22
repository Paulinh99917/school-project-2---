input.onButtonPressed(Button.A, function () {
    moto.move(-1)
})
input.onButtonPressed(Button.B, function () {
    moto.move(1)
})
let carro: game.LedSprite = null
let moto: game.LedSprite = null
moto = game.createSprite(2, 3)
let pontuacao = 0
basic.forever(function () {
    carro = game.createSprite(randint(0, 4), 0)
    basic.pause(200)
    carro.turn(Direction.Right, 90)
    basic.pause(200)
    for (let index = 0; index < 4; index++) {
        carro.move(1)
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.JumpUp), music.PlaybackMode.InBackground)
        basic.pause(200)
        if (carro.isTouching(moto)) {
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Punchline), music.PlaybackMode.InBackground)
            game.setScore(pontuacao)
            game.gameOver()
        }
    }
    if (carro.isTouchingEdge()) {
        pontuacao += 1
        carro.delete()
    }
})
