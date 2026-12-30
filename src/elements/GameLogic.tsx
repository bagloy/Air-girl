import { WallpaperRef } from "../globalContext/wallpaperRef"
import { ObstaclesRef } from "../globalContext/obstaclesRef"
import { useCollision } from "../globalContext/collision"
import { PlayerRef } from "../globalContext/playerRef"
import { useLoading } from "../globalContext/loading"
import { useCanvas } from "../globalContext/canvas"
import { usePause } from "../globalContext/pause"
import { useEffect, useRef } from "react"
import Wallpaper from "./background/wallpaper"
import Obstacles from "./challenge/obstacles"
import Player from "./user/player"

const GameLogic = () => {
    const player = useRef<PlayerRef>({
        sprite: "stop",
        x: 0,
        y: 0,
        isJumping: false,
        default_y: 0,
        size: 0,
        drawSprite: () => { },
        running: () => { },
        jump: () => { }
    })
    const wallpaper = useRef<WallpaperRef>({
        draw_sprite: () => { },
        moving: () => { }
    })
    const obstacles = useRef<ObstaclesRef>({
        moving: () => { },
        draw_sprite: () => { },
        generate_obstacle: () => { },
        unlock_sprite: () => { },
        player: {
            y: 0,
            x: 0,
            width: 0,
            height: 0
        }
    })
    const cvs = useCanvas().value
    const pause = usePause()
    const collision = useCollision().value
    const loading = useLoading()

    useEffect(() => {
        if (!cvs || 
            pause.active ||
            loading.player ||
            loading.obstacles ||
            loading.wallpaper
        ) return

        let player_animation = 0
        let generate_obstacle_time = 0
        let unlock_obstacle_sprite_time = 0
        let lasttimestamp = 0
        let frames = 0

        if (collision) player.current.sprite = "fall 1"

        const cvs_click = () => {
            if (!player.current.isJumping && !collision) player.current.isJumping = true
        }

        const windows_key = (event:KeyboardEvent) => {
            if (event.code === "Space") cvs_click()
        }

        cvs.canvas.addEventListener("click", cvs_click)
        window.addEventListener("keyup", windows_key)

        const gameLoop = (timestamp: number) => {
            if (!lasttimestamp) lasttimestamp = timestamp;

            const dt = (timestamp - lasttimestamp) / 1000

            if (dt > 1.5) {
                pause.setActive(true)
                return
            }

            const deltatime = Math.min(dt, 0.06)
            lasttimestamp = timestamp

            obstacles.current.player = {
                x: player.current.x,
                y: player.current.y,
                width: player.current.size,
                height: player.current.size
            }

            cvs.clearRect(0, 0, cvs.canvas.width, cvs.canvas.height)

            if (!collision) {
                generate_obstacle_time += deltatime

                if (generate_obstacle_time >= 1.3) {
                    generate_obstacle_time = 0

                    obstacles.current.generate_obstacle()
                }

                player.current.jump(deltatime)
                obstacles.current.moving(deltatime)
                wallpaper.current.moving(deltatime)

                player_animation += deltatime

                if (player_animation >= 0.07) {
                    player_animation = 0

                    if (!player.current.isJumping)
                        player.current.running();
                }

                unlock_obstacle_sprite_time += deltatime

                if (unlock_obstacle_sprite_time >= 50) {
                    unlock_obstacle_sprite_time = 0

                    obstacles.current.unlock_sprite()
                }
            }

            wallpaper.current.draw_sprite()
            obstacles.current.draw_sprite()
            player.current.drawSprite()

            frames = requestAnimationFrame(gameLoop)
        }

        frames = requestAnimationFrame(gameLoop)

        return () => {
            cancelAnimationFrame(frames)
            cvs.canvas.removeEventListener("click", cvs_click)
            window.removeEventListener("keyup", windows_key)
        }
    }, [cvs, pause.active, collision, loading])

    return <>
        <Wallpaper wallpaper_data={wallpaper} />
        <Obstacles obstacles_data={obstacles} />
        <Player player_data={player} />
    </>
}

export default GameLogic