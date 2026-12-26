const stop = "/girl stopped.png"
const run1 = "/girl runner 1.png"
const run2 = "/girl runner 2.png"
const jump1 = "/girl jump 1.png"
const jump2 = "/girl jump 2.png"
const fall1 = "/girl fallen 1.png"
const fall2 = "/girl fallen 2.png"

const SPRITES = {
    stop: stop,
    run1: run1,
    run2: run2,
    fall1: fall1,
    fall2: fall2,
    jump1: jump1,
    jump2: jump2
}

type PlayerSprite = {
    sprite: string
}

const playerSprite = ({sprite}: PlayerSprite) => {
    switch (sprite) {
        case "stop":
            return SPRITES.stop
            break;

        case "run 1":
            return SPRITES.run1
            break;

        case "run 2":
            return SPRITES.run2
            break;

        case "fall 1":
            return SPRITES.fall1
            break;

        case "fall 2":
            return SPRITES.fall2
            break;

        case "jump 1":
            return SPRITES.jump1
            break;

        case "jump 2":
            return SPRITES.jump2
            break;

        default:
            return SPRITES.stop
            break;
    }
}

export default playerSprite