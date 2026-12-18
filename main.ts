controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    Laser = sprites.createProjectileFromSprite(assets.image`Laser`, Ship1, 0, -200)
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(assets.image`Laser2`, Ship1, 0, -200)
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    sprites.destroy(sprite, effects.fire, 100)
    info.changeScoreBy(10)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 500)
    music.play(music.melodyPlayable(music.powerDown), music.PlaybackMode.UntilDone)
})
let Ship2: Sprite = null
let projectile: Sprite = null
let Laser: Sprite = null
let Ship1: Sprite = null
effects.starField.startScreenEffect()
Ship1 = sprites.create(assets.image`Ship1`, SpriteKind.Player)
Ship1.setStayInScreen(true)
Ship1.setPosition(80, 110)
info.setScore(0)
info.setLife(6)
controller.moveSprite(Ship1, 200, 200)
forever(function () {
    if (info.score() == 2000) {
        game.gameOver(true)
        game.setGameOverMessage(true, "Winner")
        game.setGameOverEffect(true, effects.confetti)
    }
})
game.onUpdateInterval(500, function () {
    Ship2 = sprites.create(assets.image`Ship2`, SpriteKind.Enemy)
    Ship2.setVelocity(0, 100)
    Ship2.setPosition(randint(0, 120), 0)
})
