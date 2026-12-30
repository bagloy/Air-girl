import { useEffect, useRef } from "react"
import wallapaper_image from "/theme.png"
import { useCanvas } from "../../globalContext/canvas"
import { useLoading } from "../../globalContext/loading"
import { WallpaperRef } from "../../globalContext/wallpaperRef"
import { useLevel } from "../../globalContext/level"

const Wallpaper = ({ wallpaper_data }: { wallpaper_data: React.MutableRefObject<WallpaperRef> }) => {
    const wallpaper = useRef<HTMLImageElement | null>(null)
    const scroll_x = useRef(0)
    const cvs = useCanvas().value
    const speed = 210
    const loading = useLoading()
    const level = useLevel()

    useEffect(() => {
        const image = new Image()
        
        image.onload = () => {
            loading.setWallpaper(false)
            wallpaper.current = image
        }

        image.onerror = () => {
            console.warn("Failed to load theme image")
        }

        image.src = wallapaper_image
    }, [])

    useEffect(() => {
        if (!cvs || !level) return;

        wallpaper_data.current.moving = (deltatime) => {
            scroll_x.current -= speed * deltatime * (level.current * 1 + 1)

            if (scroll_x.current <= -cvs.canvas.width) {
                scroll_x.current = 0
            }
        }

        wallpaper_data.current.draw_sprite = () => {
            if (!wallpaper.current) return;

            cvs.drawImage(wallpaper.current as HTMLImageElement, scroll_x.current, 0, cvs.canvas.width, cvs.canvas.height)
            cvs.drawImage(wallpaper.current as HTMLImageElement, scroll_x.current+cvs.canvas.width, 0, cvs.canvas.width, cvs.canvas.height)
        }
    }, [cvs])

    return null
}

export default Wallpaper